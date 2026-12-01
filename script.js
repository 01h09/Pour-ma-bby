// TEST_MODE : laisse sur true pour tester toutes les cases !
// Mets sur false avant de lui envoyer le lien.
const TEST_MODE = true;

// Tes surprises du 1er déc au 10 janv (sans émojis)
const surprises = {
    1: { title: "1er Décembre", text: "Premier jour de notre calendrier ! Juste un petit mot pour te dire que je suis fière de toi et que je suis éperduement amoureuse de toi. Passe une belle premier journée mon homme", image: "", video: "" },
    2: { title: "2 Décembre", text: "Pense bien à mettre ton écharpe aujourd'hui !", image: "", video: "" },
    3: { title: "3 Décembre", text: "Bon pour un chocolat chaud géant ensemble.", image: "", video: "" },
    4: { title: "4 Décembre", text: "Un souvenir que j'adore...", image: "", video: "" },
    24: { title: "24 Décembre", text: "Joyeux Réveillon mon amour !", image: "", video: "" },
    25: { title: "25 Décembre", text: "Joyeux Noël !", image: "", video: "" },
    31: { title: "31 Décembre", text: "Dernière soirée de l'année, bientôt la suite ensemble !", image: "", video: "" },
    32: { title: "1er Janvier", text: "Bonne année ! Plus que 9 jours !", image: "", video: "" },
    41: { title: "10 Janvier", text: "LE GRAND JOUR ! On se retrouve enfin !", image: "", video: "" }
};

// 1. GESTION DU CLIC SUR LA NOTE D'ACCUEIL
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
const currentMonth = today.getMonth() + 1;

let dayIndexes = Array.from({ length: 41 }, (_, i) => i + 1);

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

const randomizedDays = shuffle(dayIndexes);

randomizedDays.forEach((i) => {
    const box = document.createElement('div');
    box.classList.add('box');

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

    // Affichage épuré : uniquement la date
    box.innerHTML = `<span class="box-date">${boxLabel}</span>`;

    box.addEventListener('click', () => {
        if (!isUnlocked) {
            alert(`Patience gros tricheur ! Rendez-vous le ${boxLabel}.`);
            return;
        }

        const data = surprises[i] || {
            title: boxLabel,
            text: "Surprise en cours de préparation...",
            image: "",
            video: ""
        };

        let mediaHtml = "";

        if (data.video) {
            if (data.video.includes("youtube.com") || data.video.includes("youtu.be")) {
                mediaHtml = `<iframe width="100%" height="250" src="${data.video}" frameborder="0" allowfullscreen style="margin-top:1rem;"></iframe>`;
            } else {
                mediaHtml = `<video controls src="${data.video}"></video>`;
            }
        } else if (data.image) {
            mediaHtml = `<img src="${data.image}" alt="Souvenir">`;
        }

        modalContent.innerHTML = `
            <h2>${data.title}</h2>
            <p>${data.text}</p>
            ${mediaHtml}
        `;
        modalOverlay.style.display = 'flex';
    });

    grid.appendChild(box);
});

// Fermeture du pop-up
closeBtn.addEventListener('click', () => modalOverlay.style.display = 'none');
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.style.display = 'none';
});