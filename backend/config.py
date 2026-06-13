import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DATABASE = os.path.join(BASE_DIR, "database", "authentihire.db")

UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")

PHOTO_FOLDER = os.path.join(UPLOAD_FOLDER, "photos")
VOICE_FOLDER = os.path.join(UPLOAD_FOLDER, "voices")
RECORDING_FOLDER = os.path.join(UPLOAD_FOLDER, "recordings")

SECRET_KEY = "authentihire_secret_key"

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "wav", "mp3"}

# AI / third-party API keys (load from environment variables)
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Similarity threshold (0-1) to consider candidate answer matching AI answer
AI_ANSWER_MATCH_THRESHOLD = float(os.getenv("AI_ANSWER_MATCH_THRESHOLD", "0.8"))