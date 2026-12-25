const clothes = [
    "",
    "images/party.webp",
    "images/spring.webp",
    "images/summer.webp",
    "images/autumn.webp",
    "images/winter.webp",
];

const names = [
    "越田(ノーマル)",
    "越田(パーティ)",
    "越田(はる)",
    "越田(なつ)",
    "越田(あき)",
    "越田(ふゆ)",
];
const talks = [
    "こんにちは！",
    "楽しくなると踊っちゃう",
    "ピクニックに行きたい",
    "夏の富良野に行ってみたい",
    "北海道は秋が長くて最高！",
    "今年こそは転びたくない",
];

let num = 0;

const kisekaeClothes = document.querySelector(".kisekae-clothes");
const kisekaeName = document.querySelector(".kisekae-name");
const kisekaeTalk = document.querySelector(".talk-text");

if(kisekaeClothes && kisekaeName){
setInterval(function(){

    kisekaeClothes.classList.remove("slide-in");
    kisekaeClothes.classList.add("slide-out");

    setTimeout(function(){

        num++;

        if(num >= clothes.length){
            num = 0;
        }

        kisekaeClothes.classList.remove("slide-out");

        if(clothes[num] === ""){
            kisekaeClothes.style.display = "none";
        }else{
            kisekaeClothes.src = clothes[num];
            kisekaeClothes.style.display = "block";
            kisekaeClothes.classList.add("slide-in");
        }

        kisekaeName.textContent = names[num];
        if(kisekaeTalk){
        kisekaeTalk.textContent = talks[num];
}

    }, 400);

}, 3000);
}

/* Worksメニューの開閉 */
const subToggles = document.querySelectorAll(".sub-toggle");

subToggles.forEach(function(toggle){

    toggle.addEventListener("click", function(){

        const subNav = toggle.closest("li").querySelector(".sub-nav");

        subNav.hidden = !subNav.hidden;

        toggle.setAttribute("aria-expanded", !subNav.hidden);

    });

});
/* スクロールアニメーション */
const fadeItems = document.querySelectorAll(
    ".work-h2, .detail-contain, .concept, .design, .review, .work-ready," +
    ".profile h2, .paper-pro, .works h2, .work-item, .contact h2, .paper-con"
);

const fadeObserver = new IntersectionObserver(function(entries){

    entries.forEach(function(entry){

        if(entry.isIntersecting){
            entry.target.classList.add("show");
            fadeObserver.unobserve(entry.target);
        }

    });

}, {
    rootMargin: "0px 0px -40px 0px"
});

fadeItems.forEach(function(item){

    item.classList.add("fade-up");
    fadeObserver.observe(item);

});
