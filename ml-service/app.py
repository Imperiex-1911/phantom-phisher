"""
Phantom Phisher ML Service
FastAPI service for phishing email classification
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import re
from typing import List
import pickle
import os

app = FastAPI(title="Phantom Phisher ML Service", version="1.0.0")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class EmailRequest(BaseModel):
    subject: str
    body: str
    sender: str


class PredictionResponse(BaseModel):
    phishing_probability: float
    is_phishing: bool
    indicators: List[str]
    confidence: str


# Feature extraction functions
def extract_features(subject: str, body: str, sender: str) -> dict:
    """Extract features from email content"""
    full_text = f"{subject} {body} {sender}".lower()
    
    features = {
        # Urgency indicators
        'has_urgency': int(bool(re.search(r'\b(urgent|immediate|now|act now|verify|suspended|expire|limited time)\b', full_text))),
        
        # Threat/pressure tactics
        'has_threats': int(bool(re.search(r'\b(suspend|block|close|terminate|lock|restrict|delete)\b', full_text))),
        
        # Money/prize mentions
        'has_money': int(bool(re.search(r'\b(prize|winner|won|\$\d+|claim|reward|refund)\b', full_text))),
        
        # Suspicious links
        'has_link': int(bool(re.search(r'http[s]?://', body))),
        'has_ip_address': int(bool(re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', full_text))),
        'has_shortened_url': int(bool(re.search(r'\b(bit\.ly|tinyurl|goo\.gl|ow\.ly)\b', full_text))),
        
        # Domain issues
        'suspicious_domain': int(bool(re.search(r'[0-9]', sender.split('@')[-1] if '@' in sender else ''))),
        'free_email_domain': int(bool(re.search(r'@(gmail|yahoo|hotmail|outlook|aol)\.com', sender))),
        
        # Spelling/typos (common in phishing)
        'has_typos': int(bool(re.search(r'\b(paypa1|g00gle|micros0ft|amaz0n|app1e)\b', full_text))),
        
        # Request for information
        'asks_for_info': int(bool(re.search(r'\b(password|credit card|ssn|social security|bank|account number|verify account)\b', full_text))),
        
        # Poor grammar indicators
        'poor_grammar': int(bool(re.search(r'dear (customer|user|member)', full_text))),
        
        # Attachment mentions
        'has_attachment': int(bool(re.search(r'\b(attachment|attached|download|file)\b', full_text))),
        
        # Length
        'body_length': len(body),
        'subject_length': len(subject),
    }
    
    return features


def get_indicators(features: dict) -> List[str]:
    """Convert features to human-readable indicators"""
    indicators = []
    
    if features['has_urgency']:
        indicators.append('Urgent language')
    if features['has_threats']:
        indicators.append('Threatening tone')
    if features['has_money']:
        indicators.append('Money/prize mention')
    if features['has_link']:
        indicators.append('Contains links')
    if features['has_ip_address']:
        indicators.append('IP address in URL')
    if features['suspicious_domain']:
        indicators.append('Suspicious sender domain')
    if features['has_typos']:
        indicators.append('Typosquatting detected')
    if features['asks_for_info']:
        indicators.append('Requests sensitive information')
    if features['poor_grammar']:
        indicators.append('Generic greeting')
    if features['has_shortened_url']:
        indicators.append('Shortened URL')
    
    return indicators


def rule_based_classifier(features: dict) -> float:
    """
    Rule-based classifier (used until ML model is trained)
    Returns probability score (0-1)
    """
    score = 0.0
    
    # High-weight indicators
    if features['has_threats']:
        score += 0.25
    if features['asks_for_info']:
        score += 0.25
    if features['has_typos']:
        score += 0.20
    if features['has_urgency']:
        score += 0.15
    if features['suspicious_domain']:
        score += 0.15
    
    # Medium-weight indicators
    if features['has_money']:
        score += 0.10
    if features['has_ip_address']:
        score += 0.10
    if features['has_shortened_url']:
        score += 0.10
    if features['poor_grammar']:
        score += 0.05
    
    # Normalize to 0-1
    return min(score, 1.0)


@app.get("/")
def read_root():
    return {
        "service": "Phantom Phisher ML Service",
        "status": "running",
        "version": "1.0.0",
        "endpoints": {
            "predict": "POST /predict",
            "health": "GET /health"
        }
    }


@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "ml-classifier"}


@app.post("/predict", response_model=PredictionResponse)
def predict(email: EmailRequest):
    """
    Classify email as phishing or safe
    """
    # Extract features
    features = extract_features(email.subject, email.body, email.sender)
    
    # Get phishing probability (using rule-based for now)
    # In Phase 2 advanced, we'll replace this with trained ML model
    probability = rule_based_classifier(features)
    
    # Get human-readable indicators
    indicators = get_indicators(features)
    
    # Determine if phishing (threshold: 0.5)
    is_phishing = probability > 0.5
    
    # Confidence level
    if probability > 0.8:
        confidence = "High"
    elif probability > 0.5:
        confidence = "Medium"
    else:
        confidence = "Low"
    
    return PredictionResponse(
        phishing_probability=round(probability, 2),
        is_phishing=is_phishing,
        indicators=indicators if indicators else ["No suspicious indicators found"],
        confidence=confidence
    )


@app.get("/health")
def health_check():
    """Health check endpoint for browser extension"""
    return {
        "status": "healthy",
        "service": "Phantom Phisher ML Service",
        "version": "1.0.0"
    }


if __name__ == "__main__":
    import uvicorn
    print("🎃 Starting Phantom Phisher ML Service...")
    print("👻 ML Classifier ready on http://localhost:8000")
    uvicorn.run(app, host="0.0.0.0", port=8000)
