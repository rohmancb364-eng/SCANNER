
const pages = ["dashboard", "scanner", "generator"];

const titles = {
    dashboard: "Dashboard",
    scanner: "QR Scanner",
    generator: "QR Generator"
};

function showPage(name) {
    pages.forEach(page => {
        document.getElementById(page + "-page")
            .classList.toggle("active", page === name);
    });

    document.getElementById("page-title").textContent = titles[name];
}

document.querySelectorAll("[data-page]").forEach(button => {
    button.onclick = () => showPage(button.dataset.page);
});

document.querySelectorAll("[data-go]").forEach(button => {
    button.onclick = () => showPage(button.dataset.go);
});

let toastTimer;

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.style.display = "block";

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.style.display = "none";
    }, 2500);
}
