async function registerCandidate() {

    const name =
        document.getElementById("name").value;

    let email =
        document.getElementById("email").value;
    email = (email || '').trim().toLowerCase();

    const response = await apiRequest(
        "/register",
        "POST",
        {
            name: name,
            email: email
        }
    );

    if (response.success) {

        localStorage.setItem("candidate_id", response.candidate_id);
        localStorage.setItem("registered_email", email);

        const msg = document.getElementById('regMessage');
        if (msg) {
            msg.innerText = 'Registration successful. Click Login to continue.';
            msg.style.display = 'block';
        } else {
            alert('Registration Successful');
        }

        // Do not auto-redirect — user will click Login to proceed.

    } else {

        alert("Registration Failed");
    }
}