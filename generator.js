
/* =================================
   QR CODE SYSTEM
   QR CODE GENERATOR
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("generator-form");
    const nameInput = document.getElementById("student-name");
    const classInput = document.getElementById("student-class");

    const qrContainer = document.getElementById("qrcode");
    const downloadButton = document.getElementById("download-qr");

    let generatedQR = false;

    // GENERATE QR CODE
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const studentName = nameInput.value.trim();
        const studentClass = classInput.value.trim();

        // VALIDASI INPUT
        if (!studentName || !studentClass) {
            alert("Nama dan kelas wajib diisi!");
            return;
        }

        // CEK LIBRARY
        if (typeof QRCode === "undefined") {
            alert("Library QR Code belum berhasil dimuat. Periksa koneksi internet.");
            return;
        }

        // DATA QR CODE
        const studentData = {
            type: "QR-CODE-SYSTEM",
            version: 1,
            name: studentName,
            class: studentClass
        };

        const qrText = JSON.stringify(studentData);

        // HAPUS QR LAMA
        qrContainer.innerHTML = "";

        // BUAT QR BARU
        new QRCode(qrContainer, {
            text: qrText,
            width: 250,
            height: 250,
            colorDark: "#0f172a",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });

        generatedQR = true;

        // TAMPILKAN TOMBOL DOWNLOAD
        downloadButton.style.display = "block";

    });


    // DOWNLOAD QR CODE
    downloadButton.addEventListener("click", function () {

        if (!generatedQR) {
            alert("Buat QR Code terlebih dahulu!");
            return;
        }

        const canvas = qrContainer.querySelector("canvas");
        const image = qrContainer.querySelector("img");

        let imageURL = "";

        if (canvas) {
            imageURL = canvas.toDataURL("image/png");
        } else if (image && image.src) {
            imageURL = image.src;
        }

        if (!imageURL) {
            alert("QR Code belum siap diunduh!");
            return;
        }

        const downloadLink = document.createElement("a");

        const safeName = nameInput.value
            .trim()
            .replace(/[^a-z0-9]/gi, "_");

        downloadLink.href = imageURL;
        downloadLink.download = "QR_" + safeName + ".png";

        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);

    });

});
