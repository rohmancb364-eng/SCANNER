
/* =====================================
   QR CODE SYSTEM
   MAIN APPLICATION
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ELEMENT WEBSITE
    const startButton = document.getElementById("start-scan");
    const stopButton = document.getElementById("stop-scan");

    const generatorForm = document.getElementById("generator-form");

    const statusText = document.getElementById("scanner-status");

    // CEK ELEMENT
    if (
        !startButton ||
        !stopButton ||
        !generatorForm ||
        !statusText
    ) {
        console.error("Beberapa elemen HTML tidak ditemukan.");
        return;
    }

    // STATUS AWAL
    statusText.textContent = "Sistem siap digunakan.";

    // CEK LIBRARY QR SCANNER
    if (typeof Html5Qrcode === "undefined") {
        console.warn("Library QR Scanner belum dimuat.");
    } else {
        console.log("QR Scanner berhasil dimuat.");
    }

    // CEK LIBRARY QR GENERATOR
    if (typeof QRCode === "undefined") {
        console.warn("Library QR Generator belum dimuat.");
    } else {
        console.log("QR Generator berhasil dimuat.");
    }

    // LOG SISTEM
    console.log("================================");
    console.log("QR CODE SYSTEM");
    console.log("Application Ready");
    console.log("================================");

});
