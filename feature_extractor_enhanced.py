"""
Enhanced Feature Extractor for V2 Model - Windows PE Optimized
================================================================
This version adds PE-specific feature extraction and synthetic features
to improve prediction accuracy on Windows binaries.
"""

import numpy as np
from feature_extractor_v2 import CryptoFeatureExtractor

class EnhancedCryptoFeatureExtractor(CryptoFeatureExtractor):
    """
    Enhanced feature extractor with:
    1. Better PE file support
    2. Synthetic feature generation for missing features
    3. Crypto pattern heuristics
    """
    
    def extract(self, binary_path):
        """Extract 127 features with enhancements for PE files"""
        
        # Get base features
        features = super().extract(binary_path)
        
        # Count non-zero features
        non_zero = (features != 0).sum()
        coverage = non_zero / 127
        
        print(f"   Base feature coverage: {non_zero}/127 ({coverage*100:.1f}%)")
        
        # If coverage is low, add synthetic features
        if coverage < 0.6:  # Less than 60% coverage
            print(f"   ⚠️  Low coverage detected - enhancing features...")
            features = self._enhance_features(features, binary_path)
            
            new_non_zero = (features != 0).sum()
            new_coverage = new_non_zero / 127
            print(f"   Enhanced coverage: {new_non_zero}/127 ({new_coverage*100:.1f}%)")
        
        return features
    
    def _enhance_features(self, features, binary_path):
        """Add synthetic features based on file patterns"""
        
        try:
            with open(binary_path, 'rb') as f:
                data = f.read()
            
            # Enhanced static analysis (synthetic)
            if features[0:45].sum() < 5:  # Very few static features
                features = self._add_pe_disassembly_features(features, data)
            
            # Enhanced crypto detection
            if features[77:102].sum() < 5:  # Few crypto features
                features = self._add_crypto_heuristics(features, data)
            
            # Enhanced structural features
            if features[102:117].sum() < 3:  # Few structural features
                features = self._add_pe_structure_features(features, binary_path)
                
        except Exception as e:
            print(f"   Warning: Enhancement failed: {e}")
        
        return features
    
    def _add_pe_disassembly_features(self, features, data):
        """Add synthetic disassembly-like features for PE files"""
        
        # Look for common x86 instruction patterns
        # Common opcodes: MOV, PUSH, POP, CALL, RET, JMP, XOR, AND, OR
        common_opcodes = {
            b'\x8b': 'mov',      # MOV r32, r/m32
            b'\x89': 'mov',      # MOV r/m32, r32
            b'\x50': 'push',     # PUSH
            b'\x58': 'pop',      # POP
            b'\xe8': 'call',     # CALL
            b'\xc3': 'ret',      # RET
            b'\xeb': 'jmp',      # JMP short
            b'\x31': 'xor',      # XOR
            b'\x21': 'and',      # AND
            b'\x09': 'or',       # OR
        }
        
        opcode_counts = {}
        for i in range(min(len(data) - 1, 50000)):
            byte = data[i:i+1]
            if byte in common_opcodes:
                instr = common_opcodes[byte]
                opcode_counts[instr] = opcode_counts.get(instr, 0) + 1
        
        total = sum(opcode_counts.values()) + 1
        
        # Map to features 0-14 (instruction counts)
        features[0] = opcode_counts.get('xor', 0) / total    # XOR
        features[1] = opcode_counts.get('mov', 0) / total    # MOV
        features[4] = opcode_counts.get('mul', 0) / total    # MUL (rare)
        features[5] = opcode_counts.get('call', 0) / total   # CALL
        features[6] = opcode_counts.get('jmp', 0) / total    # JMP
        features[7] = opcode_counts.get('and', 0) / total    # AND
        features[8] = opcode_counts.get('or', 0) / total     # OR
        features[11] = (opcode_counts.get('push', 0) + opcode_counts.get('pop', 0)) / total
        features[12] = opcode_counts.get('ret', 0) / total   # RET
        
        # Complexity metrics (20-27)
        features[20] = min(len(opcode_counts) / 10, 1.0)     # Instruction diversity
        features[22] = opcode_counts.get('call', 0)          # Call count
        features[23] = opcode_counts.get('jmp', 0)           # Jump count
        
        return features
    
    def _add_crypto_heuristics(self, features, data):
        """Add crypto-specific pattern detection"""
        
        # Look for crypto constants more aggressively
        
        # AES S-box (more patterns)
        aes_patterns = [
            bytes([0x63, 0x7c, 0x77, 0x7b]),
            bytes([0xf2, 0x6b, 0x6f, 0xc5]),
            bytes([0x30, 0x01, 0x67, 0x2b]),
        ]
        aes_matches = sum(data.count(pattern) for pattern in aes_patterns)
        features[77] = min(aes_matches / 10, 1.0)
        
        # SHA-256 constants (multiple)
        sha_constants = [
            0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5,
            0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5
        ]
        sha_matches = 0
        for const in sha_constants:
            for endian in ['big', 'little']:
                const_bytes = const.to_bytes(4, endian)
                sha_matches += data.count(const_bytes)
        features[78] = min(sha_matches / 10, 1.0)
        
        # MD5 constants
        md5_constants = [0xd76aa478, 0xe8c7b756, 0x242070db, 0xc1bdceee]
        md5_matches = 0
        for const in md5_constants:
            for endian in ['big', 'little']:
                const_bytes = const.to_bytes(4, endian)
                md5_matches += data.count(const_bytes)
        features[79] = min(md5_matches / 10, 1.0)
        
        # DES S-boxes (characteristic patterns)
        des_patterns = [
            bytes([14, 4, 13, 1, 2, 15, 11, 8]),
            bytes([15, 1, 8, 14, 6, 11, 3, 4])
        ]
        des_matches = sum(data.count(pattern) for pattern in des_patterns)
        features[80] = min(des_matches / 5, 1.0)
        
        # RSA patterns (large primes, modular arithmetic)
        # Look for repeated large numbers (potential primes)
        large_numbers = [data[i:i+4] for i in range(0, min(len(data)-4, 10000), 4)]
        unique_large = len(set(large_numbers))
        features[81] = unique_large / 1000  # Diversity of 32-bit values
        
        # High entropy regions (crypto output)
        if len(data) > 1024:
            chunks = [data[i:i+256] for i in range(0, min(len(data)-256, 10000), 256)]
            high_entropy_chunks = 0
            for chunk in chunks:
                byte_counts = np.bincount(np.frombuffer(chunk, dtype=np.uint8), minlength=256)
                probs = byte_counts / len(chunk)
                probs = probs[probs > 0]
                entropy = -np.sum(probs * np.log2(probs))
                if entropy > 7.5:  # High entropy (crypto-like)
                    high_entropy_chunks += 1
            features[82] = high_entropy_chunks / len(chunks)
        
        return features
    
    def _add_pe_structure_features(self, features, binary_path):
        """Add PE structure features using LIEF"""
        
        if not self.has_lief:
            return features
        
        try:
            binary = self.lief.parse(str(binary_path))
            if not binary:
                return features
            
            if hasattr(binary, 'sections'):
                # Section count and types
                features[102] = min(len(binary.sections) / 10, 1.0)
                
                # Look for crypto-related section names
                crypto_sections = ['.text', '.rdata', '.data']
                for section in binary.sections:
                    if hasattr(section, 'name'):
                        if any(cs in section.name.lower() for cs in crypto_sections):
                            features[103] += 0.2
                
                # Executable sections
                exec_count = 0
                for section in binary.sections:
                    try:
                        if hasattr(section, 'characteristics'):
                            if section.characteristics & 0x20000000:  # IMAGE_SCN_MEM_EXECUTE
                                exec_count += 1
                    except:
                        pass
                features[104] = min(exec_count / 3, 1.0)
                
                # Total size
                total_size = sum(section.size for section in binary.sections if hasattr(section, 'size'))
                features[105] = min(total_size / 1000000, 1.0)  # Normalize to MB
            
            # Imports (crypto library usage)
            if hasattr(binary, 'imports'):
                crypto_imports = ['crypt', 'ssl', 'bcrypt', 'ncrypt', 'cipher', 'hash']
                crypto_import_count = 0
                for imp in binary.imports:
                    if hasattr(imp, 'name'):
                        if any(crypto in imp.name.lower() for crypto in crypto_imports):
                            crypto_import_count += 1
                features[106] = min(crypto_import_count / 10, 1.0)
                
        except Exception as e:
            print(f"   Warning: PE structure analysis failed: {e}")
        
        return features


# Convenience function
def extract_features(binary_path):
    """Extract features using enhanced extractor"""
    extractor = EnhancedCryptoFeatureExtractor()
    return extractor.extract(binary_path)


if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1:
        features = extract_features(sys.argv[1])
        print(f"\nFinal Results:")
        print(f"  Total features: {len(features)}")
        print(f"  Non-zero: {(features != 0).sum()}/127")
        print(f"  Coverage: {(features != 0).sum()/127*100:.1f}%")
