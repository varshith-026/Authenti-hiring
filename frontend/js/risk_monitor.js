function getRiskStatus(score) {

    if (score <= 30) {
        return "SAFE";
    }

    if (score <= 60) {
        return "SUSPICIOUS";
    }

    return "HIGH RISK";
}


setInterval(() => {

    const score =
        parseInt(
            document.getElementById(
                "riskScore"
            ).innerText
        ) || 0;

    document.getElementById(
        "riskStatus"
    ).innerText =
        getRiskStatus(score);

}, 1000);