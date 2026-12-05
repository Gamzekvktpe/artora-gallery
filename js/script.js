// =====================================
// ARTORA - JAVASCRIPT
// =====================================

// 1. MOBİL MENÜ ELEMANLARI

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// 2. MENÜ AÇMA VE KAPATMA FONKSİYONU

function toggleMenu() {
    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Menüyü kapat" : "Menüyü aç"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
}

// 3. MENÜ BUTONUNA TIKLAMA OLAYI

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", toggleMenu);

    // Menü bağlantısına tıklanınca menüyü kapat
    const menuItems = navLinks.querySelectorAll("a");

    menuItems.forEach(function(item) {
        item.addEventListener("click", function() {
            navLinks.classList.remove("show");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// 4. EKRAN BOYUTU DEĞİŞTİĞİNDE MENÜYÜ DÜZENLE

window.addEventListener("resize", function() {
    if (window.innerWidth > 650) {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

console.log("ARTORA başarıyla yüklendi!");
// =====================================
// ARTORA - KOLEKSIYON SISTEMI
// =====================================

// HTML elemanlarını seçiyoruz
const artSearch = document.getElementById("artSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const artCards = document.querySelectorAll(".collection-card");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

// Aktif kategori
let selectedCategory = "all";

// Favorileri tarayıcıdan al
let favorites = JSON.parse(
    localStorage.getItem("artoraFavorites") || "[]"
);

// Eserleri filtreleme fonksiyonu
function filterArtworks() {

    const searchText = artSearch.value.toLocaleLowerCase("tr");

    let visibleCount = 0;

    artCards.forEach(function(card) {

        const category = card.dataset.category;
        const title = card.dataset.title.toLocaleLowerCase("tr");
        const artist = card.dataset.artist.toLocaleLowerCase("tr");

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        const matchesSearch =
            title.includes(searchText) ||
            artist.includes(searchText);

        if (matchesCategory && matchesSearch) {

            card.style.display = "block";
            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    // Eser sayısını güncelle
    resultCount.textContent =
        visibleCount + " eser listeleniyor";

    // Sonuç yoksa mesaj göster
    noResults.hidden = visibleCount !== 0;
}

// Arama kutusunu dinle
if (artSearch) {
    artSearch.addEventListener("input", filterArtworks);
}

// Kategori butonlarını dinle
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.filter;

        // Aktif buton görünümü
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterArtworks();

    });

});

// Favori durumlarını ekrana aktar
function updateFavorites() {

    document.querySelectorAll(".favorite-btn").forEach(function(button) {

        const artworkId = button.dataset.favorite;
        const isFavorite = favorites.includes(artworkId);

        button.classList.toggle("active", isFavorite);
        button.textContent = isFavorite ? "♥" : "♡";

        button.setAttribute(
            "aria-pressed",
            isFavorite ? "true" : "false"
        );

    });

}

// Favoriye ekleme ve çıkarma
document.querySelectorAll(".favorite-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const artworkId = button.dataset.favorite;

        if (favorites.includes(artworkId)) {

            favorites = favorites.filter(function(id) {
                return id !== artworkId;
            });

        } else {

            favorites.push(artworkId);

        }

        // Favorileri tarayıcıya kaydet
        localStorage.setItem(
            "artoraFavorites",
            JSON.stringify(favorites)
        );

        updateFavorites();

    });

});

// Sayfa açıldığında favorileri göster
updateFavorites();

console.log("ARTORA koleksiyon sistemi aktif!");
// =====================================
// ARTORA - CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (!fullName || !email || !subject || !message) {
            formMessage.textContent = "Lütfen tüm alanları doldurun.";
            return;
        }

        formMessage.style.color = "green";

        formMessage.textContent =
            "Mesajınız başarıyla kontrol edildi! Demo form olduğu için henüz gönderilmedi.";

        contactForm.reset();

    });

}
// ARTORA sanat eseri verileri
const artoraGallery = [
    {
        title: "Sessizliğin Rengi",
        artist: "Ahmet Yılmaz",
        category: "abstract"
    },
    {
        title: "Mavi Düşler",
        artist: "Elif Demir",
        category: "modern"
    },
    {
        title: "Doğanın İzleri",
        artist: "Mehmet Kaya",
        category: "painting"
    }
];

console.log("ARTORA eser koleksiyonu:", artoraGallery);
console.log("Toplam eser sayısı:", artoraGallery.length);

artoraGallery.forEach(function(eser) {
    console.log(eser.title + " - " + eser.artist);
});

