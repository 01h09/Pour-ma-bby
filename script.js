// TEST_MODE : laisse sur true pour tester toutes les cases !
// Mets sur false avant d'envoyer le site à Maxence.
const TEST_MODE = true;

// Les petits stickers / émojis de chats goofy
const catEmojis = ["🐱", "😸", "😽", "🐾", "🎀", "🐟", "💖", "✨"];

// Tes surprises du 1er déc au 10 janv
const surprises = {
    1: { title: "1er Décembre 🎁", text: "Premier jour de notre calendrier ! J'ai trop hâte de te voir.", image: "" },
    2: { title: "2 Décembre ❄️", text: "Pense bien à mettre ton écharpe aujourd'hui frr !", image: "" },
    3: { title: "3 Décembre ☕", text: "Bon pour un chocolat chaud géant ensemble.", image: "" },
    4: { title: "4 Décembre 📸", text: "Un souvenir que j'adore...", image: "" },
    24: { title: "24 Décembre 🎄", text: "Joyeux Réveillon mon amour !", image: "" },
    25: { title: "25 Décembre 🎅", text: "Joyeux Noël ! 🎁❤️", image: "" },
    31: { title: "31 Décembre 🥂", text: "Dernière soirée de l'année, bientôt la suite ensemble !", image: "" },
    32: { title: "1er Janvier 🎆", text: "Bonne année ! Plus que 9 jours !", image: "" },
    41: { title: "10 Janvier ❤️", text: "LE GRAND JOUR ! J'arrive / on se retrouve enfin !", image: "" }
};

// GESTION DU CLIC SUR LA NOTE SCRAPBOOK
const openLetterBtn = document.getElementById('openLetterBtn');
const envelopeScreen = document.getElementById('envelopeScreen');
const calendarApp = document.getElementById('calendarApp');

openLetterBtn.addEventListener('click', () => {
    envelopeScreen.classList.add('fade-out');
    calendarApp.classList.remove('hidden');
});

// 2. CRÉATION DES 41 JOURS DANS LE DÉSORDRE
const grid = document.getElementById('grid');
const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');
const closeBtn = document.getElementById('closeBtn');

const today = new Date();
const currentDay = today.getDate();
const currentMonth = today.getMonth() + 1; // 12 = Décembre, 1 = Janvier

// Tableau des jours de 1 à 41
let dayIndexes = Array.from({ length: 41 }, (_, i) => i + 1);

// Fonction pour mélanger les cases aléatoirement
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// On mélange les cases !
const randomizedDays = shuffle(dayIndexes);

randomizedDays.forEach((i) => {
    const box = document.createElement('div');
    box.classList.add('box');

    // Libellé de la date
    let boxLabel = "";
    let isUnlocked = TEST_MODE;

    if (i <= 31) {
        boxLabel = `${i} Déc`;
        if (currentMonth === 12 && currentDay >= i) isUnlocked = true;
        if (currentMonth === 1) isUnlocked = true;
    } else {
        const janDay = i - 31;
        boxLabel = `${janDay} Jan`;
        if (currentMonth === 1 && currentDay >= janDay) isUnlocked = true;
    }

    if (!isUnlocked) {
        box.classList.add('locked');
    }

    // Choisit un petit chat / sticker au hasard
    const randomCat = catEmojis[i % catEmojis.length];

    box.innerHTML = `
        <span class="box-date">${boxLabel}</span>
        <span class="box-cat">${randomCat}</span>
    `;

    box.addEventListener('click', () => {
        if (!isUnlocked) {
            alert(`Patience gros tricheur ! Rendez-vous le ${boxLabel} 🐾`);
            return;
        }

        const data = surprises[i] || {
            title: `${boxLabel} ✨`,
            text: "Surprise en cours de préparation...",
            image: ""
        };

        modalContent.innerHTML = `
            <h2>${data.title}</h2>
            <p>${data.text}</p>
            ${data.image ? `<img src="${data.image}" alt="Souvenir">` : ''}
        `;
        modalOverlay.style.display = 'flex';
    });

    grid.appendChild(box);
});

// Fermeture de la pop-up
closeBtn.addEventListener('click', () => modalOverlay.style.display = 'none');
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.style.display = 'none';
});