// Verrouillage activé ! (Remets temporairement sur true si tu veux tester tes cases avant de l'envoyer)
const TEST_MODE = false;

// Tes surprises du 1er déc au 10 janv
const surprises = {
    1: { title: "1er Décembre", text: "Premier jour de notre calendrier mon amour, juste un petit mot pour te dire que je suis tellement fière de toi et d'être ta chérie. Je t'aime d'un amour eternel et même si ton anniversaire est finie,j'espère que tu vis chaque jour une fête avec moi hihi.", image: "images/1dec.jpg.jpeg", video: "",  },
    2: { title: "2 Décembre", text: "Joyeux 2 décembre mon coeur, tu les attendais patiemment ces photos mais ne t'inquiète pas tu vas être servis. Passes une belle journée mon ange.", image: "images/2dec.jpg", video: "" },
    3: { title: "3 Décembre", text: "What more can I say ma bby, à part que je veux passer le reste de mes jours avec toi. En parlant de jours il nous en reste plus que 40 ! On y est presque hihi (Pas tant oupsi). Je t'aime mon amour <3", image: "", video: "", music: "https://open.spotify.com/intl-fr/track/1PHPODXYdkxmU9nkrqLd8y?si=82398e40607f4fe3" },
    4: { title: "4 Décembre", text: "Un souvenir que j'adore...", image: "images/4dec.jpg.jpeg", video: "" },
    24: { title: "24 Décembre", text: "Joyeux Réveillon mon amour !", image: "images/24dec.jpg.jpeg", video: "" },
    25: { title: "25 Décembre", text: "Joyeux Noël !", image: "images/25dec.jpg.jpeg", video: "" },
    31: { title: "31 Décembre", text: "Dernière soirée de l'année, bientôt la suite ensemble !", image: "images/31dec.jpg.jpeg", video: "" },
    32: { title: "1er Janvier", text: "Bonne année ! Plus que 9 jours !", image: "images/32jan.jpg.jpeg", video: "" },
    41: { title: "10 Janvier", text: "LE GRAND JOUR ! On se retrouve enfin !", image: "images/41jan.jpg.jpeg", video: "" }
};

// 1. GESTION DU CLIC SUR LA NOTE D'ACCUEIL + MUSIQUE
const openLetterBtn = document.getElementById('openLetterBtn');
const envelopeScreen = document.getElementById('envelopeScreen');
const calendarApp = document.getElementById('calendarApp');
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

bgMusic.volume = 0.75; // Volume bien audible sans saturer
let wasPlayingBeforeVideo = false;

    openLetterBtn.addEventListener('click', () => {
        envelopeScreen.classList.add('fade-out');
        calendarApp.classList.remove('hidden');
            musicToggle.classList.remove('hidden');

            bgMusic.play().catch(() => {
                musicToggle.textContent = '🔇';
            });
    });

    musicToggle.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicToggle.textContent = '🔊';
        } else {
            bgMusic.pause();
            musicToggle.textContent = '🔇';
        }
    });

// 2. CRÉATION DES 41 JOURS DANS LE DÉSORDRE
const grid = document.getElementById('grid');
const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');
const closeBtn = document.getElementById('closeBtn');

// Date et heure actuelles sur l'appareil qui ouvre le site
const now = new Date();

let dayIndexes = Array.from({ length: 42 }, (_, i) => i + 1);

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
    let unlockDate;

    if (i <= 31) {
        // Mois de décembre 2026 (en JS, 11 = décembre)
        boxLabel = `${i} Déc`;
        unlockDate = new Date(2026, 11, i, 0, 0, 0);
    } else {
        // Mois de janvier 2027 (en JS, 0 = janvier)
        const janDay = i - 31;
        boxLabel = `${janDay} Jan`;
        unlockDate = new Date(2027, 0, janDay, 0, 0, 0);
    }

    // Débloqué uniquement si la date du jour est atteinte (ou si TEST_MODE est à true)
    const isUnlocked = TEST_MODE || (now >= unlockDate);

    if (!isUnlocked) {
        box.classList.add('locked');
    }

    box.innerHTML = `<span class="box-date">${boxLabel}</span>`;

    box.addEventListener('click', () => {
        if (!isUnlocked) return; // Bloque totalement l'ouverture avant la date

        const data = surprises[i] || {
            title: boxLabel,
            text: "Surprise en cours de préparation...",
            image: "",
            video: ""
        };

       let mediaHtml = "";

        if (data.video) {
            if (data.video.includes("youtube.com") || data.video.includes("youtu.be")) {
                mediaHtml += `<iframe width="100%" height="250" src="${data.video}" frameborder="0" allowfullscreen style="margin-top:1rem;"></iframe>`;
            } else {
                mediaHtml += `<video controls src="${data.video}"></video>`;
            }
        }

        if (data.image) {
            mediaHtml += `<img src="${data.image}" alt="Souvenir">`;
        }

        // Gestion de la musique (Spotify OU fichier MP3 local)
        if (data.music) {
            if (data.music.includes("spotify.com")) {
                // Transforme automatiquement un lien Spotify normal en mini-lecteur
                const match = data.music.match(/(track|playlist|album)\/([a-zA-Z0-9]+)/);
                if (match) {
                    const embedUrl = `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator`;
                    mediaHtml += `<iframe style="border-radius:12px; margin-top:1.2rem;" src="${embedUrl}" width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
                }
            } else {
                // Lecteur audio pour un fichier .mp3 ou .m4a
                mediaHtml += `<audio controls src="${data.music}" class="audio-player"></audio>`;
            }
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

// Fermeture du pop-up (et coupe la musique/vidéo automatiquement !)
function closeModal() {
    modalOverlay.style.display = 'none';
    modalContent.innerHTML = '';
}

closeBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});