// Função única para abrir o overlay
function abrirOverlay(item) {
    const overlay = document.getElementById('overlay');
    const title = item.querySelector('.item-header').textContent.trim();
    let description = item.dataset.description || "";
    const note = item.dataset.note || "";
    const link = item.dataset.link || "";

    // Formata quebras de linha
    description = description.replace(/\n/g, '<br>');

    document.getElementById('overlay-title').textContent = title;
    document.getElementById('overlay-description').innerHTML = description;
    
    const noteEl = document.getElementById('overlay-note');
    noteEl.textContent = note;

    const linkEl = document.getElementById('overlay-link');
    if (link) {
        linkEl.href = link;
        linkEl.style.display = 'block';
    } else {
        linkEl.style.display = 'none';
    }

    overlay.style.display = 'flex';
}

function fecharOverlay() {
    const overlay = document.getElementById('overlay');
    overlay.style.display = 'none';
}

// Evento para todos os itens (incluindo o regras-btn)
document.querySelectorAll('.item').forEach(item => {
    item.addEventListener('click', () => abrirOverlay(item));
});

// Botão Voltar
document.getElementById('voltar-categories').addEventListener('click', () => {
    window.location.href = 'categories.html';
});

// Fechar Overlay
document.getElementById('close-overlay').addEventListener('click', fecharOverlay);

window.addEventListener('click', (event) => {
    if (event.target === document.getElementById('overlay')) {
        fecharOverlay();
    }
});