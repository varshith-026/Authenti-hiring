async function loadDashboard() {

    try {

        const response =
            await apiRequest(
                "/dashboard"
            );

        const table =
            document.getElementById(
                "candidateTable"
            );

        table.innerHTML = "";

        response.forEach(candidate => {

            table.innerHTML += `
            <tr>
                <td>${candidate[0]}</td>
                <td>${candidate[1]}</td>
                <td>${candidate[2]}</td>
            </tr>
            `;
        });

    } catch (error) {

        console.error(error);
    }
}

loadDashboard();