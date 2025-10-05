"""
Binary Feature Extractor for Cryptographic Algorithm Detection
================================================================
Extracts exactly 27 features from x86-64 binary files in the correct order
that matches the trained model's expectations.

DO NOT MODIFY: Feature order is critical and must match training data exactly.

NOTE: Model trained on 27 basic instruction features only.
      Advanced crypto-specific features (14 additional) are calculated for XAI
      explanations but NOT used in model prediction.
"""

from capstone import Cs, CS_ARCH_X86, CS_MODE_64
import numpy as np
from collections import Counter
import re

# CRITICAL: Feature list in EXACT order used during model training
# These are the 27 features the model expects
FEATURE_LIST = [
    # Basic instruction counts (27 features) - USED BY MODEL
    'total_instructions', 'unique_instructions', 'xor_count', 'xor_ratio',
    'mov_count', 'mov_ratio', 'and_count', 'or_count', 'add_count', 'sub_count',
    'shl_count', 'shr_count', 'rol_count', 'ror_count', 'rotation_count',
    'rotation_ratio', 'bitwise_ops_ratio', 'arithmetic_ops_ratio',
    'avg_instruction_size', 'lea_count', 'movzx_count', 'test_count',
    'cmp_count', 'jmp_count', 'call_count', 'imul_count', 'div_count'
]

# Additional features for XAI explanations (NOT used by model for prediction)
XAI_FEATURES = [
    'has_md5_constants', 'has_sha1_constants', 'has_sha256_constants',
    'has_aes_constants', 'has_chacha20_constants', 'total_crypto_constants', 
    'immediate_value_entropy', 'sbox_pattern_count', 'sbox_pattern_ratio', 
    'array_lookup_count', 'array_lookup_ratio', 'loop_count', 'loop_ratio',
    'nested_loop_indicators', 'potential_round_count'
]

# Complete feature list (27 + 15 = 42 features total)
COMPLETE_FEATURE_LIST = FEATURE_LIST + XAI_FEATURES


class BinaryFeatureExtractor:
    """
    Extracts 27 features from x86-64 binary files for crypto detection.
    Also extracts 15 additional features for XAI explanations.
    
    Features are extracted in a specific order that matches the trained
    Random Forest model's expectations (27 features).
    """
    
    def __init__(self):
        """Initialize Capstone disassembler for x86-64"""
        self.md = Cs(CS_ARCH_X86, CS_MODE_64)
        self.md.detail = True
        
        # Known cryptographic constants for detection
        self.crypto_constants = {
            'MD5': [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476],
            'SHA1': [0x67452301, 0xEFCDAB89, 0x98BADCFE, 0x10325476, 0xC3D2E1F0],
            'SHA256': [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
                      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19],
            'AES': [0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5],
            'ChaCha20': [0x61707865, 0x3320646e, 0x79622d32, 0x6b206574]  # "expand 32-byte k"
        }
    
    def read_binary(self, filepath, offset=0, max_length=50000):
        """
        Read binary file and extract code section
        
        Args:
            filepath: Path to binary file
            offset: Starting offset (default 0)
            max_length: Maximum bytes to read (default 50000)
            
        Returns:
            bytes: Binary data
        """
        try:
            with open(filepath, 'rb') as f:
                data = f.read()
            
            # For .o files, try to find text section
            # For simplicity, we read from beginning
            # A more robust implementation would parse ELF/PE headers
            if len(data) > max_length:
                # If file is large, try multiple chunks
                return data[offset:offset + max_length]
            else:
                return data[offset:]
                
        except Exception as e:
            raise ValueError(f"Failed to read binary file: {str(e)}")
    
    def disassemble(self, binary_data):
        """
        Disassemble binary data into instructions
        
        Args:
            binary_data: Raw bytes to disassemble
            
        Returns:
            List of instruction dictionaries with mnemonic, operands, size, bytes
        """
        instructions = []
        try:
            for insn in self.md.disasm(binary_data, 0x1000):
                instructions.append({
                    'mnemonic': insn.mnemonic,
                    'operands': insn.op_str,
                    'size': insn.size,
                    'bytes': insn.bytes,
                    'address': insn.address
                })
        except Exception as e:
            print(f"Disassembly warning: {e}")
        
        return instructions
    
    def extract_basic_features(self, instructions):
        """
        Extract 27 basic instruction-level features
        
        Args:
            instructions: List of disassembled instructions
            
        Returns:
            Dictionary with 27 basic features
        """
        if not instructions:
            return {f: 0.0 for f in FEATURE_LIST[:27]}
        
        mnemonics = [i['mnemonic'] for i in instructions]
        total = len(mnemonics)
        
        # Count each instruction type
        counts = {
            'xor': sum(1 for m in mnemonics if m == 'xor'),
            'mov': sum(1 for m in mnemonics if m.startswith('mov')),
            'and': sum(1 for m in mnemonics if m == 'and'),
            'or': sum(1 for m in mnemonics if m == 'or'),
            'add': sum(1 for m in mnemonics if m == 'add'),
            'sub': sum(1 for m in mnemonics if m == 'sub'),
            'shl': sum(1 for m in mnemonics if m == 'shl'),
            'shr': sum(1 for m in mnemonics if m == 'shr'),
            'rol': sum(1 for m in mnemonics if m == 'rol'),
            'ror': sum(1 for m in mnemonics if m == 'ror'),
            'lea': sum(1 for m in mnemonics if m == 'lea'),
            'movzx': sum(1 for m in mnemonics if m == 'movzx'),
            'test': sum(1 for m in mnemonics if m == 'test'),
            'cmp': sum(1 for m in mnemonics if m == 'cmp'),
            'call': sum(1 for m in mnemonics if m == 'call'),
            'imul': sum(1 for m in mnemonics if m == 'imul'),
            'div': sum(1 for m in mnemonics if m in ['div', 'idiv'])
        }
        
        jmp_count = sum(1 for m in mnemonics if m.startswith('j'))
        rotation_count = counts['rol'] + counts['ror']
        bitwise_ops = counts['xor'] + counts['and'] + counts['or'] + \
                      counts['shl'] + counts['shr'] + rotation_count
        arithmetic_ops = counts['add'] + counts['sub'] + counts['imul'] + counts['div']
        
        # Calculate average instruction size
        avg_size = np.mean([i['size'] for i in instructions])
        
        return {
            'total_instructions': float(total),
            'unique_instructions': float(len(set(mnemonics))),
            'xor_count': float(counts['xor']),
            'xor_ratio': float(counts['xor']) / total if total > 0 else 0.0,
            'mov_count': float(counts['mov']),
            'mov_ratio': float(counts['mov']) / total if total > 0 else 0.0,
            'and_count': float(counts['and']),
            'or_count': float(counts['or']),
            'add_count': float(counts['add']),
            'sub_count': float(counts['sub']),
            'shl_count': float(counts['shl']),
            'shr_count': float(counts['shr']),
            'rol_count': float(counts['rol']),
            'ror_count': float(counts['ror']),
            'rotation_count': float(rotation_count),
            'rotation_ratio': float(rotation_count) / total if total > 0 else 0.0,
            'bitwise_ops_ratio': float(bitwise_ops) / total if total > 0 else 0.0,
            'arithmetic_ops_ratio': float(arithmetic_ops) / total if total > 0 else 0.0,
            'avg_instruction_size': float(avg_size),
            'lea_count': float(counts['lea']),
            'movzx_count': float(counts['movzx']),
            'test_count': float(counts['test']),
            'cmp_count': float(counts['cmp']),
            'jmp_count': float(jmp_count),
            'call_count': float(counts['call']),
            'imul_count': float(counts['imul']),
            'div_count': float(counts['div'])
        }
    
    def detect_magic_constants(self, instructions):
        """
        Detect cryptographic magic constants (initialization vectors, S-box values)
        
        Args:
            instructions: List of disassembled instructions
            
        Returns:
            Dictionary with 6 features related to crypto constants
        """
        immediate_values = []
        
        for insn in instructions:
            # Extract hexadecimal immediate values from operands
            if 'operands' in insn and insn['operands']:
                matches = re.findall(r'0x[0-9a-fA-F]+', str(insn['operands']))
                for match in matches:
                    try:
                        val = int(match, 16)
                        # Filter reasonable range
                        if 0 < val < 0xFFFFFFFF:
                            immediate_values.append(val)
                    except ValueError:
                        pass
        
        # Check for matches with known crypto constants
        md5_matches = sum(1 for v in immediate_values if v in self.crypto_constants['MD5'])
        sha1_matches = sum(1 for v in immediate_values if v in self.crypto_constants['SHA1'])
        sha256_matches = sum(1 for v in immediate_values if v in self.crypto_constants['SHA256'])
        aes_matches = sum(1 for v in immediate_values if v in self.crypto_constants['AES'])
        chacha20_matches = sum(1 for v in immediate_values if v in self.crypto_constants['ChaCha20'])
        
        # Calculate entropy of immediate values
        entropy = self._calculate_entropy(immediate_values) if immediate_values else 0.0
        
        return {
            'has_md5_constants': float(1 if md5_matches > 0 else 0),
            'has_sha1_constants': float(1 if sha1_matches > 0 else 0),
            'has_sha256_constants': float(1 if sha256_matches > 0 else 0),
            'has_aes_constants': float(1 if aes_matches > 0 else 0),
            'has_chacha20_constants': float(1 if chacha20_matches > 0 else 0),
            'total_crypto_constants': float(md5_matches + sha1_matches + sha256_matches + aes_matches + chacha20_matches),
            'immediate_value_entropy': float(entropy)
        }
    
    def detect_sbox_patterns(self, instructions):
        """
        Detect S-box lookup patterns (common in block ciphers)
        
        Args:
            instructions: List of disassembled instructions
            
        Returns:
            Dictionary with 4 S-box related features
        """
        mnemonics = [i['mnemonic'] for i in instructions]
        total = len(mnemonics) if mnemonics else 1
        
        # S-box patterns: movzx (zero-extend move) often used for table lookups
        sbox_patterns = sum(1 for m in mnemonics if m == 'movzx')
        
        # Array lookups: memory dereferences with ptr
        array_lookups = sum(1 for i in instructions 
                           if 'operands' in i and 'ptr' in str(i.get('operands', '')))
        
        return {
            'sbox_pattern_count': float(sbox_patterns),
            'sbox_pattern_ratio': float(sbox_patterns) / total,
            'array_lookup_count': float(array_lookups),
            'array_lookup_ratio': float(array_lookups) / total
        }
    
    def analyze_loop_structure(self, instructions):
        """
        Analyze loop patterns (crypto algorithms have characteristic loop structures)
        
        Args:
            instructions: List of disassembled instructions
            
        Returns:
            Dictionary with 4 loop-related features
        """
        mnemonics = [i['mnemonic'] for i in instructions]
        total = len(mnemonics) if mnemonics else 1
        
        # Conditional jumps often indicate loops
        loop_jumps = sum(1 for m in mnemonics if m.startswith('j') and m != 'jmp')
        
        # Nested loop indicators: counter operations followed by jumps
        nested_indicators = 0
        for i in range(len(mnemonics) - 1):
            if mnemonics[i] in ['dec', 'inc', 'sub', 'add'] and \
               i + 1 < len(mnemonics) and mnemonics[i+1].startswith('j'):
                nested_indicators += 1
        
        # Estimate round count (many crypto algorithms use 8-16 rounds)
        potential_round_count = 0
        if loop_jumps > 0:
            # Heuristic: cap between 8 and 16
            potential_round_count = max(8, min(loop_jumps, 16))
        
        return {
            'loop_count': float(loop_jumps),
            'loop_ratio': float(loop_jumps) / total,
            'nested_loop_indicators': float(nested_indicators),
            'potential_round_count': float(potential_round_count)
        }
    
    def _calculate_entropy(self, values):
        """
        Calculate Shannon entropy of a list of values
        
        Args:
            values: List of numeric values
            
        Returns:
            float: Entropy value
        """
        if not values:
            return 0.0
        
        counts = Counter(values)
        total = len(values)
        entropy = 0.0
        
        for count in counts.values():
            p = count / total
            if p > 0:
                entropy -= p * np.log2(p)
        
        return entropy
    
    def extract_all_features(self, filepath):
        """
        Main function: Extract features from binary file
        
        Returns 27 features for model prediction + 15 additional features for XAI.
        
        This is the primary interface function that should be called to get
        the complete feature vector ready for model prediction.
        
        Args:
            filepath: Path to binary file (.o, .bin, .elf)
            
        Returns:
            dict: Dictionary with:
                - 'model_features': numpy.ndarray of shape (27,) for model prediction
                - 'all_features': dict with all 42 features (27 + 15) for XAI
            
        Raises:
            ValueError: If file reading or feature extraction fails
        """
        try:
            # Step 1: Read binary file
            binary_data = self.read_binary(filepath)
            
            # Step 2: Disassemble into instructions
            instructions = self.disassemble(binary_data)
            
            if not instructions:
                print(f"Warning: No instructions found in {filepath}")
                # Return zero features if disassembly fails
                return {
                    'model_features': np.zeros(27, dtype=np.float64),
                    'all_features': {f: 0.0 for f in COMPLETE_FEATURE_LIST}
                }
            
            # Step 3: Extract feature groups
            basic = self.extract_basic_features(instructions)
            constants = self.detect_magic_constants(instructions)
            sbox = self.detect_sbox_patterns(instructions)
            loops = self.analyze_loop_structure(instructions)
            
            # Step 4: Combine all features
            all_features = {**basic, **constants, **sbox, **loops}
            
            # Step 5: Create ordered feature vector for MODEL (27 features only)
            model_features = np.array([all_features[f] for f in FEATURE_LIST], 
                                     dtype=np.float64)
            
            # Sanity check
            assert len(model_features) == 27, f"Expected 27 features, got {len(model_features)}"
            
            return {
                'model_features': model_features,
                'all_features': all_features  # Dictionary with all features for XAI
            }
            
        except Exception as e:
            raise ValueError(f"Feature extraction failed for {filepath}: {str(e)}")


# Test function for development
def test_extractor():
    """Test feature extraction on a sample binary"""
    extractor = BinaryFeatureExtractor()
    
    # Create a dummy binary for testing
    import tempfile
    with tempfile.NamedTemporaryFile(delete=False, suffix='.bin') as f:
        # Simple x86-64 code: mov eax, 1; xor ebx, ebx; ret
        f.write(b'\xb8\x01\x00\x00\x00\x31\xdb\xc3')
        temp_path = f.name
    
    try:
        features = extractor.extract_all_features(temp_path)
        print(f"✓ Extracted {len(features)} features")
        print(f"  First 5 features: {features[:5]}")
        print(f"  Feature names: {FEATURE_LIST[:5]}")
        return True
    except Exception as e:
        print(f"✗ Test failed: {e}")
        return False
    finally:
        import os
        os.unlink(temp_path)


if __name__ == "__main__":
    print("=" * 60)
    print("Binary Feature Extractor - Self Test")
    print("=" * 60)
    success = test_extractor()
    print("=" * 60)
    print(f"Status: {'PASSED' if success else 'FAILED'}")
    print("=" * 60)
