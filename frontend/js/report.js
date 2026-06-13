async function loadReport() {

    const params =
        new URLSearchParams(
            window.location.search
        );

    const id =
        params.get("id");

    const response =
        await apiRequest(
            `/report/${id}`
        );

    document.getElementById(
        "reportData"
    ).innerHTML =
        JSON.stringify(
            response,
            null,
            2
        );
}

loadReport();