
alert("WEB SAYFAMA HOŞ GELDİNİZ:)");



// mobile ekranlarda menüyü açıp kapatmak için kullanılan fonksiyon
function toggleMenu() {
    // menu elementini al
    var menu = document.getElementById("nav-menu");
    
    // menu elementinin className'ini kontrol et
    if (menu.className.includes("active")) {
        menu.className = "nav-links";
    } else {
        menu.className = "nav-links active";
    }
}

// menüyü animasyonlu bir şekilde açıp kapatmak için kullanılan fonksiyon
function animateSkills() {
    // Get all skill bars
    var skillBars = document.getElementsByClassName("skill-level");
    
    // yetenek çubuklarını döngü ile gez
    for (var i = 0; i < skillBars.length; i++) {
        var bar = skillBars[i];
        var width = bar.style.width;
        //sıfırdan başlat ve width değerine doğru animasyonu başlat
        bar.style.width = "0%";
        bar.style.width = width;
    }
}

// sayfa yüklendiğinde yetenek çubuklarını animasyonlu bir şekilde başlat yani animateSkills fonksiyonunu çağır
window.onload = function() {
    animateSkills();
};
// Tema rengini değiştiren fonksiyon
function toggleTheme() {
    // :root değişkenlerini seç
    var root = document.documentElement;

    // Mevcut tema rengini kontrol et
    var currentTheme = getComputedStyle(root).getPropertyValue('--pink').trim();

    // Tema rengini değiştir
    if (currentTheme === '#f5b6cd') { // Varsayılan renk
        root.style.setProperty('--pink', '#b6f5cd'); // Yeni renk
        root.style.setProperty('--purple', '#c7ffe9');
    } else {
        root.style.setProperty('--pink', '#f5b6cd'); // Varsayılan renk
        root.style.setProperty('--purple', '#e9c7ff');
    }
}

// Tema değiştirme düğmesine tıklama olayını dinle
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
// Tema rengini değiştiren fonksiyon
function toggleTheme() {
    // :root değişkenlerini seç
    var root = document.documentElement;

    // Mevcut tema rengini kontrol et
    var currentTheme = getComputedStyle(root).getPropertyValue('--pink').trim();
    /*   */

    // Tema rengini değiştir
    if (currentTheme === '#f5b6cd') { // Varsayılan renk
        root.style.setProperty('--pink', '#b6f5cd'); // Yeni renk
        root.style.setProperty('--purple', '#c7ffe9');
    } else {
        root.style.setProperty('--pink', '#f5b6cd'); // Varsayılan renk
        root.style.setProperty('--purple', '#e9c7ff');
    }

    // Patlama efektini tetikle
    triggerExplosion();
}

// Patlama efektini tetikleyen fonksiyon
function triggerExplosion() {
    var explosion = document.getElementById('explosion-effect');
    explosion.style.animation = 'none'; // Önceki animasyonu sıfırla
    explosion.offsetHeight; // Tarayıcıya yeniden hesaplat
    explosion.style.animation = 'explosion 0.6s ease-out';
}

// Tema değiştirme düğmesine tıklama olayını dinle
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);