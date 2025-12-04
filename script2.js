let currentItems = [];
let lastUpdatedAt = null;

function renderAccordion(items) {
    const container = document.getElementById('accordionContainer');
    if (!container) return;

    container.innerHTML = '';

    items.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'accordion-item';

        const headerBtn = document.createElement('button');
        headerBtn.className = 'accordion-header';
        headerBtn.textContent = item.title || ('Елемент ' + (index + 1));

        const bodyDiv = document.createElement('div');
        bodyDiv.className = 'accordion-body';
        bodyDiv.textContent = item.content || '';

        headerBtn.addEventListener('click', () => {
            bodyDiv.classList.toggle('active');
            headerBtn.classList.toggle('open');   // ← додали
        });

        itemDiv.appendChild(headerBtn);
        itemDiv.appendChild(bodyDiv);
        container.appendChild(itemDiv);
    });
}

function updateInfo() {
    const info = document.getElementById('lastUpdateInfo');
    if (!info) return;

    if (!lastUpdatedAt) {
        info.textContent = 'Дані ще не були збережені.';
    } else {
        const date = new Date(lastUpdatedAt * 1000);
        info.textContent = 'Останнє оновлення: ' + date.toLocaleString();
    }
}

function loadAccordion(initial = false) {
    fetch('load.php')
        .then(res => res.json())
        .then(data => {
            if (!data.items) return;

            if (initial || data.updatedAt !== lastUpdatedAt) {
                currentItems = data.items;
                lastUpdatedAt = data.updatedAt;
                renderAccordion(currentItems);
                updateInfo();
            }
        })
        .catch(err => console.error(err));
}

document.addEventListener('DOMContentLoaded', () => {
    loadAccordion(true);

    setInterval(() => {
        loadAccordion(false);
    }, 5000);
});
