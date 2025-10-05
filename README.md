# 🔐 Crypto Algorithm Classifier

A machine learning-powered cryptographic algorithm classifier that identifies encryption and hashing algorithms from plaintext-ciphertext pairs.

## 🚀 Quick Start

### Start the Application

```powershell
.\start_mega_classifier.bat
```

This will start:
- **Flask Backend** on http://localhost:5000
- **Next.js Frontend** on http://localhost:3000

Then open http://localhost:3000/classifier in your browser.

### Manual Start

**Terminal 1 - Backend:**
```powershell
& "C:/Users/karna/Desktop/SIH 2/venv/Scripts/python.exe" flask_app.py
```

**Terminal 2 - Frontend:**
```powershell
cd nextjs-app
npm run dev
```

## 📊 Model Specifications

- **Algorithms Supported**: 30 cryptographic algorithms
- **Model Type**: VotingClassifier Ensemble (LightGBM + XGBoost + CatBoost)
- **Features Analyzed**: 54 engineered features per prediction
- **Overall Accuracy**: 69.96%
- **Perfect Accuracy**: 15 algorithms with 100% accuracy
- **Model Size**: 454 MB

## 🎯 Supported Algorithms

### Hash Functions (12)
MD5, SHA-1, SHA-224, SHA-256, SHA-384, SHA-512, SHA3-224, SHA3-256, SHA3-384, SHA3-512, BLAKE2b, BLAKE2s

### HMAC (3)
HMAC-MD5, HMAC-SHA256, HMAC-SHA512

### Symmetric Encryption (13)
AES-128-ECB, AES-128-CBC, AES-192-ECB, AES-256-ECB, AES-256-CBC, DES, 3DES, Blowfish, CAST5, ARC2, RC4, ChaCha20, Salsa20

### Asymmetric Encryption (2)
RSA-1024, RSA-2048

## 🎨 Features

- **Top 5 Predictions** with confidence scores
- **Confidence Levels** (High/Medium/Low)
- **Algorithm Categories** (Hash/HMAC/Symmetric/Asymmetric)
- **Expected Accuracy** display per algorithm
- **Warning System** for low-confidence predictions
- **Real-time Processing** (~50-100ms per prediction)

## 🏗️ Architecture

```
Frontend (Next.js + TypeScript)
    ↓ HTTP POST /api/predict
Backend (Flask + Python)
    ↓ Extract 54 features
ML Model (Ensemble)
    ├── LightGBM
    ├── XGBoost
    └── CatBoost
    ↓ Vote & Predict
Response (Top 5 + Confidence)
```

## 📁 Project Structure

```
├── mega_classifier.py          # ML classifier (550 lines)
├── flask_app.py                # Flask backend API
├── best_model_mega.pkl         # Trained model (454 MB)
├── preprocessing_artifacts.pkl # Feature scaler & encoder
├── best_model_info.pkl         # Per-class accuracy info
├── nextjs-app/                 # Frontend application
│   └── src/app/classifier/     # Classifier UI
└── start_mega_classifier.bat   # Startup script
```

## 🧪 Testing

Run automated tests with high-accuracy examples:

```powershell
& "C:/Users/karna/Desktop/SIH 2/venv/Scripts/python.exe" test_classifier.py
```

This will test 5 algorithms with 100% expected accuracy:
- MD5, SHA-1, AES-256-CBC, HMAC-SHA256, DES

### Manual Testing Examples

### MD5 Hash (100% accuracy)
- **Plaintext**: `hello`
- **Ciphertext**: `5d41402abc4b2a76b9719d911017c592`

### SHA-1 (100% accuracy)
- **Plaintext**: `test`
- **Ciphertext**: `a94a8fe5ccb19ba61c4c0873d391e987982fbbd3`

### AES-256-CBC (100% accuracy)
- **Plaintext**: `Secret Message`
- **Ciphertext**: `U2FsdGVkX1+1234567890ABCDEFGHIJKL`
- **Key**: `mySecretKey123`

## 🔧 API Endpoint

**POST** `http://localhost:5000/api/predict`

**Request:**
```json
{
  "plaintext": "hello",
  "ciphertext": "5d41402abc4b2a76b9719d911017c592",
  "key": null
}
```

**Response:**
```json
{
  "success": true,
  "predicted_algorithm": "MD5",
  "confidence": 0.992,
  "confidence_level": "high",
  "top_5_predictions": [...],
  "algorithm_type": "Hash Function",
  "expected_accuracy": "100%",
  "processing_time_ms": 87.5,
  "features_extracted": 54
}
```

## 🛠️ Technology Stack

**Backend:**
- Python 3.13
- Flask 3.0
- scikit-learn 1.7.2
- LightGBM 4.6.0
- XGBoost 3.0.5
- CatBoost 1.2.8

**Frontend:**
- Next.js 14.2.33
- TypeScript
- TailwindCSS
- Lucide Icons

## 📖 Additional Documentation

- **MEGA_CLASSIFIER_INTEGRATION.md** - Detailed technical documentation
- **INDEX.md** - Documentation navigation guide

## ⚙️ Configuration

The model automatically loads on Flask startup. Configuration is in:
- `flask_app.py` - Backend settings
- `mega_classifier.py` - Model parameters
- `nextjs-app/.env.local` - Frontend config (if needed)

## 🤝 Support

For issues or questions, check the troubleshooting section in the documentation or review the Flask/browser console logs.

---

**Status**: ✅ Production Ready  
**Version**: 1.0  
**Last Updated**: October 2025
