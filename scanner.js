
/* =====================================
   QR CODE SYSTEM
   QR CODE SCANNER
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const startButton = document.getElementById("start-scan");
    const stopButton = document.getElementById("stop-scan");

    const statusText = document.getElementById("scanner-status");

    const emptyResult = document.getElementById("empty-result");
    const scanResult = document.getElementById("scan-result");

    const resultName = document.getElementById("result-name");
    const resultClass = document.getElementById("result-class");

    const clearButton = document.getElementById("clear-result");

    let scanner = null;
    let isScanning = false;
    let isProcessing = false;


    // UPDATE STATUS
    function updateStatus(message) {
        statusText.textContent = message;
    }


    // SUARA TING-TUNG
    function playSuccessSound() {

        try {
            const AudioContext =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContext) return;

            const audio = new AudioContext();

            function playTone(frequency, startTime, duration) {

                const oscillator = audio.createOscillator();
                const gain = audio.createGain();

                oscillator.type = "sine";
                oscillator.frequency.value = frequency;

                gain.gain.setValueAtTime(0.001, startTime);
                gain.gain.exponentialRampToValueAtTime(
                    0.2,
                    startTime + 0.02
                );

                gain.gain.exponentialRampToValueAtTime(
                    0.001,
                    startTime + duration
                );

                oscillator.connect(gain);
                gain.connect(audio.destination);

                oscillator.start(startTime);
                oscillator.stop(startTime + duration);
            }

            const now = audio.currentTime;

            playTone(660, now, 0.15);
            playTone(880, now + 0.18, 0.25);

            setTimeout(() => audio.close(), 700);

        } catch (error) {
            console.log("Audio error:", error);
        }
    }


    // TAMPILKAN DATA SISWA
    function showStudent(data) {

        resultName.textContent = data.name;
        resultClass.textContent = data.class;

        emptyResult.style.display = "none";
        scanResult.style.display = "block";

        playSuccessSound();
    }


    // PROSES QR CODE
    function onScanSuccess(decodedText) {

        if (isProcessing) return;

        isProcessing = true;

        let studentData;

        try {

            studentData = JSON.parse(decodedText);

            if (
                studentData.type !== "QR-CODE-SYSTEM" ||
                studentData.version !== 1 ||
                typeof studentData.name !== "string" ||
                typeof studentData.class !== "string" ||
                !studentData.name.trim() ||
                !studentData.class.trim()
            ) {
                throw new Error("Format QR tidak valid.");
            }

            showStudent(studentData);

            updateStatus("QR Code berhasil dipindai!");

            // HENTIKAN KAMERA SETELAH BERHASIL
            stopScanner();

        } catch (error) {

            updateStatus("QR Code tidak valid. Gunakan QR dari sistem ini.");

            setTimeout(() => {
                isProcessing = false;
            }, 1500);

        }
    }


    // MULAI KAMERA
    async function startScanner() {

        if (isScanning) return;

        if (typeof Html5Qrcode === "undefined") {

            updateStatus("ERROR: Library scanner tidak berhasil dimuat.");
            return;
        }

        if (!window.isSecureContext) {

            updateStatus("Gunakan HTTPS atau localhost untuk akses kamera.");
            return;
        }

        if (!navigator.mediaDevices ||
            !navigator.mediaDevices.getUserMedia) {

            updateStatus("Browser tidak mendukung akses kamera.");
            return;
        }

        try {

            isProcessing = false;

            updateStatus("Menghubungkan ke kamera...");

            scanner = new Html5Qrcode("reader");

            await scanner.start(
                { facingMode: "environment" },
                {
                    fps: 10,
                    qrbox: {
                        width: 230,
                        height: 230
                    },
                    aspectRatio: 1
                },
                onScanSuccess,
                function () {
                    // Tidak perlu menampilkan pesan
                    // setiap frame ketika QR belum terbaca.
                }
            );

            isScanning = true;

            updateStatus("KAMERA AKTIF — Arahkan ke QR Code.");

        } catch (error) {

            console.error("Scanner error:", error);

            const errorName = error.name || "";

            if (errorName === "NotAllowedError" ||
                errorName === "PermissionDeniedError") {

                updateStatus("Izin kamera ditolak. Periksa izin browser.");

            } else if (errorName === "NotFoundError" ||
                       errorName === "DevicesNotFoundError") {

                updateStatus("Kamera tidak ditemukan.");

            } else if (errorName === "NotReadableError" ||
                       errorName === "TrackStartError") {

                updateStatus("Kamera sedang digunakan aplikasi lain.");

            } else {

                updateStatus("Kamera gagal dibuka: " + errorName);
            }

            scanner = null;
            isScanning = false;
        }
    }


    // HENTIKAN KAMERA
    async function stopScanner() {

        if (!scanner || !isScanning) return;

        try {

            await scanner.stop();

            scanner.clear();

            isScanning = false;
            scanner = null;

            updateStatus("Kamera berhasil dihentikan.");

        } catch (error) {

            console.error("Stop scanner error:", error);

            isScanning = false;
            scanner = null;

            updateStatus("Kamera dihentikan.");
        }
    }


    // BERSIHKAN HASIL
    function clearResult() {

        resultName.textContent = "-";
        resultClass.textContent = "-";

        scanResult.style.display = "none";
        emptyResult.style.display = "block";

        isProcessing = false;

        updateStatus(
            isScanning
                ? "KAMERA AKTIF — Arahkan ke QR Code."
                : "Hasil pemindaian dibersihkan."
        );
    }


    // EVENT BUTTON
    startButton.addEventListener("click", startScanner);

    stopButton.addEventListener("click", stopScanner);

    clearButton.addEventListener("click", clearResult);

});
