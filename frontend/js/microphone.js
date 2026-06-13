async function startMicrophone() {

    try {

        const stream =
            await navigator.mediaDevices
            .getUserMedia({
                audio: true
            });

        console.log(
            "Microphone Connected"
        );

    } catch (error) {

        console.error("Microphone access failed:", error);
        if (
            error.name === "NotAllowedError" ||
            error.name === "PermissionDeniedError" ||
            error.name === "PermissionDismissedError"
        ) {
            alert("Microphone permission is required. The candidate must allow access or the session will end.");
            window.location.href = "index.html";
        }
    }
}

startMicrophone();