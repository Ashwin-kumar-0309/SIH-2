"""
Rule-Based Crypto Classifier - Fallback/Enhancement
====================================================
Uses deterministic rules to detect obvious cryptographic algorithms
Works as a fallback when ML model fails or as a confidence booster

This will CORRECTLY identify hash functions and common patterns!
"""

import re


class RuleBasedClassifier:
    """Fast rule-based detection for obvious crypto patterns"""
    
    def __init__(self):
        # Exact hash lengths (in hex characters)
        self.hash_lengths = {
            32: ['MD5', 'BLAKE2s'],
            40: ['SHA-1', 'RIPEMD-160'],
            56: ['SHA-224', 'SHA3-224'],
            64: ['SHA-256', 'SHA3-256', 'BLAKE2s'],
            96: ['SHA-384', 'SHA3-384'],
            128: ['SHA-512', 'SHA3-512', 'BLAKE2b'],
        }
    
    def is_hex(self, text):
        """Check if text is valid hexadecimal"""
        if not text:
            return False
        try:
            int(text, 16)
            return True
        except ValueError:
            return False
    
    def is_base64(self, text):
        """Check if text looks like base64"""
        if not text:
            return False
        # Base64 uses A-Za-z0-9+/= characters
        base64_pattern = re.compile(r'^[A-Za-z0-9+/]+=*$')
        return bool(base64_pattern.match(text))
    
    def detect(self, plaintext, ciphertext, key=None):
        """
        Detect algorithm using rules
        
        Returns:
            dict: {
                'detected': bool,
                'algorithm': str or None,
                'confidence': float,
                'method': str (rule used),
                'alternatives': list
            }
        """
        ciphertext_clean = ciphertext.strip()
        cipher_len = len(ciphertext_clean)
        
        # Check if HMAC (has key + hex output)
        if key and self.is_hex(ciphertext_clean):
            if cipher_len == 32:
                return {
                    'detected': True,
                    'algorithm': 'HMAC-MD5',
                    'confidence': 0.95,
                    'method': 'HMAC pattern (32 hex + key)',
                    'alternatives': ['MD5']
                }
            elif cipher_len == 64:
                return {
                    'detected': True,
                    'algorithm': 'HMAC-SHA256',
                    'confidence': 0.92,
                    'method': 'HMAC pattern (64 hex + key)',
                    'alternatives': ['SHA-256', 'SHA3-256']
                }
            elif cipher_len == 128:
                return {
                    'detected': True,
                    'algorithm': 'HMAC-SHA512',
                    'confidence': 0.90,
                    'method': 'HMAC pattern (128 hex + key)',
                    'alternatives': ['SHA-512', 'SHA3-512', 'BLAKE2b']
                }
        
        # Check for hash functions (hex output, no key)
        if not key and self.is_hex(ciphertext_clean):
            if cipher_len in self.hash_lengths:
                algorithms = self.hash_lengths[cipher_len]
                
                # Determine most likely based on length
                if cipher_len == 32:
                    primary = 'MD5'
                    confidence = 0.95
                elif cipher_len == 40:
                    primary = 'SHA-1'
                    confidence = 0.95
                elif cipher_len == 56:
                    primary = 'SHA-224'
                    confidence = 0.90
                elif cipher_len == 64:
                    # Could be SHA-256, SHA3-256, or BLAKE2s
                    # SHA-256 is most common
                    primary = 'SHA-256'
                    confidence = 0.92
                elif cipher_len == 96:
                    primary = 'SHA-384'
                    confidence = 0.90
                elif cipher_len == 128:
                    # Could be SHA-512, SHA3-512, or BLAKE2b
                    # SHA-512 is most common
                    primary = 'SHA-512'
                    confidence = 0.92
                else:
                    primary = algorithms[0]
                    confidence = 0.85
                
                return {
                    'detected': True,
                    'algorithm': primary,
                    'confidence': confidence,
                    'method': f'Hash length match ({cipher_len} hex chars)',
                    'alternatives': [a for a in algorithms if a != primary]
                }
        
        # Check for Base64 (likely encryption)
        if self.is_base64(ciphertext_clean):
            if key:
                # With key = likely AES
                key_len = len(key)
                if key_len >= 32:
                    return {
                        'detected': True,
                        'algorithm': 'AES-256-CBC',
                        'confidence': 0.85,
                        'method': 'Base64 + 256-bit key',
                        'alternatives': ['AES-256-GCM', 'AES-256-ECB']
                    }
                elif key_len >= 24:
                    return {
                        'detected': True,
                        'algorithm': 'AES-192-CBC',
                        'confidence': 0.82,
                        'method': 'Base64 + 192-bit key',
                        'alternatives': ['AES-192-GCM', 'AES-192-ECB']
                    }
                else:
                    return {
                        'detected': True,
                        'algorithm': 'AES-128-CBC',
                        'confidence': 0.80,
                        'method': 'Base64 + 128-bit key',
                        'alternatives': ['AES-128-GCM', 'DES', '3DES']
                    }
            else:
                # Base64 without key - harder to determine
                return {
                    'detected': False,
                    'algorithm': None,
                    'confidence': 0.0,
                    'method': 'Base64 detected but ambiguous',
                    'alternatives': ['AES-128-CBC', 'AES-256-CBC', 'DES', '3DES']
                }
        
        # No clear pattern detected
        return {
            'detected': False,
            'algorithm': None,
            'confidence': 0.0,
            'method': 'No clear pattern',
            'alternatives': []
        }


# Global instance
rule_classifier = RuleBasedClassifier()
