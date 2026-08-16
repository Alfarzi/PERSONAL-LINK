function sharePage() {
    if (navigator.share) {
        navigator.share({
            title: "Alfarizi | Links",
            text: "Check out my links!",
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(window.location.href);
        alert("Link berhasil disalin!");
    }
}