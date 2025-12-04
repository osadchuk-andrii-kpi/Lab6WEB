document.addEventListener('DOMContentLoaded', () => {
    const items = [];

    const titleInput = document.getElementById('itemTitle');
    const contentInput = document.getElementById('itemContent');
    const addBtn = document.getElementById('addItemBtn');
    const saveBtn = document.getElementById('saveAccordionBtn');
    const preview = document.getElementById('accordionPreview');
    const saveStatus = document.getElementById('saveStatus');

    function clearForm() {
        titleInput.value = '';
        contentInput.value = '';
        titleInput.focus();
    }

    function renderAccordion() {
        preview.innerHTML = '';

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
            preview.appendChild(itemDiv);
        });
    }

    addBtn.addEventListener('click', () => {
        const title = titleInput.value.trim();
        const content = contentInput.value.trim();

        if (!title && !content) {
            alert('Заповни хоча б заголовок або текст.');
            return;
        }

        items.push({ title, content });
        renderAccordion();
        clearForm();
    });

    saveBtn.addEventListener('click', () => {
        if (items.length === 0) {
            alert('Немає жодного елемента для збереження.');
            return;
        }

        saveStatus.textContent = 'Збереження...';

        fetch('save.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ items })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                saveStatus.textContent = 'Дані збережено (' + new Date(data.updatedAt * 1000).toLocaleString() + ')';
            } else {
                saveStatus.textContent = 'Помилка збереження: ' + (data.message || 'невідома помилка');
            }
        })
        .catch(err => {
            console.error(err);
            saveStatus.textContent = 'Помилка мережі при збереженні';
        });
    });
});
