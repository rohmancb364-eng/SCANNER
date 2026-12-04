
document.getElementById("generator-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("student-name").value.trim();
    const studentClass = document.getElementById("student-class").value.trim();

    if (!name || !studentClass) return;

    if (typeof QRCode === "undefined") {
        showToast("Library QR belum tersedia.");
        return;
    }

    const data = {
        type: "QR-CODE-SYSTEM",
        version: 1,
        name: name,
        class: studentClass
    };

    const qr = document.getElementById("qrcode");
    qr.innerHTML = "";

    new QRCode(qr, {
        text: JSON.stringify(data),
        width: 220,
        height: 220,
        correctLevel: QRCode.CorrectLevel.H
    });

    document.getElementById("qr-name").textContent = name;
    document.getElementById("qr-class").textContent = studentClass;

    document.getElementById("qr-placeholder").classList.add("hidden");
    document.getElementById("qr-output").classList.remove("hidden");

    showToast("QR Code berhasil dibuat!");

    document.getElementById("download-qr").onclick = function() {
        const canvas = qr.querySelector("canvas");
        const img = qr.querySelector("img");

        const link = document.createElement("a");
        link.href = canvas ? canvas.toDataURL("image/png") : img.src;
        link.download = "QR-" + name.replace(/[^a-z0-9_-]/gi, "_") + ".png";
        link.click();
    };
});
