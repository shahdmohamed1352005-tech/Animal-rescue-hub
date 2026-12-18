
// Escape text before inserting it into HTML
function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[character]);
}

// Display animal cards
function renderAnimalCards(animals) {
    const grid = document.getElementById('animal-grid');
    const count = document.getElementById('results-count');
    const emptyState = document.getElementById('empty-state');

    if (!grid) return;

    if (count) {
        count.textContent = `${animals.length} animal(s) found`;
    }

    if (emptyState) {
        emptyState.hidden = animals.length !== 0;
    }

    grid.innerHTML = animals.map(animal => {
        const badgeClass = `badge-${escapeHTML(animal.status).toLowerCase()}`;

        const image = animal.image
            ? `<img src="images/${encodeURIComponent(animal.image)}"
                   alt="${escapeHTML(animal.name)}">`
            : '';

        return `
            <article class="animal-card">
                <div class="card-media">
                    ${image}
                    <span class="badge ${badgeClass}">
                        ${escapeHTML(animal.status)}
                    </span>
                </div>

                <div class="card-body">
                    <div class="card-header">
                        <h2>${escapeHTML(animal.name)}</h2>
                        <span class="card-meta">
                            ${escapeHTML(animal.species)} · ${escapeHTML(animal.age)}
                        </span>
                    </div>

                    <p class="card-summary">
                        ${escapeHTML(animal.description)}
                    </p>

                    <dl class="card-details">
                        <div>
                            <dt>Breed</dt>
                            <dd>${escapeHTML(animal.breed || 'Mixed')}</dd>
                        </div>

                        <div>
                            <dt>Medical</dt>
                            <dd>${escapeHTML(animal.medicalNeeds || 'None')}</dd>
                        </div>
                    </dl>

                    <a href="animal.html?id=${encodeURIComponent(animal.id)}"
                       class="btn ${animal.status === 'Adopted' ? 'btn-outline' : 'btn-primary'} btn-block">
                        ${animal.status === 'Adopted' ? 'View Profile' : 'View Profile & Apply'}
                    </a>
                </div>
            </article>
        `;
    }).join('');
}
