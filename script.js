// Verrouillage activé ! (Remets temporairement sur true si tu veux tester tes cases avant de l'envoyer)
const TEST_MODE = false;

// Tes surprises du 1er déc au 10 janv
const surprises = {
    1: { title: "1er Décembre", text: "Premier jour de notre calendrier mon amour, juste un petit mot pour te dire que je suis tellement fière de toi et d'être ta chérie. Je t'aime d'un amour eternel et même si ton anniversaire est finie,j'espère que tu vis chaque jour une fête avec moi hihi.", image: "images/1dec.jpg.jpeg", video: "",  },
    2: { title: "2 Décembre", text: "Joyeux 2 décembre mon coeur, tu les attendais patiemment ces photos mais ne t'inquiète pas tu vas être servis. Passes une belle journée mon ange.", image: "images/2dec.jpg", video: "" },
    3: { title: "3 Décembre", text: "What more can I say ma bby, à part que je veux passer le reste de mes jours avec toi. En parlant de jours il nous en reste plus que 40 ! On y est presque hihi (Pas tant oupsi). Je t'aime mon amour <3", image: "", video: "", music: "https://open.spotify.com/intl-fr/track/1PHPODXYdkxmU9nkrqLd8y?si=82398e40607f4fe3" },
    4: { title: "4 Décembre", text: "Coucou chéri, aide moi à choisir entre les deux photos, j'y arrive passsss. Laquelle t'excite le plus, avec laquelle tu as le plus envie de me baiser ? Dis moi tout mon homme.", image: "images/4dec.jpg", image2: "images/4dec.1.jpg", video: "" },
    5: { title: "5 Décembre", text: "Hi my man, je trouve que tu n'as pas assez admiré mes fesses alors qu'elles sont tiennes. Tout comme mon corps, je suis tout à toi mon amour. Prends moi comme tu le désires, soumets moi à tes moindres caprices, fais de moi ta chienne, tu verras comme je suis sage.", image: "images/5dec.jpg", video: "" },
    6: { title: "6 Décembre", text: "Après deux jours à regarder mon corps, il faut bien admirer notre amour. Je sais que c'est l'une de tes préférées alors voilà mon coeur. Seulement quelques heures après notre rencontre je savais déjà que ça allait être toi et moi pour l'éternité. Je me dois de te le rappeler mais je t'aime d'un amour infini, qui croît de jour en jour. Passes une merveilleuse journée mon Maxou.", image: "images/6dec.jpeg", video: "" },
    7: { title: "7 Décembre", text: "Parce que j'ai pour simple objectif de vie de me marier avec toi, je continue d'en réver chaque jours avec cette musique. Je m'imagine ne voir que toi, merveilleusement beau sur l'hotel, les larmes qui coulent sur nos joues mais dans nos coeurs il n'y a que joie et amour. Pour moi notre couple peut se résumer à cet instant. Je t'aime tellement.", image: "", video: "", music: "https://open.spotify.com/intl-fr/track/1X3T2J7S1s6aCIbmjFf2NG?si=5c6cad3702e0410e" },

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
        if (data.image2) {
            mediaHtml += `<img src="${data.image2}" alt="Souvenir 2">`;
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
// COMPTE À REBOURS AUTOMATIQUE JUSQU'AU 10 JANVIER 2027
function updateCountdown() {
    const targetDate = new Date(2027, 0, 10); // 10 janvier 2027 (0 = janvier)
    const todayDate = new Date();
    todayDate.setHours(0, 0, 0, 0); // On remet à minuit pour compter en jours entiers

    const diffTime = targetDate - todayDate;
    const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const countdownText = document.getElementById('countdownText');
    if (countdownText) {
        if (daysLeft > 1) {
            countdownText.textContent = `Plus que ${daysLeft} jours`;
        } else if (daysLeft === 1) {
            countdownText.textContent = "Plus qu'1 jour !";
        } else {
            countdownText.textContent = "C'est le grand jour !";
        }
    }

    // Met aussi à jour la lettre si tu as ajouté le <span>
    document.querySelectorAll('.countdown-number').forEach((el) => {
        el.textContent = daysLeft > 1 ? `${daysLeft} jours` : (daysLeft === 1 ? "1 jour" : "0 jour");
    });
}

updateCountdown();