
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // MENGAMBIL ELEMEN HTML
    // =====================================

    const categoryFilters = document.querySelectorAll(
        ".category-filter"
    );

    const levelFilters = document.querySelectorAll(
        ".level-filter"
    );

    const priceFilters = document.querySelectorAll(
        ".price-filter"
    );

    const courseCards = document.querySelectorAll(
        ".course-card"
    );

    const resultCount = document.getElementById(
        "result-count"
    );

    const noResult = document.getElementById(
        "no-result"
    );

    const resetButton = document.getElementById(
        "reset-filter"
    );


    // =====================================
    // FUNGSI FILTER KURSUS
    // =====================================

    function filterCourses() {

        // Mengambil kategori yang dipilih
        const selectedCategories = Array.from(categoryFilters)
            .filter(function (checkbox) {
                return checkbox.checked;
            })
            .map(function (checkbox) {
                return checkbox.value;
            });


        // Mengambil level yang dipilih
        const selectedLevels = Array.from(levelFilters)
            .filter(function (checkbox) {
                return checkbox.checked;
            })
            .map(function (checkbox) {
                return checkbox.value;
            });


        // Mengambil harga yang dipilih
        const selectedPrices = Array.from(priceFilters)
            .filter(function (checkbox) {
                return checkbox.checked;
            })
            .map(function (checkbox) {
                return checkbox.value;
            });


        // Menghitung kursus yang ditampilkan
        let visibleCourses = 0;


        // Memeriksa setiap kartu kursus
        courseCards.forEach(function (card) {

            const category = card.dataset.category;
            const level = card.dataset.level;
            const price = Number(card.dataset.price);


            // ---------------------------------
            // FILTER KATEGORI
            // ---------------------------------

            const categoryMatch =
                selectedCategories.length === 0 ||
                selectedCategories.includes(category);


            // ---------------------------------
            // FILTER LEVEL
            // ---------------------------------

            const levelMatch =
                selectedLevels.length === 0 ||
                selectedLevels.includes(level);


            // ---------------------------------
            // FILTER HARGA
            // ---------------------------------

            let priceMatch = false;

            if (selectedPrices.length === 0) {

                priceMatch = true;

            } else {

                priceMatch = selectedPrices.some(function (selectedPrice) {

                    if (selectedPrice === "500000-650000") {
                        return price >= 500000 && price <= 650000;
                    }

                    if (selectedPrice === "800000") {
                        return price === 800000;
                    }

                    if (selectedPrice === "1100000") {
                        return price === 1100000;
                    }

                    return false;

                });

            }


            // ---------------------------------
            // MENAMPILKAN HASIL FILTER
            // ---------------------------------

            if (categoryMatch && levelMatch && priceMatch) {

                card.style.display = "";

                visibleCourses++;

            } else {

                card.style.display = "none";

            }

        });


        // =====================================
        // MEMPERBARUI JUMLAH KURSUS
        // =====================================

        resultCount.textContent =
            "Menampilkan " + visibleCourses +
            " dari " + courseCards.length + " kursus";


        // =====================================
        // PESAN JIKA KURSUS TIDAK DITEMUKAN
        // =====================================

        if (visibleCourses === 0) {

            noResult.style.display = "block";

        } else {

            noResult.style.display = "none";

        }

    }


    // =====================================
    // EVENT FILTER KATEGORI
    // =====================================

    categoryFilters.forEach(function (checkbox) {

        checkbox.addEventListener("change", filterCourses);

    });


    // =====================================
    // EVENT FILTER LEVEL
    // =====================================

    levelFilters.forEach(function (checkbox) {

        checkbox.addEventListener("change", filterCourses);

    });


    // =====================================
    // EVENT FILTER HARGA
    // =====================================

    priceFilters.forEach(function (checkbox) {

        checkbox.addEventListener("change", filterCourses);

    });


    // =====================================
    // RESET FILTER
    // =====================================

    resetButton.addEventListener("click", function () {

        // Reset kategori
        categoryFilters.forEach(function (checkbox) {
            checkbox.checked = false;
        });


        // Reset level
        levelFilters.forEach(function (checkbox) {
            checkbox.checked = false;
        });


        // Reset harga
        priceFilters.forEach(function (checkbox) {
            checkbox.checked = false;
        });


        // Tampilkan semua kursus
        filterCourses();

    });


    // =====================================
    // MENJALANKAN FILTER PERTAMA KALI
    // =====================================

    filterCourses();

});
