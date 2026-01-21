let namePage = [
    "education",
    "aboutArabic",
    "religiousSciences",
    "booksAndNovels",
    "sport",
    "download",
    "companiesAndBrands",
    "investmentEstate",
    "safetyAndSecurity",
    "games",
    "aITools",
    "moviesAndSeries",
    "index",
];
let home = document.querySelector(".home");
home.onclick = function () {
    window.location.href = `./${namePage[12]}.html`;
};
let span = document.querySelector(".up");
window.onscroll = function () {
    this.scrollY >= 600
        ? span.classList.add("show-up")
        : span.classList.remove("show-up");
};
span.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
};
let visit = document.querySelectorAll(".visit");
for (let i = 0; i < visit.length - 1; i++) {
    visit[i].addEventListener("click", function () {
        window.location.href = `./${namePage[i]}.html`;
    });
}
let sectionMenu = document.querySelectorAll(".section-menu li");
for (let i = 0; i < sectionMenu.length; i++) {
    sectionMenu[i].addEventListener("click", function () {
        window.location.href = `./${namePage[i]}.html`;
        // sectionMenu[0].firstChild.classList.add("disabled");
    });
}
