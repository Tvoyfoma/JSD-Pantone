// Общие данные цветов Pantone
const pantoneColors = [
    { name: "Future Dusk", code: "19-3748", hex: "#5C6BC0", temp: "cool", desc: "Цвет года 2026. Глубокий индиго, символизирующий цифровую эпоху и устремлённость в будущее." },
    { name: "Mocha Mousse", code: "17-1230", hex: "#A47764", temp: "warm", desc: "Цвет года 2025. Тёплый коричнево-бежевый, напоминающий кофе и шоколад — уют и утончённость." },
    { name: "Peach Fuzz", code: "13-1023", hex: "#FFBE98", temp: "warm", desc: "Цвет года 2024. Мягкий персиковый, символ тепла и человечности." },
    { name: "Viva Magenta", code: "18-1750", hex: "#BB2649", temp: "warm", desc: "Цвет года 2023. Смелый пурпурно-красный, вдохновлённый природой кошенили." },
    { name: "Very Peri", code: "17-3938", hex: "#6667AB", temp: "cool", desc: "Цвет года 2022. Голубовато-фиолетовый, символизирующий новую эпоху." },
    { name: "Ultimate Gray", code: "17-5104", hex: "#939597", temp: "neutral", desc: "Цвет года 2021 (один из двух). Прочный и надёжный серый." },
    { name: "Illuminating", code: "13-0647", hex: "#F5DF4D", temp: "warm", desc: "Цвет года 2021. Солнечный жёлтый, символ оптимизма и счастья." },
    { name: "Classic Blue", code: "19-4052", hex: "#0F4C81", temp: "cool", desc: "Цвет года 2020. Глубокий синий, вечный и элегантный." },
    { name: "Living Coral", code: "16-1546", hex: "#FF6B6B", temp: "warm", desc: "Цвет года 2019. Яркий коралловый, отсылка к живым кораллам." },
    { name: "Ultra Violet", code: "18-3838", hex: "#5F4B8B", temp: "cool", desc: "Цвет года 2018. Провокационный фиолетовый, символ креативности." },
    { name: "Greenery", code: "15-0343", hex: "#88B04B", temp: "cool", desc: "Цвет года 2017. Свежий зелёный, символизирует связь с природой." },
    { name: "Rose Quartz", code: "13-1520", hex: "#F7CAC9", temp: "warm", desc: "Цвет года 2016 (пара). Нежный розовый кварц." },
    { name: "Serenity", code: "15-3817", hex: "#92A8D1", temp: "cool", desc: "Цвет года 2016 (пара). Спокойный голубой, символ безмятежности." },
    { name: "Marsala", code: "18-1438", hex: "#955251", temp: "warm", desc: "Цвет года 2015. Насыщенный красно-коричневый, как вино Марсала." },
    { name: "Radiant Orchid", code: "18-3224", hex: "#AD5E99", temp: "cool", desc: "Цвет года 2014. Яркая орхидея, излучает уверенность." },
    { name: "Emerald", code: "17-0145", hex: "#009473", temp: "cool", desc: "Цвет года 2013. Изысканный изумрудный зелёный." },
    { name: "Tangerine Tango", code: "17-1463", hex: "#DD4132", temp: "warm", desc: "Цвет года 2012. Энергичный оранжево-красный." },
    { name: "Honeysuckle", code: "18-2120", hex: "#D94F70", temp: "warm", desc: "Цвет года 2011. Динамичный розово-малиновый." },
    { name: "Turquoise", code: "15-5519", hex: "#45B5AA", temp: "cool", desc: "Цвет года 2010. Экзотический бирюзовый, освежающий." },
    { name: "Mimosa", code: "14-0848", hex: "#EFC050", temp: "warm", desc: "Цвет года 2009. Жизнеутверждающий жёлтый мимозы." },
    { name: "Blue Iris", code: "18-3943", hex: "#5A5B9F", temp: "cool", desc: "Цвет года 2008. Соединяет спокойный синий и энергичный фиолетовый." },
    { name: "Chili Pepper", code: "19-1557", hex: "#9B1B30", temp: "warm", desc: "Цвет года 2009. Тёмный красный, сильный и смелый." },
];

// ГЕРОЙ — сетка цветов
function initHeroSwatches() {
    const container = document.getElementById('hero-swatches');
    if (!container) return;
    const shuffled = [...pantoneColors].sort(() => Math.random() - 0.5).slice(0, 16);
    shuffled.forEach(color => {
        const div = document.createElement('div');
        div.className = 'hero-swatch';
        div.style.background = color.hex;
        div.title = color.name;
        div.addEventListener('mouseenter', () => {
            div.style.transform = 'scale(1.2) rotate(' + (Math.random() * 10 - 5) + 'deg)';
        });
        div.addEventListener('mouseleave', () => {
            div.style.transform = '';
        });
        div.addEventListener('click', () => {
            document.body.style.transition = 'background 0.5s';
            document.body.style.background = color.hex + '22';
            setTimeout(() => { document.body.style.background = ''; }, 1500);
        });
        container.appendChild(div);
    });
}

// ПОПУЛЯРНЫЕ ЦВЕТА
function initFeatured() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    const featured = pantoneColors.slice(0, 8);
    featured.forEach(color => {
        const card = document.createElement('div');
        card.className = 'color-card';
        card.innerHTML = `
            <div class="swatch" style="background:${color.hex}"></div>
            <div class="card-info">
                <div class="card-name">${color.name}</div>
                <div class="card-code">PANTONE ${color.code}</div>
            </div>
        `;
        card.addEventListener('click', () => {
            alert(`${color.name}\nPANTONE ${color.code}\nHEX: ${color.hex}\n\n${color.desc}`);
        });
        grid.appendChild(card);
    });
}

// ЦВЕТ ГОДА — кнопка копирования
function initCopyHex() {
    const btn = document.getElementById('copy-hex-btn');
    const msg = document.getElementById('copy-msg');
    if (!btn) return;
    btn.addEventListener('click', () => {
        navigator.clipboard.writeText('#FFBE98').then(() => {
            msg.style.display = 'inline';
            btn.textContent = '✓ Скопировано!';
            setTimeout(() => {
                msg.style.display = 'none';
                btn.textContent = 'Скопировать HEX';
            }, 2000);
        }).catch(() => {
            msg.textContent = '#FFBE98';
            msg.style.display = 'inline';
        });
    });
}

// КЛАВИАТУРА — генерация цвета по клавише
function initKeyboard() {
    const keyBox = document.getElementById('key-box');
    const colorBox = document.getElementById('key-color-box');
    const keyName = document.getElementById('key-name');
    if (!keyBox) return;

    document.addEventListener('keydown', (e) => {
        const key = e.key;
        // Генерируем цвет на основе кода клавиши
        const r = (e.keyCode * 37) % 256;
        const g = (e.keyCode * 71) % 256;
        const b = (e.keyCode * 113) % 256;
        const hex = '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');

        keyBox.textContent = key === ' ' ? 'SPACE' : key.toUpperCase();
        colorBox.style.background = hex;
        colorBox.style.boxShadow = `0 4px 25px ${hex}88`;
        keyName.textContent = `Цвет клавиши: ${hex.toUpperCase()}`;

        keyBox.classList.remove('key-press-anim');
        void keyBox.offsetWidth;
        keyBox.classList.add('key-press-anim');

        e.preventDefault();
    });
}

// НАВИГАЦИЯ — бургер меню
function initBurger() {
    const burger = document.getElementById('burger');
    const navLinks = document.querySelector('.nav-links');
    if (!burger || !navLinks) return;
    burger.addEventListener('click', () => {
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '60px';
            navLinks.style.right = '20px';
            navLinks.style.background = '#1a1a1a';
            navLinks.style.padding = '20px';
            navLinks.style.gap = '15px';
            navLinks.style.borderRadius = '5px';
        }
    });
}

// Запуск
document.addEventListener('DOMContentLoaded', () => {
    initHeroSwatches();
    initFeatured();
    initCopyHex();
    initKeyboard();
    initBurger();
});

// Экспортируем данные для других скриптов
window.pantoneColors = pantoneColors;
