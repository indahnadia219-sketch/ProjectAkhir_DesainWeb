/* =====================================================
   SITE.JS — skrip bersama untuk semua halaman
   1. Fungsi bantu escapeHTML (dipakai mentor.js, projek.js, pendaftaran.js)
   2. Switch mode gelap / terang (disimpan di localStorage)
   3. Menu navigasi mobile (tombol ☰)
   ===================================================== */

// Mengamankan teks sebelum dimasukkan ke innerHTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

(function () {
    "use strict";

    var STORAGE_KEY = "nexora-theme";
    var root = document.documentElement;

    // ---------- membaca / menyimpan pilihan ----------

    function getSavedTheme() {
        try {
            var saved = localStorage.getItem(STORAGE_KEY);
            return saved === "light" || saved === "dark" ? saved : null;
        } catch (error) {
            return null; // localStorage diblokir -> abaikan
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (error) {
            /* tidak apa-apa, pilihan hanya berlaku di halaman ini */
        }
    }

    function getSystemTheme() {
        var prefersLight = window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: light)").matches;
        return prefersLight ? "light" : "dark";
    }

    // ---------- menerapkan tema ----------

    function updateButtons(theme) {
        var toLight = theme === "dark";
        var label = toLight ? "Ganti ke mode terang" : "Ganti ke mode gelap";

        document.querySelectorAll(".theme-toggle").forEach(function (button) {
            button.setAttribute("aria-label", label);
            button.setAttribute("title", label);
            button.setAttribute("aria-pressed", String(theme === "light"));
        });
    }

    function applyTheme(theme) {
        root.setAttribute("data-theme", theme);
        updateButtons(theme);
    }

    // Dijalankan langsung (skrip ada di <head>) agar tidak ada
    // kedipan warna saat halaman dimuat.
    applyTheme(getSavedTheme() || getSystemTheme());

    function toggleTheme() {
        var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";

        root.classList.add("theme-transition");
        applyTheme(next);
        saveTheme(next);

        window.setTimeout(function () {
            root.classList.remove("theme-transition");
        }, 350);
    }

    // ---------- menu mobile ----------

    function setupMobileMenu() {
        var button = document.querySelector(".nx-menu-btn");
        var nav = document.querySelector(".nx-nav");

        if (!button || !nav) return;

        function setOpen(open) {
            nav.classList.toggle("open", open);
            button.setAttribute("aria-expanded", String(open));
        }

        button.addEventListener("click", function () {
            setOpen(!nav.classList.contains("open"));
        });

        nav.addEventListener("click", function (event) {
            if (event.target.closest("a")) setOpen(false);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") setOpen(false);
        });
    }

    // ---------- inisialisasi setelah HTML siap ----------

    document.addEventListener("DOMContentLoaded", function () {
        updateButtons(root.getAttribute("data-theme"));

        document.querySelectorAll(".theme-toggle").forEach(function (button) {
            button.addEventListener("click", toggleTheme);
        });

        setupMobileMenu();
    });

    // Sinkron antar tab: ubah tema di satu tab -> tab lain ikut berubah
    window.addEventListener("storage", function (event) {
        if (event.key === STORAGE_KEY && (event.newValue === "light" || event.newValue === "dark")) {
            applyTheme(event.newValue);
        }
    });

    // Jika belum pernah memilih, ikuti perubahan tema sistem operasi
    if (window.matchMedia) {
        var media = window.matchMedia("(prefers-color-scheme: light)");
        var onSystemChange = function () {
            if (!getSavedTheme()) applyTheme(getSystemTheme());
        };
        if (media.addEventListener) media.addEventListener("change", onSystemChange);
    }
})();
