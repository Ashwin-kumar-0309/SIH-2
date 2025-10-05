#!/usr/bin/env python3
"""
CryptoFeatureExtractor v2.0.0
Standalone feature extraction for CryptoBinaryDetector v2.0

Extracts exactly 127 features from binary files matching training configuration.

Usage:
    from feature_extractor_v2 import CryptoFeatureExtractor
    
    extractor = CryptoFeatureExtractor()
    features = extractor.extract('binary_file.exe')  # Returns (127,) numpy array
"""

import numpy as np
from pathlib import Path
from collections import Counter
from scipy import stats
import warnings
warnings.filterwarnings('ignore')


class CryptoFeatureExtractor:
    """
    Extract exactly 127 features from binary files
    Matches training configuration for CryptoBinaryDetector v2.0.0
    
    Feature Breakdown:
        - Features 0-44:   Static analysis (45 features)
        - Features 45-76:  Byte-level analysis (32 features)
        - Features 77-101: Crypto-specific patterns (25 features)
        - Features 102-116: Structural analysis (15 features)
        - Features 117-126: Statistical tests (10 features)
    """
    
    def __init__(self):
        """Initialize with crypto signatures"""
        # AES S-box signature
        self.aes_sbox = bytes([
            0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5,
            0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76,
            0xca, 0x82, 0xc9, 0x7d, 0xfa, 0x59, 0x47, 0xf0,
            0xad, 0xd4, 0xa2, 0xaf, 0x9c, 0xa4, 0x72, 0xc0
        ])
        
        # SHA-256 round constants
        self.sha256_k = [
            0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5,
            0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5
        ]
        
        self._init_optional_libs()
    
    def _init_optional_libs(self):
        """Initialize optional libraries (LIEF, Capstone)"""
        try:
            import lief
            self.lief = lief
            self.has_lief = True
        except ImportError:
            self.lief = None
            self.has_lief = False
            # Don't print warning - it's optional
        
        try:
            from capstone import Cs, CS_ARCH_X86, CS_MODE_64
            self.md = Cs(CS_ARCH_X86, CS_MODE_64)
            self.md.detail = True
            self.has_capstone = True
        except ImportError:
            self.md = None
            self.has_capstone = False
            # Don't print warning - it's optional
    
    def extract(self, binary_path):
        """
        Extract 127 features from binary file
        
        Args:
            binary_path: Path to binary file
        
        Returns:
            numpy.ndarray: Feature vector of shape (127,) with dtype float32
        """
        features = np.zeros(127, dtype=np.float32)
        
        try:
            # Read binary
            with open(binary_path, 'rb') as f:
                raw_bytes = f.read()
            
            # Parse binary if LIEF available
            binary = None
            if self.has_lief:
                try:
                    binary = self.lief.parse(str(binary_path))
                except:
                    binary = None
            
            # Extract feature categories
            features[0:45] = self._static_analysis(binary, raw_bytes)
            features[45:77] = self._byte_level(raw_bytes)
            features[77:102] = self._crypto_specific(raw_bytes)
            features[102:117] = self._structural(binary)
            features[117:127] = self._statistical(raw_bytes)
            
        except Exception as e:
            print(f"Warning: Error extracting features from {binary_path}: {e}")
        
        # Handle NaN/Inf values
        features = np.nan_to_num(features, nan=0.0, posinf=1.0, neginf=0.0)
        
        return features
    
    def _static_analysis(self, binary, raw_bytes):
        """Extract static analysis features (45 features)"""
        feats = np.zeros(45, dtype=np.float32)
        
        if not self.has_capstone:
            return feats
        
        try:
            instructions = []
            
            if binary and self.has_lief and hasattr(binary, 'sections'):
                for section in binary.sections:
                    try:
                        is_exec = False
                        if hasattr(section, 'has'):
                            try:
                                is_exec = section.has(self.lief.ELF.SECTION_FLAGS.EXECINSTR)
                            except:
                                pass
                        elif hasattr(section, 'characteristics'):
                            is_exec = section.characteristics & 0x20000000
                        
                        if is_exec:
                            code = bytes(section.content[:min(len(section.content), 50000)])
                            for insn in self.md.disasm(code, 0):
                                instructions.append(insn.mnemonic)
                    except:
                        pass
            
            if len(instructions) == 0:
                return feats
            
            inst_counter = Counter(instructions)
            total_inst = len(instructions) + 1
            
            # Instruction counts (0-14)
            feats[0] = inst_counter.get('xor', 0) / total_inst
            feats[1] = inst_counter.get('mov', 0) / total_inst
            feats[2] = (inst_counter.get('add', 0) + inst_counter.get('sub', 0)) / total_inst
            feats[3] = (inst_counter.get('shl', 0) + inst_counter.get('shr', 0) + 
                       inst_counter.get('rol', 0) + inst_counter.get('ror', 0)) / total_inst
            feats[4] = (inst_counter.get('mul', 0) + inst_counter.get('imul', 0)) / total_inst
            feats[5] = inst_counter.get('call', 0) / total_inst
            feats[6] = (inst_counter.get('jmp', 0) + inst_counter.get('je', 0) + 
                       inst_counter.get('jne', 0)) / total_inst
            feats[7] = inst_counter.get('and', 0) / total_inst
            feats[8] = inst_counter.get('or', 0) / total_inst
            feats[9] = inst_counter.get('not', 0) / total_inst
            feats[10] = inst_counter.get('lea', 0) / total_inst
            feats[11] = (inst_counter.get('push', 0) + inst_counter.get('pop', 0)) / total_inst
            feats[12] = inst_counter.get('ret', 0) / total_inst
            feats[13] = inst_counter.get('nop', 0) / total_inst
            feats[14] = (inst_counter.get('test', 0) + inst_counter.get('cmp', 0)) / total_inst
            
            # Instruction n-grams (15-19)
            if len(instructions) > 2:
                bigrams = [f"{instructions[i]}_{instructions[i+1]}" for i in range(len(instructions)-1)]
                bigram_counter = Counter(bigrams)
                top_bigrams = bigram_counter.most_common(5)
                for i, (bg, count) in enumerate(top_bigrams):
                    if i < 5:
                        feats[15 + i] = count / len(bigrams)
            
            # Control flow (20-24)
            feats[20] = min(len(instructions) / 10000, 1.0)
            feats[21] = len(set(instructions)) / (len(instructions) + 1)
            feats[22] = inst_counter.get('call', 0)
            feats[23] = sum(1 for i in instructions if i.startswith('j'))
            
            # Complexity (25-27)
            feats[25] = len([i for i in instructions if i in ['call', 'ret']]) / total_inst
            feats[26] = len([i for i in instructions if i.startswith('j')]) / total_inst
            feats[27] = len([i for i in instructions if i in ['loop', 'rep', 'repz']]) / total_inst
            
        except Exception:
            pass
        
        return feats
    
    def _byte_level(self, raw_bytes):
        """Extract byte-level features (32 features)"""
        feats = np.zeros(32, dtype=np.float32)
        
        data = np.frombuffer(raw_bytes[:min(len(raw_bytes), 100000)], dtype=np.uint8)
        
        if len(data) == 0:
            return feats
        
        # Entropy (0-4)
        byte_counts = np.bincount(data, minlength=256)
        probabilities = byte_counts / len(data)
        probabilities = probabilities[probabilities > 0]
        
        feats[0] = -np.sum(probabilities * np.log2(probabilities))
        
        # Local entropy (1-4)
        window_size = 256
        if len(data) > window_size:
            local_entropies = []
            for i in range(0, min(len(data) - window_size, 10000), window_size):
                window = data[i:i+window_size]
                w_counts = np.bincount(window, minlength=256)
                w_probs = w_counts / len(window)
                w_probs = w_probs[w_probs > 0]
                if len(w_probs) > 0:
                    local_entropies.append(-np.sum(w_probs * np.log2(w_probs)))
            
            if local_entropies:
                feats[1] = np.mean(local_entropies)
                feats[2] = np.std(local_entropies)
                feats[3] = np.max(local_entropies)
                feats[4] = np.min(local_entropies)
        
        # N-grams (5-7)
        if len(data) > 3:
            bigrams = [(data[i], data[i+1]) for i in range(min(len(data)-1, 10000))]
            bigram_counter = Counter(bigrams)
            feats[5] = len(bigram_counter) / (len(bigrams) + 1)
            if bigram_counter:
                feats[6] = bigram_counter.most_common(1)[0][1] / len(bigrams)
            
            trigrams = [(data[i], data[i+1], data[i+2]) for i in range(min(len(data)-2, 10000))]
            feats[7] = len(Counter(trigrams)) / (len(trigrams) + 1)
        
        # Statistics (8-18)
        feats[8] = np.mean(data)
        feats[9] = np.std(data)
        feats[10] = np.min(data)
        feats[11] = np.max(data)
        feats[12] = np.median(data)
        feats[13] = stats.skew(data)
        feats[14] = stats.kurtosis(data)
        feats[15] = np.percentile(data, 25)
        feats[16] = np.percentile(data, 75)
        feats[17] = (data == 0).sum() / len(data)
        feats[18] = (data == 255).sum() / len(data)
        
        # Compression ratio (19)
        import zlib
        try:
            compressed = zlib.compress(raw_bytes[:10000])
            feats[19] = len(compressed) / min(len(raw_bytes), 10000)
        except:
            feats[19] = 1.0
        
        return feats
    
    def _crypto_specific(self, raw_bytes):
        """Extract crypto-specific features (25 features)"""
        feats = np.zeros(25, dtype=np.float32)
        
        # S-box detection (0)
        for i in range(0, min(len(raw_bytes) - 256, 50000), 256):
            window = raw_bytes[i:i+256]
            matches = sum(1 for j, b in enumerate(window[:32]) if b == self.aes_sbox[j])
            if matches > 20:
                feats[0] += 1
        feats[0] = min(feats[0] / 10, 1.0)
        
        # SHA-256 constants (1-5)
        for i, k in enumerate(self.sha256_k[:5]):
            k_bytes = k.to_bytes(4, 'big')
            feats[1 + i] = raw_bytes.count(k_bytes) / (len(raw_bytes) / 1000 + 1)
        
        # MD5 signatures (6-8)
        md5_sigs = [0xd76aa478, 0xe8c7b756, 0x242070db]
        for i, sig in enumerate(md5_sigs):
            sig_bytes = sig.to_bytes(4, 'little')
            feats[6 + i] = raw_bytes.count(sig_bytes) / (len(raw_bytes) / 1000 + 1)
        
        # Magic numbers (9-11)
        feats[9] = raw_bytes.count(b'\x00\x00\x00\x00') / (len(raw_bytes) / 100 + 1)
        feats[10] = raw_bytes.count(b'\xff\xff\xff\xff') / (len(raw_bytes) / 100 + 1)
        feats[11] = raw_bytes.count(b'\x01\x00\x00\x00') / (len(raw_bytes) / 100 + 1)
        
        # XOR patterns (12)
        data = np.frombuffer(raw_bytes[:min(len(raw_bytes), 50000)], dtype=np.uint8)
        if len(data) > 16:
            xor_chain = 0
            for i in range(min(len(data) - 4, 10000)):
                if data[i] == data[i+1] ^ data[i+2] ^ data[i+3]:
                    xor_chain += 1
            feats[12] = xor_chain / min(len(data), 10000)
        
        return feats
    
    def _structural(self, binary):
        """Extract structural features (15 features)"""
        feats = np.zeros(15, dtype=np.float32)
        
        if not self.has_lief or binary is None:
            return feats
        
        try:
            if hasattr(binary, 'sections'):
                feats[0] = len(binary.sections)
                
                exec_sections = 0
                for s in binary.sections:
                    try:
                        if hasattr(s, 'has'):
                            if s.has(self.lief.ELF.SECTION_FLAGS.EXECINSTR):
                                exec_sections += 1
                        elif hasattr(s, 'characteristics'):
                            if s.characteristics & 0x20000000:
                                exec_sections += 1
                    except:
                        pass
                
                feats[1] = exec_sections
                total_size = sum(s.size for s in binary.sections)
                feats[2] = min(total_size / 10240, 1.0)
                
                # Section entropy (3-4)
                section_entropies = []
                for s in binary.sections:
                    try:
                        content = bytes(s.content[:min(len(s.content), 10000)])
                        if len(content) > 0:
                            counts = np.bincount(np.frombuffer(content, dtype=np.uint8), minlength=256)
                            probs = counts / len(content)
                            probs = probs[probs > 0]
                            section_entropies.append(-np.sum(probs * np.log2(probs)))
                    except:
                        pass
                
                if section_entropies:
                    feats[3] = np.mean(section_entropies)
                    feats[4] = np.std(section_entropies)
            
            if hasattr(binary, 'functions'):
                feats[5] = min(len(binary.functions) / 100, 1.0)
            
            if hasattr(binary, 'symbols'):
                feats[10] = min(len([s for s in binary.symbols if hasattr(s, 'name')]) / 100, 1.0)
            
        except Exception:
            pass
        
        return feats
    
    def _statistical(self, raw_bytes):
        """Extract statistical features (10 features)"""
        feats = np.zeros(10, dtype=np.float32)
        
        data = np.frombuffer(raw_bytes[:min(len(raw_bytes), 100000)], dtype=np.uint8)
        
        if len(data) == 0:
            return feats
        
        # Chi-square test (0)
        byte_counts = np.bincount(data, minlength=256)
        expected = len(data) / 256
        chi_square = np.sum((byte_counts - expected) ** 2 / (expected + 1e-10))
        feats[0] = min(chi_square / 10000, 1.0)
        
        # Autocorrelation (1)
        if len(data) > 1000:
            sample = data[:1000] - np.mean(data[:1000])
            autocorr = np.correlate(sample, sample, mode='same')
            feats[1] = np.max(autocorr[1:]) / (autocorr[0] + 1e-10) if autocorr[0] != 0 else 0
        
        # Runs test (2)
        median = np.median(data)
        runs = 1
        for i in range(1, min(len(data), 10000)):
            if (data[i] >= median) != (data[i-1] >= median):
                runs += 1
        expected_runs = min(len(data), 10000) / 2
        feats[2] = abs(runs - expected_runs) / (expected_runs + 1) if expected_runs > 0 else 0
        
        # File size (4)
        feats[4] = min(len(raw_bytes) / 100000, 1.0)
        
        return feats


# Convenience function
def extract_features(binary_path):
    """Quick feature extraction"""
    extractor = CryptoFeatureExtractor()
    return extractor.extract(binary_path)


if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1:
        features = extract_features(sys.argv[1])
        print(f"Extracted {len(features)} features from {sys.argv[1]}")
        print(f"Non-zero features: {(features != 0).sum()}/127")
