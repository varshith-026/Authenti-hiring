from flask import Blueprint, request, jsonify

from services.ai_compare import get_ai_answer, candidate_matches_ai, get_similarity_score


ai_bp = Blueprint("ai_compare", __name__)


@ai_bp.route("/compare-answer", methods=["POST"])
def compare_answer():
    data = request.get_json() or {}
    question = data.get("question")
    candidate_answer = data.get("candidate_answer")
    provider = data.get("provider", "openai")
    method = data.get("method", "lexical")
    threshold_override = data.get("threshold_override")
    if not question or not candidate_answer:
        return jsonify({"error": "missing question or candidate_answer"}), 400

    ai_answer = get_ai_answer(question, provider=provider)
    if not ai_answer:
        return jsonify({"ai_answer": None, "matched": False, "matched_score": 0.0})

    score = get_similarity_score(candidate_answer, ai_answer, method=method)
    matched = candidate_matches_ai(candidate_answer, ai_answer, threshold=threshold_override, method=method)
    if matched:
        return jsonify({"ai_answer": ai_answer, "matched": True, "matched_score": float(score)})
    return jsonify({"ai_answer": None, "matched": False, "matched_score": float(score)})
