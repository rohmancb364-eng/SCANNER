
let scanner = null;
let running = false;
let lastText = "";
let lastTime = 0;

function tingTung() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;

    const ctx = new Audio();
    [880, 1174.66].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.frequency.value = freq;
        osc.type = "sine";

        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.17);
        gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.17 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.17 + 0.22);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + i * 0.17);
        osc.stop(ctx.currentTime + i * 0.17 + 0.24);
    });

    setTimeout(() => ctx.close(), 700);
}

function scanSuccess(text) {
    const now = Date.now();

    if (text === lastText && now - lastTime < 2500) return;

    lastText = text;
    lastTime = now;

    try {
        const data = JSON.parse(text);

        if (
            data.type !== "QR-CODE-SYSTEM" ||
            data.version !== 1 ||
            typeof data.name !== "string" ||
            typeof data.class !== "string" ||
            !data.name.trim() ||
            !data.class.trim()
        ) {
            throw new Error("QR tidak valid");
        }

        document.getElementById("empty-result").classList.add("hidden");
        document.getElementById("scan-result").classList.remove("hidden");

        document.getElementById("result-name").textContent = data.name;
        document.getElementById("result-class").textContent = data.class;

        tingTung();
        showToast("QR berhasil dibaca!");

    } catch {
        showToast("QR tidak valid!");
    }
}

document.getElementById("start-scan").onclick = async function() {
    if (typeof Html5Qrcode === "undefined") {
        showToast("Library scanner belum tersedia.");
        return;
    }

    if (running) return;

    scanner = new Html5Qrcode("reader");

    try {
        await scanner.start(
            { facingMode: "environment" },
            { fps: 10, qrbox: { width: 230, height: 230 } },
            scanSuccess,
            () => {}
        );

        running = true;
        document.getElementById("start-scan").disabled = true;
        document.getElementById("stop-scan").disabled = false;
        document.getElementById("scanner-status").textContent = "Kamera aktif.";

    } catch (error) {
        showToast("Kamera gagal diaktifkan. Periksa izin kamera.");
        document.getElementById("scanner-status").textContent =
            "Gunakan HTTPS atau localhost dan izinkan kamera.";
        try {
            await scanner.clear();
        } catch {}
        scanner = null;
    }
};

document.getElementById("stop-scan").onclick = async function() {
    if (!scanner || !running) return;

    try {
        await scanner.stop();
        await scanner.clear();
    } catch (error) {
        console.error(error);
    }

    running = false;
    document.getElementById("start-scan").disabled = false;
    document.getElementById("stop-scan").disabled = true;
    document.getElementById("scanner-status").textContent = "Kamera dihentikan.";
};

document.getElementById("clear-result").onclick = function() {
    document.getElementById("scan-result").classList.add("hidden");
    document.getElementById("empty-result").classList.remove("hidden");
    lastText = "";
    showToast("Hasil dibersihkan.");
};
