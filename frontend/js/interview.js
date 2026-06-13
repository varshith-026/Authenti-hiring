let currentRisk = 0;

async function analyzeInterview() {

    try {

        const response =
            await apiRequest(
                "/analyze-frame",
                "POST"
            );

        document.getElementById(
            "eyeStatus"
        ).innerText =
            response.eye_tracking.direction;

        document.getElementById(
            "livenessStatus"
        ).innerText =
            response.liveness.live
                ? "LIVE"
                : "FAKE";

        document.getElementById(
            "riskScore"
        ).innerText =
            response.risk_score;

        currentRisk =
            response.risk_score;

    } catch (error) {

        console.error(error);
    }
}

// Run immediately and then poll more frequently for snappier updates
analyzeInterview();

setInterval(
    analyzeInterview,
    2000
);


// Show an AI match popup in the bottom-right.
function showAiMatchPopup({ matched = false, score = 0.0, ai_answer = null, provider = null, method = null } = {}) {
    const el = document.getElementById('aiMatchPopup');
    if (!el) return;
    el.classList.add('ai-match-popup');
    el.classList.remove('hidden');
    el.classList.toggle('ai-match-success', matched);
    el.classList.toggle('ai-match-fail', !matched);
    el.style.display = 'flex';

    const scoreText = (typeof score === 'number') ? (score * 100).toFixed(1) + '%' : score;
    const providerText = provider ? ` via ${provider}` : '';
    const methodText = method ? ` (${method})` : '';

    el.innerHTML = `
        <div class="ai-match-dot"></div>
        <div class="ai-match-text">
            <div><strong>${matched ? 'AI Match Detected' : 'No AI Match'}</strong>${providerText}${methodText}</div>
            <div style="font-size:0.85rem;opacity:0.9;margin-top:6px;">Score: ${scoreText}</div>
        </div>
        <div class="ai-match-close" onclick="hideAiMatchPopup()">✕</div>
    `;

    // auto-hide after 6 seconds
    clearTimeout(window._aiMatchHideTimeout);
    window._aiMatchHideTimeout = setTimeout(() => {
        hideAiMatchPopup();
    }, 6000);
}

function hideAiMatchPopup() {
    const el = document.getElementById('aiMatchPopup');
    if (!el) return;
    el.classList.add('hidden');
    el.classList.remove('ai-match-success', 'ai-match-fail');
    el.style.display = 'none';
}

// Expose to global so other scripts can call it
window.showAiMatchPopup = showAiMatchPopup;
window.hideAiMatchPopup = hideAiMatchPopup;

document.addEventListener('DOMContentLoaded', function() {
    const testButton = document.getElementById('aiMatchTestButton');
    if (testButton) {
        testButton.addEventListener('click', function() {
            showAiMatchPopup({ matched: true, score: 0.78, provider: 'openai', method: 'lexical' });
        });
    }
});