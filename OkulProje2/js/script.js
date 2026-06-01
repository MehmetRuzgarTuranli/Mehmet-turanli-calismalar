const arabalar = [
    { id: 1, ad: "BMW M4 Competition", aciklama: "Yüksek performanslı Alman spor coupe", detay: "BMW M4 Competition, 510 beygir gücü ile sportif sürüş sevenler için mükemmel.", resim: "foto/spor-araba-1.jpg", ozellikler: {"Motor": "3.0L Twin-Turbo I6", "Güç": "510 HP", "Fiyat": "₺18,200,000", "Yakıt": "Benzin"} },
    { id: 2, ad: "Mercedes-AMG GT", aciklama: "Alman mühendisliğinin zirvesi", detay: "Mercedes-AMG GT, safkan bir spor otomobil deneyimi sunar.", resim: "foto/lux-araba-2.jpg", ozellikler: {"Motor": "4.0L V8 Biturbo", "Güç": "523 HP", "Fiyat": "₺30,500,000", "Yakıt": "Benzin"} },
    { id: 3, ad: "Audi RS7 Sportback", aciklama: "Sportback zarafeti ve RS performansı", detay: "Audi RS7, geniş iç hacmi ve etkileyici performansı ile dikkat çeker.", resim: "foto/spor-araba-3.jpg", ozellikler: {"Motor": "4.0L V8 TFSI", "Güç": "591 HP", "Fiyat": "₺22,800,000", "Yakıt": "Benzin"} },
    { id: 4, ad: "Porsche 911 Carrera S", aciklama: "Efsanevi spor otomobil", detay: "Porsche 911, 60 yıldır spor otomobil dünyasının referans noktası.", resim: "foto/klasik-araba-4.jpg", ozellikler: {"Motor": "3.0L Twin-Turbo F6", "Güç": "443 HP", "Fiyat": "₺20,200,000", "Yakıt": "Benzin"} },
    { id: 5, ad: "Tesla Model S Plaid", aciklama: "Elektrikli geleceğin süper otomobili", detay: "Tesla Model S Plaid, dünyanın en hızlı üretim otomobillerinden biri.", resim: "foto/elektrik-araba-5.jpg", ozellikler: {"Motor": "Tri-Motor Electric", "Güç": "1020 HP", "Fiyat": "₺11,500,000", "Yakıt": "Elektrik"} },
    { id: 6, ad: "Lamborghini Huracán EVO", aciklama: "İtalyan tutkusu. V10 canavarı", detay: "Lamborghini Huracán, doğadan ilham alan tasarımı ve nefes kesen performansı.", resim: "foto/super-araba-6.jpg", ozellikler: {"Motor": "5.2L V10", "Güç": "630 HP", "Fiyat": "₺50,500,000", "Yakıt": "Benzin"} },
    { id: 7, ad: "Ferrari F8 Tributo", aciklama: "Maranello'nun başyapıtı", detay: "Ferrari F8 Tributo, Ferrari'nin efsanevi V8 motorunun son evrimi.", resim: "foto/italyan-araba-7.jpg", ozellikler: {"Motor": "3.9L V8 Turbo", "Güç": "710 HP", "Fiyat": "₺40,000,000", "Yakıt": "Benzin"} },
    { id: 8, ad: "Toyota Supra GR", aciklama: "Japon efsanesi geri döndü", detay: "Toyota Supra GR, efsanevi spor otomobilin modern yorumlaması.", resim: "foto/japon-araba-8.jpg", ozellikler: {"Motor": "3.0L Turbo I6", "Güç": "382 HP", "Fiyat": "₺8,800,000", "Yakıt": "Benzin"} },
    { id: 9, ad: "Ford Mustang GT", aciklama: "Amerikan kası. V8 canavarı", detay: "Ford Mustang GT, ikonik Amerikan muscle car'ı.", resim: "foto/amerikan-araba-9.jpg", ozellikler: {"Motor": "5.0L V8", "Güç": "450 HP", "Fiyat": "₺6,500,000", "Yakıt": "Benzin"} },
    { id: 10, ad: "Honda Civic Type R", aciklama: "Hot hatch kralı", detay: "Honda Civic Type R, hot hatch segmentinin lideri.", resim: "foto/hatchback-araba-10.jpg", ozellikler: {"Motor": "2.0L Turbo I4", "Güç": "315 HP", "Fiyat": "₺5,200,000", "Yakıt": "Benzin"} },
    { id: 11, ad: "McLaren 720S", aciklama: "İngiliz mühendislik harikası", detay: "McLaren 720S, karbon fiber şasi ve çift turbo V8 motor.", resim: "foto/ingiliz-araba-11.jpg", ozellikler: {"Motor": "4.0L V8 Twin-Turbo", "Güç": "710 HP", "Fiyat": "₺30,800,000", "Yakıt": "Benzin"} },
    { id: 12, ad: "Nissan GT-R Nismo", aciklama: "Godzilla lakaplı efsane", detay: "Nissan GT-R Nismo, Japon teknoloji harikası.", resim: "foto/japon-super-araba-12.jpg", ozellikler: {"Motor": "3.8L V6 Twin-Turbo", "Güç": "600 HP", "Fiyat": "₺11,200,000", "Yakıt": "Benzin"} }
];

function detayGoster(arabaId) {
    const araba = arabalar.find(a => a.id === arabaId);
    if (!araba) return;
    
    document.getElementById('modalResim').src = araba.resim;
    document.getElementById('modalBaslik').textContent = araba.ad;
    document.getElementById('modalAciklama').textContent = araba.detay;
    
    const ozelliklerKutu = document.getElementById('modalOzellikler');
    ozelliklerKutu.innerHTML = '';
    
    for (const [anahtar, deger] of Object.entries(araba.ozellikler)) {
        const item = document.createElement('div');
        item.className = 'ozellik-item';
        item.innerHTML = `<span>${anahtar}</span><strong>${deger}</strong>`;
        ozelliklerKutu.appendChild(item);
    }
    
    document.getElementById('arabaModal').classList.add('active');
}

function modalKapat() {
    document.getElementById('arabaModal').classList.remove('active');
}

function arabalariOlustur() {
    const grid = document.getElementById('arabaGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    arabalar.forEach(araba => {
        const kart = document.createElement('div');
        kart.className = 'araba-kart';
        kart.onclick = () => detayGoster(araba.id);
        kart.innerHTML = `
            <img src="${araba.resim}" alt="${araba.ad}">
            <div class="araba-bilgi">
                <h3>${araba.ad}</h3>
                <p>${araba.aciklama}</p>
                <button>Detay Göster</button>
            </div>
        `;
        grid.appendChild(kart);
    });
}

function karsilastir() {
    const id1 = parseInt(document.getElementById('araba1').value);
    const id2 = parseInt(document.getElementById('araba2').value);
    
    if (!id1 || !id2) {
        alert('İki araba seçin!');
        return;
    }
    
    if (id1 === id2) {
        alert('Aynı arabayı seçemezsiniz!');
        return;
    }
    
    const araba1 = arabalar.find(a => a.id === id1);
    const araba2 = arabalar.find(a => a.id === id2);
    
    const sonucKutu = document.getElementById('karsilastirmaSonuc');
    sonucKutu.innerHTML = `
        <div class="karsilastirma-araba">
            <img src="${araba1.resim}" alt="${araba1.ad}">
            <h3>${araba1.ad}</h3>
            <table>
                <tr><td>Motor</td><td>${araba1.ozellikler.Motor}</td></tr>
                <tr><td>Güç</td><td>${araba1.ozellikler.Güç}</td></tr>
                <tr><td>Fiyat</td><td>${araba1.ozellikler.Fiyat}</td></tr>
                <tr><td>Yakıt</td><td>${araba1.ozellikler.Yakıt}</td></tr>
            </table>
        </div>
        <div class="karsilastirma-araba">
            <img src="${araba2.resim}" alt="${araba2.ad}">
            <h3>${araba2.ad}</h3>
            <table>
                <tr><td>Motor</td><td>${araba2.ozellikler.Motor}</td></tr>
                <tr><td>Güç</td><td>${araba2.ozellikler.Güç}</td></tr>
                <tr><td>Fiyat</td><td>${araba2.ozellikler.Fiyat}</td></tr>
                <tr><td>Yakıt</td><td>${araba2.ozellikler.Yakıt}</td></tr>
            </table>
        </div>
    `;
}

function saatGuncelle() {
    const simdi = new Date();
    const saat = simdi.getHours().toString().padStart(2, '0');
    const dakika = simdi.getMinutes().toString().padStart(2, '0');
    const saniye = simdi.getSeconds().toString().padStart(2, '0');
    const saatElement = document.getElementById('dijitalSaat');
    if (saatElement) {
        saatElement.textContent = `${saat}:${dakika}:${saniye}`;
    }
}

function saatOlustur() {
    const saatDiv = document.createElement('div');
    saatDiv.className = 'dijital-saat';
    saatDiv.id = 'dijitalSaat';
    document.body.appendChild(saatDiv);
    setInterval(saatGuncelle, 1000);
    saatGuncelle();
}

function formGonder() {
    const form = document.getElementById('iletisimForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const buton = form.querySelector('.btn-gonder');
        buton.textContent = 'Gönderiliyor...';
        buton.disabled = true;
        
        setTimeout(() => {
            buton.textContent = '✓ Gönderildi!';
            buton.style.background = '#27ae60';
            
            setTimeout(() => {
                buton.textContent = 'Gönder';
                buton.disabled = false;
                buton.style.background = '';
                form.reset();
            }, 2000);
        }, 1500);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    arabalariOlustur();
    saatOlustur();
    formGonder();
    
    // Hamburger menu functionality
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-active');
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('mobile-active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('mobile-active');
            }
        });
    }
    
    window.onclick = function(event) {
        const modal = document.getElementById('arabaModal');
        if (modal && event.target === modal) {
            modalKapat();
        }
    }
    
    const sayfa = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === sayfa);
    });
});
