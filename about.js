// Страница "О Pantone"
(function () {
    const allColors = window.pantoneColors || [];

    // ТАЙМЛАЙН цветов года
    function initTimeline() {
        const timeline = document.getElementById('timeline');
        if (!timeline) return;

        const years = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010, 2009];
        const colorsForYears = allColors.slice(0, years.length);

        years.forEach((year, i) => {
            const color = colorsForYears[i] || allColors[i % allColors.length];
            const item = document.createElement('div');
            item.className = 'tl-item';
            item.textContent = year;
            item.style.background = color.hex;

            // Определяем, тёмный или светлый цвет, чтобы поставить цвет текста
            const r = parseInt(color.hex.slice(1, 3), 16);
            const g = parseInt(color.hex.slice(3, 5), 16);
            const b = parseInt(color.hex.slice(5, 7), 16);
            const brightness = (r * 299 + g * 587 + b * 114) / 1000;
            item.style.color = brightness > 130 ? '#1a1a1a' : '#ffffff';

            item.addEventListener('click', () => {
                showTimelinePreview(year, color);

                // Подсветить активный
                document.querySelectorAll('.tl-item').forEach(el => el.style.outline = 'none');
                item.style.outline = '3px solid #1a1a1a';
            });

            timeline.appendChild(item);
        });
    }

    function showTimelinePreview(year, color) {
        const preview = document.getElementById('timeline-preview');
        document.getElementById('tl-swatch').style.background = color.hex;
        document.getElementById('tl-name').textContent = color.name;
        document.getElementById('tl-code').textContent = 'PANTONE ' + color.code;
        document.getElementById('tl-year-label').textContent = 'Цвет года ' + year;
        preview.style.display = 'flex';
        preview.style.animation = 'none';
        void preview.offsetWidth;
        preview.style.animation = 'popIn 0.3s ease';
    }

    // КВИЗ
    let quizScore = 0;
    let quizTotal = 0;
    let currentAnswer = '';
    let answering = true;

    function loadQuizQuestion() {
        answering = true;
        document.getElementById('quiz-result').textContent = '';
        document.getElementById('quiz-next').style.display = 'none';

        // Выбираем случайный правильный цвет
        const correct = allColors[Math.floor(Math.random() * allColors.length)];
        currentAnswer = correct.name;

        // 3 случайных неправильных
        const wrong = allColors
            .filter(c => c.name !== correct.name)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);

        const options = [...wrong, correct].sort(() => Math.random() - 0.5);

        // Показать образец
        const swatch = document.getElementById('quiz-swatch');
        swatch.style.background = correct.hex;

        // Сгенерировать кнопки
        const optionsContainer = document.getElementById('quiz-options');
        optionsContainer.innerHTML = '';
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option';
            btn.textContent = opt.name;
            btn.addEventListener('click', () => {
                if (!answering) return;
                answering = false;
                quizTotal++;
                document.getElementById('quiz-total').textContent = quizTotal;

                if (opt.name === currentAnswer) {
                    btn.classList.add('correct');
                    document.getElementById('quiz-result').textContent = '✓ Правильно! +1 очко';
                    document.getElementById('quiz-result').style.color = '#28a745';
                    quizScore++;
                    document.getElementById('quiz-score').textContent = quizScore;
                } else {
                    btn.classList.add('wrong');
                    // Подсветить правильный
                    optionsContainer.querySelectorAll('.quiz-option').forEach(b => {
                        if (b.textContent === currentAnswer) b.classList.add('correct');
                    });
                    document.getElementById('quiz-result').textContent = '✗ Неверно!';
                    document.getElementById('quiz-result').style.color = '#dc3545';
                }

                document.getElementById('quiz-next').style.display = 'inline-block';
            });
            optionsContainer.appendChild(btn);
        });
    }

    document.getElementById('quiz-next').addEventListener('click', loadQuizQuestion);

    // МЫШИНЫЙ СЛЕД
    function initMouseTrail() {
        const area = document.getElementById('trail-area');
        if (!area) return;

        const pantoneHexes = allColors.map(c => c.hex);
        let colorIndex = 0;

        area.addEventListener('mousemove', (e) => {
            const rect = area.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const dot = document.createElement('div');
            dot.className = 'trail-dot';
            const size = Math.random() * 20 + 10;
            dot.style.cssText = `
                left: ${x}px;
                top: ${y}px;
                width: ${size}px;
                height: ${size}px;
                background: ${pantoneHexes[colorIndex % pantoneHexes.length]};
            `;
            area.appendChild(dot);
            colorIndex++;

            // Удалить после анимации
            setTimeout(() => dot.remove(), 1000);
        });

        // Клик — взрыв из точек
        area.addEventListener('click', (e) => {
            const rect = area.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            for (let i = 0; i < 12; i++) {
                setTimeout(() => {
                    const dot = document.createElement('div');
                    dot.className = 'trail-dot';
                    const size = Math.random() * 25 + 8;
                    const offsetX = (Math.random() - 0.5) * 80;
                    const offsetY = (Math.random() - 0.5) * 80;
                    dot.style.cssText = `
                        left: ${x + offsetX}px;
                        top: ${y + offsetY}px;
                        width: ${size}px;
                        height: ${size}px;
                        background: ${pantoneHexes[Math.floor(Math.random() * pantoneHexes.length)]};
                    `;
                    area.appendChild(dot);
                    setTimeout(() => dot.remove(), 1000);
                }, i * 30);
            }
        });
    }

    // Анимация карточек при скролле (простой Intersection Observer)
    function initScrollAnim() {
        const cards = document.querySelectorAll('.about-card');
        if (!cards.length) return;
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, i * 150);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        cards.forEach(card => observer.observe(card));
    }

    initTimeline();
    loadQuizQuestion();
    initMouseTrail();
    initScrollAnim();
})();
