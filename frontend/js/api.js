const API_BASE = `${location.origin}/api`;

async function apiRequest(url, method = "GET", data = null) {

    const options = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(
        `${API_BASE}${url}`,
        options
    );

    return await response.json();
}