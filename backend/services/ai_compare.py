import os
import requests
from difflib import SequenceMatcher
from typing import Optional
import math
import config
from utils.logger import log_info, log_error, log_interview
import numpy as np


def _similarity(a: str, b: str) -> float:
    return SequenceMatcher(None, a.strip().lower(), b.strip().lower()).ratio()


def _cosine(a: list, b: list) -> float:
    a = np.array(a, dtype=float)
    b = np.array(b, dtype=float)
    if np.linalg.norm(a) == 0 or np.linalg.norm(b) == 0:
        return 0.0
    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))


def get_openai_answer(prompt: str) -> Optional[str]:
    api_key = config.OPENAI_API_KEY
    if not api_key:
        return None
    url = "https://api.openai.com/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }
    data = {
        "model": "gpt-4o-mini",
        "messages": [{"role": "user", "content": prompt}],
        "max_tokens": 300,
    }
    try:
        resp = requests.post(url, json=data, headers=headers, timeout=10)
        resp.raise_for_status()
        j = resp.json()
        # navigate OpenAI Chat Completion response
        return j.get("choices", [])[0].get("message", {}).get("content")
    except Exception:
        log_error("openai chat completion failed")
        return None


def get_gemini_answer(prompt: str) -> Optional[str]:
    api_key = config.GEMINI_API_KEY
    if not api_key:
        return None
    # Placeholder implementation - replace with official Gemini API call if available
    url = "https://api.openai.com/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }
    data = {
        "model": "gemini-1.0",
        "messages": [{"role": "user", "content": prompt}],
        "max_tokens": 300,
    }
    try:
        resp = requests.post(url, json=data, headers=headers, timeout=10)
        resp.raise_for_status()
        j = resp.json()
        return j.get("choices", [])[0].get("message", {}).get("content")
    except Exception:
        log_error("gemini chat completion failed")
        return None


def get_openai_embeddings(texts):
    api_key = config.OPENAI_API_KEY
    if not api_key:
        return None
    url = "https://api.openai.com/v1/embeddings"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }
    # prefer a small embedding model to reduce cost
    data = {"input": texts, "model": "text-embedding-3-small"}
    try:
        resp = requests.post(url, json=data, headers=headers, timeout=10)
        resp.raise_for_status()
        j = resp.json()
        embeddings = [item["embedding"] for item in j.get("data", [])]
        return embeddings
    except Exception:
        log_error("openai embeddings request failed")
        return None


def get_ai_answer(prompt: str, provider: str = "openai") -> Optional[str]:
    if provider == "gemini":
        return get_gemini_answer(prompt)
    return get_openai_answer(prompt)


def candidate_matches_ai(candidate_answer: str, ai_answer: str, threshold: float = None, method: str = "lexical") -> bool:
    """
    Compare candidate_answer with ai_answer.
    method: 'lexical' for SequenceMatcher, 'embedding' for semantic similarity using OpenAI embeddings.
    threshold: override threshold (0-1)
    """
    if threshold is None:
        threshold = config.AI_ANSWER_MATCH_THRESHOLD
    if not ai_answer:
        return False
    score = get_similarity_score(candidate_answer, ai_answer, method=method)
    # log the comparison for audits
    log_interview(f"compare method={method} score={score:.4f} threshold={threshold}")
    if threshold is None:
        threshold = config.AI_ANSWER_MATCH_THRESHOLD
    return float(score) >= float(threshold)


def get_similarity_score(candidate_answer: str, ai_answer: str, method: str = "lexical") -> float:
    """Return similarity score in range [0,1] between candidate_answer and ai_answer."""
    if not ai_answer:
        return 0.0
    try:
        if method == "embedding":
            emb = get_openai_embeddings([candidate_answer, ai_answer])
            if emb and len(emb) == 2:
                return float(_cosine(emb[0], emb[1]))
            # fallback
            return float(_similarity(candidate_answer, ai_answer))
        else:
            return float(_similarity(candidate_answer, ai_answer))
    except Exception as e:
        log_error(f"error computing similarity score: {e}")
        return float(_similarity(candidate_answer, ai_answer))
