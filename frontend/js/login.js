async function loginUser() {

    let email = document.getElementById("email").value;
    email = (email || '').trim().toLowerCase();

    // Require camera access on login so the interviewer-controlled session can proceed
    try {
        if (window.startCamera) await window.startCamera();
    } catch (e) {
        console.error('startCamera error', e);
        alert('Camera access is required for interviewer-controlled evaluation. You will be redirected.');
        window.location.href = 'index.html';
        return;
    }

    const response = await apiRequest(
        "/login",
        "POST",
        {
            email: email
        }
    );

    if (response.success) {

        alert("Login Successful");

        window.location.href =
            "interview.html";

    } else {

        alert(response.message);
    }
}

// Prefill email if just registered
document.addEventListener('DOMContentLoaded', function () {
    try {
        const regEmail = localStorage.getItem('registered_email');
        if (regEmail) {
            const el = document.getElementById('email');
            if (el) el.value = regEmail;
        }
    } catch (e) {
        console.error(e);
    }
});