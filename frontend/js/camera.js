async function startCamera() {
    const video = document.getElementById("video");
    if (!video) {
        console.error("Video element not found");
        return;
    }

    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                width: { ideal: 1280 },
                height: { ideal: 720 },
                facingMode: "user"
            },
            audio: false
        });

        video.srcObject = stream;
        video.playsInline = true;
        video.muted = true;

        await video.play();
        console.log("Camera started");
    } catch (error) {
        console.error("Camera start failed:", error);
        if (
            error.name === "NotAllowedError" ||
            error.name === "PermissionDeniedError" ||
            error.name === "PermissionDismissedError"
        ) {
            alert("Camera permission is required. The candidate must allow access or the session will end.");
            window.location.href = "index.html";
        }
    }
}

window.startCamera = startCamera;