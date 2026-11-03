const IMAGE_DIR = './data/';
const STORAGE_KEY = 'lastRoger';

const imageEl = document.getElementById('roger-image');
const nameEl = document.getElementById('roger-name');
const buttonEl = document.getElementById('reroll');

let rogers = [];

async function init() {
    try {
        const response = await fetch('./assets/rogers.json');
        rogers = await response.json();
    } catch (err) {
        console.error('Failed to load rogers', err);
    }

    if (!rogers.length) {
        nameEl.textContent = 'Aucun drapeau à hisser';
        return;
    }

    show(pick());
    buttonEl.hidden = false;
}

// Random flag, skipping the one shown last so a reload always changes it.
function pick() {
    const last = localStorage.getItem(STORAGE_KEY);
    const pool = rogers.filter(roger => roger.file !== last);
    const candidates = pool.length ? pool : rogers;
    return candidates[Math.floor(Math.random() * candidates.length)];
}

function show(roger) {
    localStorage.setItem(STORAGE_KEY, roger.file);
    imageEl.classList.remove('is-loaded');
    imageEl.alt = roger.name ? 'Jolly Roger — ' + roger.name : 'Jolly Roger One Piece';
    imageEl.src = IMAGE_DIR + roger.file;
    nameEl.textContent = roger.name || '';

    // Already in cache: the load event fired before we could listen for it.
    if (imageEl.complete) {
        reveal();
    }
}

function reveal() {
    imageEl.classList.add('is-loaded');
}

imageEl.addEventListener('load', reveal);

// Never leave an empty frame on a missing or broken file.
imageEl.addEventListener('error', () => {
    reveal();
    nameEl.textContent = 'Ce drapeau a coulé avec le navire';
});

buttonEl.addEventListener('click', () => show(pick()));

init();
