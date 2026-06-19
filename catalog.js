// Каталог цветов
(function () {
    const allColors = window.pantoneColors || [];
    let currentFilter = 'all';
    let searchQuery = '';

    function renderCatalog() {
        const grid = document.getElementById('catalog-grid');
        if (!grid) return;
        grid.innerHTML = '';

        const filtered = allColors.filter(c => {
            const matchFilter = currentFilter === 'all' || c.temp === currentFilter;
            const matchSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                c.code.includes(searchQuery);
            return matchFilter && matchSearch;
        });

        if (filtered.length === 0) {
            grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#999;padding:40px;">Ничего не найдено 😕</p>';
            return;
        }

        filtered.forEach((color, i) => {
            const card = document.createElement('div');
            card.className = 'color-card';
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.innerHTML = `
                <div class="swatch" style="background:${color.hex}"></div>
                <div class="card-info">
                    <div class="card-name">${color.name}</div>
                    <div class="card-code">PANTONE ${color.code}</div>
                </div>
            `;

            // Анимация появления с задержкой
            setTimeout(() => {
                card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, i * 40);

            // Hover: показ HEX
            const swatch = card.querySelector('.swatch');
            const hexLabel = document.createElement('div');
            hexLabel.textContent = color.hex.toUpperCase();
            hexLabel.style.cssText = `
                position:absolute; bottom:0; left:0; right:0;
                background:rgba(0,0,0,0.6); color:white;
                text-align:center; padding:5px; font-size:13px;
                opacity:0; transition:opacity 0.3s;
            `;
            swatch.style.position = 'relative';
            swatch.appendChild(hexLabel);

            card.addEventListener('mouseenter', () => { hexLabel.style.opacity = '1'; });
            card.addEventListener('mouseleave', () => { hexLabel.style.opacity = '0'; });

            // Клик — открыть модалку
            card.addEventListener('click', () => openModal(color));

            grid.appendChild(card);
        });
    }

    function openModal(color) {
        const modal = document.getElementById('color-modal');
        document.getElementById('modal-swatch').style.background = color.hex;
        document.getElementById('modal-name').textContent = color.name;
        document.getElementById('modal-code').textContent = 'PANTONE ' + color.code;
        document.getElementById('modal-hex').textContent = 'HEX: ' + color.hex.toUpperCase();
        document.getElementById('modal-desc').textContent = color.desc;
        modal.style.display = 'flex';
    }

    function closeModal() {
        document.getElementById('color-modal').style.display = 'none';
    }

    // Фильтры
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderCatalog();
        });
    });

    // Поиск
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderCatalog();
        });

        // Клавиша Escape — очистить поиск
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                searchInput.value = '';
                searchQuery = '';
                renderCatalog();
            }
        });
    }

    // Закрытие модалки
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('color-modal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('color-modal')) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Копировать HEX в модалке
    document.getElementById('modal-copy').addEventListener('click', function () {
        const hex = document.getElementById('modal-hex').textContent.replace('HEX: ', '');
        navigator.clipboard.writeText(hex).catch(() => {});
        this.textContent = '✓ Скопировано!';
        setTimeout(() => { this.textContent = 'Скопировать HEX'; }, 2000);
    });

    renderCatalog();
})();
