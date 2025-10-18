# ML Service for Phantom Phisher

# Phishing Email Classifier using scikit-learn

Python-based FastAPI service that classifies emails as phishing or safe using machine learning.

## Features

- TF-IDF text vectorization
- Logistic Regression classifier
- Feature extraction (urgency keywords, suspicious domains, etc.)
- Confidence scores for predictions
- Explainable results (top contributing features)

## Setup

### Install Python 3.10+

Make sure you have Python installed:

```powershell
python --version
```

### Install Dependencies

```powershell
cd c:\Spooky\phantom-phisher\ml-service
pip install -r requirements.txt
```

### Run the Service

```powershell
python app.py
```

The service will run on http://localhost:8000

## API Endpoints

### `POST /predict`

Classifies an email as phishing or safe.

**Request:**

```json
{
  "subject": "URGENT: Account Suspended",
  "body": "Click here to verify your account...",
  "sender": "security@paypa1.com"
}
```

**Response:**

```json
{
  "phishing_probability": 0.87,
  "is_phishing": true,
  "indicators": ["urgent language", "suspicious domain", "threat tactics"]
}
```

### `GET /health`

Health check endpoint.

## How It Works

1. **Feature Extraction**: Extracts features like urgency keywords, suspicious URLs, domain mismatches
2. **TF-IDF Vectorization**: Converts text to numerical vectors
3. **Classification**: Uses Logistic Regression to predict phishing probability
4. **Explainability**: Returns top features that influenced the decision
