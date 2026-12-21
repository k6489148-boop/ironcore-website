
const downloadBtn = document.getElementById("downloadBtn");
const downloadStatus = document.getElementById("downloadStatus");

// Replace this with your actual GitHub APK download URL
const APK_DOWNLOAD_URL = "https://drive.google.com/uc?export=download&id=1XKvNWMG9PePq59YtE-m5n7MPEuTgeB1V";
downloadBtn.addEventListener("click", function (event) {
    event.preventDefault();

    if (!APK_DOWNLOAD_URL) {
        downloadStatus.textContent =
            "APK coming soon. Stay tuned!";
        return;
    }

    downloadStatus.textContent = "Preparing your download...";

    window.location.href = APK_DOWNLOAD_URL;
});
