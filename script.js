// Verrouillage activé ! (Remets temporairement sur true si tu veux tester tes cases avant de l'envoyer)
const TEST_MODE = false;

// Tes surprises du 1er déc au 10 janv
const surprises = {
    1: { title: "1er Décembre", text: "Premier jour de notre calendrier mon amour, juste un petit mot pour te dire que je suis tellement fière de toi et d'être ta chérie. Je t'aime d'un amour eternel et même si ton anniversaire est finie,j'espère que tu vis chaque jour une fête avec moi hihi.", image: "images/1dec.jpg.jpeg", video: "" },
    2: { title: "2 Décembre", text: "Joyeux 2 décembre mon coeur, tu les attendais patiemment ces photos mais ne t'inquiète pas tu vas être servis. Passes une belle journée mon ange.", image: "images/2dec.jpg", video: "" },
    3: { title: "3 Décembre", text: "What more can I say ma bby, à part que je veux passer le reste de mes jours avec toi. En parlant de jours il nous en reste plus que 40 ! On y est presque hihi (Pas tant oupsi). Je t'aime mon amour <3", image: "", video: "", music: "https://open.spotify.com/intl-fr/track/1PHPODXYdkxmU9nkrqLd8y?si=82398e40607f4fe3" },
    4: { title: "4 Décembre", text: "Coucou chéri, aide moi à choisir entre les deux photos, j'y arrive passsss. Laquelle t'excite le plus, avec laquelle tu as le plus envie de me baiser ? Dis moi tout mon homme.", image: "images/4dec.jpg", image2: "images/4dec.1.jpg", video: "" },
    5: { title: "5 Décembre", text: "Hi my man, je trouve que tu n'as pas assez admiré mes fesses alors qu'elles sont tiennes. Tout comme mon corps, je suis tout à toi mon amour. Prends moi comme tu le désires, soumets moi à tes moindres caprices, fais de moi ta chienne, tu verras comme je suis sage.", image: "images/5dec.jpg", video: "" },
    6: { title: "6 Décembre", text: "Après deux jours à regarder mon corps, il faut bien admirer notre amour. Je sais que c'est l'une de tes préférées alors voilà mon coeur. Seulement quelques heures après notre rencontre je savais déjà que ça allait être toi et moi pour l'éternité. Je me dois de te le rappeler mais je t'aime d'un amour infini, qui croît de jour en jour. Passes une merveilleuse journée mon Maxou.", image: "images/6dec.jpeg", video: "" },
    7: { title: "7 Décembre", text: "Parce que j'ai pour simple objectif de vie de me marier avec toi, je continue d'en réver chaque jours avec cette musique. Je m'imagine ne voir que toi, merveilleusement beau sur l'hotel, les larmes qui coulent sur nos joues mais dans nos coeurs il n'y a que joie et amour. Pour moi notre couple peut se résumer à cet instant. Je t'aime tellement.", image: "", video: "", music: "https://open.spotify.com/intl-fr/track/1X3T2J7S1s6aCIbmjFf2NG?si=5c6cad3702e0410e" },
    8: { title: "8 Décembre", type: "crossword" },
    9: { title: "9 Décembre", text: "ça fait longtemps que tu n'as pas vue mon corps, alors voila même si on s'accorde celle-ci est vraiment plus artistique que sexy, qu'en penses-tu ? J'avoue qu'avec les effets de lumière s'est une de mes prefs. J'espère que je te plait. Bonne journée mon homme, ta femme qui t'aime plus que tout.", image: "images/9dec.jpg", video: "" },
    10: {
        title: "10 Décembre",
        type: "videoSequence",
        text1: "Voici une petite vidéo qui prouve à quel point je t'aime.",
        video1: "images/video_1.mp4",
        text2: "Oups je me suis trompée, tiki tiki tiki regarde celle-ci hihi.",
        video2: "images/video_2.mp4"
    },
    11: { title: "11 Décembre", text: "C'est bon je t'autorise à jouer à ton Lego Ninjago, j'espère que tu ne vas pas m'oublier pour autant snif snif SNIF, profite bien ma bby, je t'aimeeeee.", image: "images/11dec.jpg", video: "", music: "https://open.spotify.com/intl-fr/track/1Q6h73UKeNO0AtA1TRS3tL?si=e506216bda374aa9" },
    12: {
        title: "12 Décembre",
        type: "wordsearch",
        victoryTitle: "Bravo mon amour !",
        victoryText: "Mais naaaan t'as tout trouvé t'es trop fort, encore une fois j'espère que t'as pas utilisé que des indices mais va s'y c'est eukay ptdrrr. Pour te récompenser tu peux choisir de soit voir mes seins, soit mes fesses, soit rien du tout bwhahah, alors ?",
        victoryImage: "images/12dec.jpg"
    },
    13: { title: "13 Décembre", text: "Joyeux 11 mois mon amour <3. J'avoue que j'ai eu du mal à décider ce que je voulais te faire pour ce jour. Alors j'ai décidé de faire un date à distance et d'utiliser ton bon pour un repas. Cependant je veux manger avec toi ! Donc choisis toi un repas, je te le commande et on déguste ensemble. Bien sûr c'est toi qui choisit ce que nous faisons à côté. Parler, jouer, regarder quelque chose, tu as le choix ! Jespère que cela te plait, j'ai hâte de fêter nos un an ensemble. Je t'aime d'un amour inconditionnel. Ta femme <333", image: "images/13dec.jpeg", video: "", music: "" },

    24: { title: "24 Décembre", text: "Joyeux Réveillon mon amour !", image: "images/24dec.jpg.jpeg", video: "" },
    25: { title: "25 Décembre", text: "Joyeux Noël !", image: "images/25dec.jpg.jpeg", video: "" },
    31: { title: "31 Décembre", text: "Dernière soirée de l'année, bientôt la suite ensemble !", image: "images/31dec.jpg.jpeg", video: "" },
    32: { title: "1er Janvier", text: "Bonne année ! Plus que 9 jours !", image: "images/32jan.jpg.jpeg", video: "" },
    41: { title: "10 Janvier", text: "LE GRAND JOUR ! On se retrouve enfin !", image: "images/41jan.jpg.jpeg", video: "" }
};

let activeModalCleanup = null;

// =========================================
// DONNÉES & LOGIQUE DES MOTS CROISÉS (CASE 8)
// =========================================
const CROSSWORD_WORDS = [
    { num: 1,  word: "COMMUNICATION",        dir: "down",   row: 0,  col: 2,  clue: "Notre réel point fort" },
    { num: 2,  word: "MARIAGE",              dir: "down",   row: 1,  col: 17, clue: "Mon objectif avec toi" },
    { num: 3,  word: "TRACTOCROCS",          dir: "down",   row: 2,  col: 9,  clue: "Le premier même que tu m'as montré" },
    { num: 4,  word: "EVIDENCE",             dir: "down",   row: 4,  col: 5,  clue: "Tu es mon..." },
    { num: 5,  word: "INCONDITIONNELLEMENT", dir: "across", row: 7,  col: 0,  clue: "Je t'aime..." },
    { num: 6,  word: "LEONBERG",             dir: "down",   row: 7,  col: 13, clue: "Notre futur chien" },
    { num: 7,  word: "GOOFY",                dir: "across", row: 9,  col: 12, clue: "Mot anglais pour nous représenter" },
    { num: 8,  word: "ALIX",                 dir: "across", row: 10, col: 0,  clue: "Notre enfant" },
    { num: 9,  word: "JULIO",                dir: "down",   row: 10, col: 18, clue: "Ton bébé qui devient le nôtre" },
    { num: 10, word: "SEXE",                 dir: "across", row: 11, col: 4,  clue: "Notre point fort (troll)" },
    { num: 11, word: "AIGUESMORTES",         dir: "across", row: 14, col: 11, clue: "Notre ville" }
];

// Dégradé progressif de 11 tons rouges/roses pastels (du plus doux au plus soutenu)
const PASTEL_RED_SHADES = [
    { bg: "#FCE8EC", text: "#4A1219" },
    { bg: "#FAD6DE", text: "#4A1219" },
    { bg: "#F8C3CF", text: "#4A1219" },
    { bg: "#F5B0C0", text: "#4A1219" },
    { bg: "#F29DB1", text: "#3D0D13" },
    { bg: "#EE8AA2", text: "#3D0D13" },
    { bg: "#E97793", text: "#2C090E" },
    { bg: "#E36484", text: "#FFFFFF" },
    { bg: "#DC5275", text: "#FFFFFF" },
    { bg: "#D34167", text: "#FFFFFF" },
    { bg: "#C73259", text: "#FFFFFF" }
];

const CW_STORAGE_KEY = "calendrier_maxence_cw8_v1";

function renderCrossword(container) {
    const ROWS = 15;
    const COLS = 23;

    const cellMap = {};
    CROSSWORD_WORDS.forEach((w) => {
        for (let i = 0; i < w.word.length; i++) {
            const r = w.dir === "down" ? w.row + i : w.row;
            const c = w.dir === "across" ? w.col + i : w.col;
            const key = `${r},${c}`;
            if (!cellMap[key]) {
                cellMap[key] = {
                    row: r,
                    col: c,
                    letter: w.word[i],
                    num: null,
                    words: []
                };
            }
            if (i === 0) {
                cellMap[key].num = w.num;
            }
            cellMap[key].words.push(w);
        }
    });

    let saved = { letters: {}, solvedOrder: [] };
    try {
        const raw = localStorage.getItem(CW_STORAGE_KEY);
        if (raw) saved = JSON.parse(raw);
    } catch (e) {}

    let userLetters = saved.letters || {};
    let solvedOrder = Array.isArray(saved.solvedOrder) ? saved.solvedOrder : [];
    let selectedCell = { row: 7, col: 0 };
    let currentDir = "across";

    function saveState() {
        try {
            localStorage.setItem(CW_STORAGE_KEY, JSON.stringify({
                letters: userLetters,
                solvedOrder: solvedOrder
            }));
        } catch (e) {}
    }

    function normalizeChar(ch) {
        return ch
            .toUpperCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^A-Z]/g, "");
    }

    function getActiveWord() {
        const cell = cellMap[`${selectedCell.row},${selectedCell.col}`];
        if (!cell) return CROSSWORD_WORDS[0];
        const match = cell.words.find((w) => w.dir === currentDir);
        if (match) return match;
        currentDir = cell.words[0].dir;
        return cell.words[0];
    }

    function isCellSolved(key) {
        const cell = cellMap[key];
        if (!cell) return false;
        return cell.words.some((w) => solvedOrder.includes(w.num));
    }

    function getCellShade(key) {
        const cell = cellMap[key];
        if (!cell) return null;
        let maxIndex = -1;
        cell.words.forEach((w) => {
            const idx = solvedOrder.indexOf(w.num);
            if (idx > maxIndex) maxIndex = idx;
        });
        if (maxIndex === -1) return null;
        return PASTEL_RED_SHADES[Math.min(maxIndex, PASTEL_RED_SHADES.length - 1)];
    }

    function checkCompletedWords() {
        let newlySolved = false;
        CROSSWORD_WORDS.forEach((w) => {
            if (solvedOrder.includes(w.num)) return;
            let allMatch = true;
            for (let i = 0; i < w.word.length; i++) {
                const r = w.dir === "down" ? w.row + i : w.row;
                const c = w.dir === "across" ? w.col + i : w.col;
                const val = userLetters[`${r},${c}`] || "";
                if (val !== w.word[i]) {
                    allMatch = false;
                    break;
                }
            }
            if (allMatch) {
                solvedOrder.push(w.num);
                newlySolved = true;
            }
        });
        if (newlySolved) {
            saveState();
        }
    }

    const acrossClues = CROSSWORD_WORDS.filter((w) => w.dir === "across");
    const downClues = CROSSWORD_WORDS.filter((w) => w.dir === "down");

    container.innerHTML = `
        <h2>8 Décembre</h2>
        <div class="cw-wrapper">
            <div class="cw-toolbar">
                <span class="cw-progress" id="cwProgress">0 / 11 mots trouvés</span>
                <button type="button" class="cw-btn cw-btn--hint" id="cwHintBtn">💡 Indice</button>
                <button type="button" class="cw-btn cw-btn--reset" id="cwResetBtn">🔄 Recommencer</button>
            </div>

            <div class="cw-grid-scroll">
                <div class="cw-grid" id="cwGrid"></div>
            </div>

            <div class="cw-clues">
                <div>
                    <h3>Horizontal</h3>
                    <ul class="cw-clue-list" id="cwAcrossList">
                        ${acrossClues.map((w) => `
                            <li class="cw-clue-item" data-num="${w.num}">
                                <span class="cw-clue-num">${w.num}.</span> ${w.clue}
                            </li>
                        `).join("")}
                    </ul>
                </div>
                <div>
                    <h3>Vertical</h3>
                    <ul class="cw-clue-list" id="cwDownList">
                        ${downClues.map((w) => `
                            <li class="cw-clue-item" data-num="${w.num}">
                                <span class="cw-clue-num">${w.num}.</span> ${w.clue}
                            </li>
                        `).join("")}
                    </ul>
                </div>
            </div>

            <div class="cw-victory hidden" id="cwVictory">
                <h3>Bravo mon amoureux !</h3>
                <p>Bravo mon amoureux, tu es vraiment le meilleur. Voici la base principale pour moi de notre couple, j'espère que tu n'as pas trop utilisé d'indice ! Je voulais imiter le principe des jeux LinkedIn qui clairement ont été la première activité de notre couple.</p>
                <p>Je t'aime plus que tout mon cœur, j'espère t'avoir amusé, passe la plus belle des journées.</p>
                <img src="images/8dec.jpeg" alt="Nous">
            </div>
        </div>
    `;

    const gridEl = container.querySelector("#cwGrid");
    const progressEl = container.querySelector("#cwProgress");
    const hintBtn = container.querySelector("#cwHintBtn");
    const resetBtn = container.querySelector("#cwResetBtn");
    const victoryEl = container.querySelector("#cwVictory");
    const inputRefs = {};
    const cellRefs = {};

    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const key = `${r},${c}`;
            const data = cellMap[key];
            if (!data) {
                const empty = document.createElement("div");
                empty.className = "cw-cell-empty";
                gridEl.appendChild(empty);
                continue;
            }

            const cellDiv = document.createElement("div");
            cellDiv.className = "cw-cell";
            if (r === 14 && c === 16) {
                cellDiv.classList.add("has-hyphen");
            }

            if (data.num !== null) {
                const numSpan = document.createElement("span");
                numSpan.className = "cw-cell-num";
                numSpan.textContent = data.num;
                cellDiv.appendChild(numSpan);
            }

            const input = document.createElement("input");
            input.type = "text";
            input.maxLength = 2;
            input.className = "cw-input";
            input.setAttribute("autocomplete", "off");
            input.setAttribute("autocorrect", "off");
            input.setAttribute("autocapitalize", "characters");
            input.setAttribute("spellcheck", "false");
            input.value = userLetters[key] || "";

            input.addEventListener("pointerdown", () => {
                if (selectedCell.row === r && selectedCell.col === c && data.words.length > 1) {
                    currentDir = currentDir === "across" ? "down" : "across";
                } else {
                    selectedCell = { row: r, col: c };
                    if (!data.words.some((w) => w.dir === currentDir)) {
                        currentDir = data.words[0].dir;
                    }
                }
                updateUI();
            });

            input.addEventListener("focus", () => {
                selectedCell = { row: r, col: c };
                if (!data.words.some((w) => w.dir === currentDir)) {
                    currentDir = data.words[0].dir;
                }
                updateUI();
            });

            input.addEventListener("input", () => {
                if (isCellSolved(key)) {
                    input.value = data.letter;
                    moveStep(1);
                    return;
                }
                const rawVal = input.value;
                const lastChar = rawVal.slice(-1);
                const clean = normalizeChar(lastChar);

                if (clean) {
                    userLetters[key] = clean;
                    input.value = clean;
                    checkCompletedWords();
                    saveState();
                    moveStep(1);
                    updateUI();
                } else {
                    userLetters[key] = "";
                    input.value = "";
                    saveState();
                    updateUI();
                }
            });

            input.addEventListener("keydown", (e) => {
                if (e.key === "Backspace") {
                    e.preventDefault();
                    if (!isCellSolved(key) && userLetters[key]) {
                        userLetters[key] = "";
                        input.value = "";
                        saveState();
                        updateUI();
                    } else {
                        moveStep(-1, true);
                    }
                } else if (e.key === "ArrowRight") {
                    e.preventDefault();
                    currentDir = "across";
                    moveAdjacent(0, 1);
                } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    currentDir = "across";
                    moveAdjacent(0, -1);
                } else if (e.key === "ArrowDown") {
                    e.preventDefault();
                    currentDir = "down";
                    moveAdjacent(1, 0);
                } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    currentDir = "down";
                    moveAdjacent(-1, 0);
                }
            });

            cellDiv.appendChild(input);
            gridEl.appendChild(cellDiv);
            cellRefs[key] = cellDiv;
            inputRefs[key] = input;
        }
    }

    function moveAdjacent(dr, dc) {
        const nr = selectedCell.row + dr;
        const nc = selectedCell.col + dc;
        const nextKey = `${nr},${nc}`;
        if (inputRefs[nextKey]) {
            selectedCell = { row: nr, col: nc };
            inputRefs[nextKey].focus();
            updateUI();
        }
    }

    function moveStep(step, clearPrevIfUnlocked = false) {
        const activeWord = getActiveWord();
        const idx = activeWord.dir === "across"
            ? selectedCell.col - activeWord.col
            : selectedCell.row - activeWord.row;

        const nextIdx = idx + step;
        if (nextIdx >= 0 && nextIdx < activeWord.word.length) {
            const nr = activeWord.dir === "down" ? activeWord.row + nextIdx : activeWord.row;
            const nc = activeWord.dir === "across" ? activeWord.col + nextIdx : activeWord.col;
            const nextKey = `${nr},${nc}`;

            if (clearPrevIfUnlocked && !isCellSolved(nextKey)) {
                userLetters[nextKey] = "";
                inputRefs[nextKey].value = "";
                saveState();
            }

            selectedCell = { row: nr, col: nc };
            inputRefs[nextKey].focus();
            updateUI();
        }
    }

    function updateUI() {
        const activeWord = getActiveWord();
        const activeWordCells = new Set();
        for (let i = 0; i < activeWord.word.length; i++) {
            const r = activeWord.dir === "down" ? activeWord.row + i : activeWord.row;
            const c = activeWord.dir === "across" ? activeWord.col + i : activeWord.col;
            activeWordCells.add(`${r},${c}`);
        }

        Object.keys(cellRefs).forEach((key) => {
            const cellDiv = cellRefs[key];
            const input = inputRefs[key];
            const shade = getCellShade(key);

            cellDiv.classList.toggle("is-active", key === `${selectedCell.row},${selectedCell.col}`);
            cellDiv.classList.toggle("is-word-highlight", activeWordCells.has(key) && !shade);

            if (shade) {
                cellDiv.classList.add("is-solved");
                cellDiv.style.backgroundColor = shade.bg;
                cellDiv.style.color = shade.text;
                input.readOnly = true;
            } else {
                cellDiv.classList.remove("is-solved");
                cellDiv.style.backgroundColor = "";
                cellDiv.style.color = "";
                input.readOnly = false;
            }
        });

        container.querySelectorAll(".cw-clue-item").forEach((li) => {
            const num = Number(li.dataset.num);
            li.classList.toggle("is-selected", num === activeWord.num);
            li.classList.toggle("is-done", solvedOrder.includes(num));
        });

        progressEl.textContent = `${solvedOrder.length} / ${CROSSWORD_WORDS.length} mots trouvés`;

        if (solvedOrder.length === CROSSWORD_WORDS.length) {
            const wasHidden = victoryEl.classList.contains("hidden");
            victoryEl.classList.remove("hidden");
            if (wasHidden) {
                setTimeout(() => {
                    victoryEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }, 100);
            }
        } else {
            victoryEl.classList.add("hidden");
        }
    }

    container.querySelectorAll(".cw-clue-item").forEach((li) => {
        li.addEventListener("click", () => {
            const num = Number(li.dataset.num);
            const wordObj = CROSSWORD_WORDS.find((w) => w.num === num);
            if (!wordObj) return;
            currentDir = wordObj.dir;

            let targetR = wordObj.row;
            let targetC = wordObj.col;
            for (let i = 0; i < wordObj.word.length; i++) {
                const r = wordObj.dir === "down" ? wordObj.row + i : wordObj.row;
                const c = wordObj.dir === "across" ? wordObj.col + i : wordObj.col;
                const k = `${r},${c}`;
                if (userLetters[k] !== wordObj.word[i]) {
                    targetR = r;
                    targetC = c;
                    break;
                }
            }
            selectedCell = { row: targetR, col: targetC };
            inputRefs[`${targetR},${targetC}`].focus();
            updateUI();
        });
    });

    hintBtn.addEventListener("click", () => {
        if (solvedOrder.length === CROSSWORD_WORDS.length) return;

        const curKey = `${selectedCell.row},${selectedCell.col}`;
        const curCell = cellMap[curKey];
        if (curCell && userLetters[curKey] !== curCell.letter) {
            userLetters[curKey] = curCell.letter;
            inputRefs[curKey].value = curCell.letter;
            checkCompletedWords();
            saveState();
            updateUI();
            return;
        }

        const activeWord = getActiveWord();
        const searchOrder = [activeWord, ...CROSSWORD_WORDS.filter((w) => w.num !== activeWord.num)];

        for (const w of searchOrder) {
            for (let i = 0; i < w.word.length; i++) {
                const r = w.dir === "down" ? w.row + i : w.row;
                const c = w.dir === "across" ? w.col + i : w.col;
                const k = `${r},${c}`;
                if (userLetters[k] !== w.word[i]) {
                    userLetters[k] = w.word[i];
                    inputRefs[k].value = w.word[i];
                    selectedCell = { row: r, col: c };
                    currentDir = w.dir;
                    checkCompletedWords();
                    saveState();
                    inputRefs[k].focus();
                    updateUI();
                    return;
                }
            }
        }
    });

    resetBtn.addEventListener("click", () => {
        if (!confirm("Tu veux vraiment remettre la grille à zéro ?")) return;
        userLetters = {};
        solvedOrder = [];
        Object.keys(inputRefs).forEach((k) => {
            inputRefs[k].value = "";
        });
        try {
            localStorage.removeItem(CW_STORAGE_KEY);
        } catch (e) {}
        selectedCell = { row: 7, col: 0 };
        currentDir = "across";
        inputRefs["7,0"].focus();
        updateUI();
    });

    checkCompletedWords();
    updateUI();
}

// =========================================
// DONNÉES & LOGIQUE DES MOTS MÊLÉS (CASE 12)
// =========================================
const WORDSEARCH_WORDS = [
    { id: "GATITO",       label: "Gatito",       row: 4,  col: 5,  dr: 0, dc: 1 },
    { id: "POLYNESIE",    label: "Polynésie",    row: 4,  col: 12, dr: 1, dc: 0 },
    { id: "OSCILLOSCOPE", label: "Oscilloscope", row: 0,  col: 1,  dr: 0, dc: 1 },
    { id: "DODO",         label: "Dodo",         row: 1,  col: 10, dr: 0, dc: 1 },
    { id: "NINJA",        label: "Ninja",        row: 5,  col: 6,  dr: 1, dc: 1 },
    { id: "BITE",         label: "Bite",         row: 3,  col: 5,  dr: 0, dc: 1 },
    { id: "SOUMISE",      label: "Soumise",      row: 1,  col: 2,  dr: 0, dc: 1 },
    { id: "TENDRESSE",    label: "Tendresse",    row: 11, col: 2,  dr: 0, dc: 1 },
    { id: "MAXOUPIXOU",   label: "Maxoupixou",   row: 2,  col: 13, dr: 1, dc: 0 },
    { id: "INFINI",       label: "Infini",       row: 5,  col: 2,  dr: 1, dc: 0 },
    { id: "CACA",         label: "Caca",         row: 12, col: 8,  dr: 0, dc: 1 },
    { id: "MONTPELLIER",  label: "Montpellier",  row: 13, col: 2,  dr: 0, dc: 1 },
    { id: "FESSES",       label: "Fesses",       row: 12, col: 1,  dr: 0, dc: 1 },
    { id: "SEXE",         label: "Sexe",         row: 9,  col: 3,  dr: 0, dc: 1 },
    { id: "MERVEILLEUX",  label: "Merveilleux",  row: 1,  col: 0,  dr: 1, dc: 0 },
    { id: "LINKEDIN",     label: "LinkedIn",     row: 3,  col: 2,  dr: 1, dc: 1 },
    { id: "CHIENNE",      label: "Chienne",      row: 3,  col: 1,  dr: 1, dc: 0 },
    { id: "AMOUR",        label: "Amour",        row: 10, col: 3,  dr: 0, dc: 1 },
    { id: "BISEXUEL",     label: "Bisexuel",     row: 3,  col: 11, dr: 1, dc: 0 },
    { id: "FIANCAILLE",   label: "Fiançaille",   row: 2,  col: 2,  dr: 0, dc: 1 }
];

// Lettres de remplissage fixes (14x14) sur lesquelles les 20 mots viennent se placer
const WS_FILLER_ROWS = [
    "POSCILLOSCOPER",
    "MRSOUMISEPDODO",
    "EUFIANCAILLETM",
    "RCLMNBITEPUBRA",
    "VHTIRGATITOIPX",
    "EIIMNPNLRTASOO",
    "IENRDKAILOMELU",
    "LNFPMOEUNCRXYP",
    "LNIRATPDMJQUNI",
    "EENSEXEOIRAEEX",
    "URIAMOURTNVLSO",
    "XPTENDRESSERIU",
    "AFESSESLCACAER",
    "LBMONTPELLIERT"
];

// Dégradé progressif de 20 tons rouges/roses pastels (du plus doux au plus soutenu)
const WS_PASTEL_RED_SHADES = [
    { bg: "#FEF0F3", text: "#4A1219" },
    { bg: "#FDE7EC", text: "#4A1219" },
    { bg: "#FCDEE5", text: "#4A1219" },
    { bg: "#FBD4DD", text: "#4A1219" },
    { bg: "#FACAD5", text: "#4A1219" },
    { bg: "#F8BFCD", text: "#4A1219" },
    { bg: "#F6B4C4", text: "#4A1219" },
    { bg: "#F4A9BB", text: "#3D0D13" },
    { bg: "#F19DB1", text: "#3D0D13" },
    { bg: "#EE91A8", text: "#3D0D13" },
    { bg: "#EB859E", text: "#2C090E" },
    { bg: "#E77994", text: "#2C090E" },
    { bg: "#E36D8A", text: "#FFFFFF" },
    { bg: "#DE6180", text: "#FFFFFF" },
    { bg: "#D95576", text: "#FFFFFF" },
    { bg: "#D3496C", text: "#FFFFFF" },
    { bg: "#CC3E62", text: "#FFFFFF" },
    { bg: "#C43358", text: "#FFFFFF" },
    { bg: "#BB294E", text: "#FFFFFF" },
    { bg: "#B02045", text: "#FFFFFF" }
];

const WS_STORAGE_KEY = "calendrier_maxence_ws12_v2";

function renderWordSearch(container, data) {
    const SIZE = 14;

    // Construction de la matrice 14x14
    const board = WS_FILLER_ROWS.map((rowStr) => rowStr.split(""));
    const wordCellsMap = {};

    WORDSEARCH_WORDS.forEach((w) => {
        const coords = [];
        for (let i = 0; i < w.id.length; i++) {
            const r = w.row + i * w.dr;
            const c = w.col + i * w.dc;
            board[r][c] = w.id[i];
            coords.push(`${r},${c}`);
        }
        wordCellsMap[w.id] = coords;
    });

    // Chargement de la progression sauvegardée
    let solvedOrder = [];
    try {
        const raw = localStorage.getItem(WS_STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed.solvedOrder)) solvedOrder = parsed.solvedOrder;
        }
    } catch (e) {}

    let hintedWordIds = new Set();
    let isDragging = false;
    let startCell = null;
    let anchorCell = null;
    let currentSelection = [];

    function saveState() {
        try {
            localStorage.setItem(WS_STORAGE_KEY, JSON.stringify({ solvedOrder }));
        } catch (e) {}
    }

    const victoryImgHtml = data.victoryImage
        ? `<img src="${data.victoryImage}" alt="Nous">`
        : "";

    container.innerHTML = `
        <h2>${data.title}</h2>
        <div class="ws-wrapper">
            <div class="cw-toolbar">
                <span class="cw-progress" id="wsProgress">0 / ${WORDSEARCH_WORDS.length} mots trouvés</span>
                <button type="button" class="cw-btn cw-btn--hint" id="wsHintBtn">💡 Indice</button>
                <button type="button" class="cw-btn cw-btn--reset" id="wsResetBtn">🔄 Recommencer</button>
            </div>

            <div class="ws-grid-wrap">
                <div class="ws-grid" id="wsGrid"></div>
            </div>

            <div class="ws-word-list" id="wsWordList">
                ${WORDSEARCH_WORDS.map((w) => `
                    <span class="ws-word-tag" data-id="${w.id}">${w.label}</span>
                `).join("")}
            </div>

            <div class="cw-victory hidden" id="wsVictory">
                <h3>${data.victoryTitle || "Bravo mon amour !"}</h3>
                <p>${data.victoryText || ""}</p>
                ${victoryImgHtml}
            </div>
        </div>
    `;

    const gridEl = container.querySelector("#wsGrid");
    const progressEl = container.querySelector("#wsProgress");
    const hintBtn = container.querySelector("#wsHintBtn");
    const resetBtn = container.querySelector("#wsResetBtn");
    const victoryEl = container.querySelector("#wsVictory");
    const cellRefs = {};

    // Création des 196 cases
    for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
            const cell = document.createElement("div");
            cell.className = "ws-cell";
            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.textContent = board[r][c];
            gridEl.appendChild(cell);
            cellRefs[`${r},${c}`] = cell;
        }
    }

    // Calcule la ligne droite (horizontale, verticale ou diagonale 45°) entre deux cases
    function getLineCells(a, b, snapToOctant = true) {
        const dr = b.row - a.row;
        const dc = b.col - a.col;
        if (dr === 0 && dc === 0) return [`${a.row},${a.col}`];

        let stepR = 0;
        let stepC = 0;
        let steps = 0;

        if (snapToOctant) {
            const octant = Math.round(Math.atan2(dr, dc) / (Math.PI / 4));
            const dirs = {
                0: [0, 1],
                1: [1, 1],
                2: [1, 0],
                3: [1, -1],
                4: [0, -1],
                "-4": [0, -1],
                "-3": [-1, -1],
                "-2": [-1, 0],
                "-1": [-1, 1]
            };
            [stepR, stepC] = dirs[octant] || [0, 0];
            steps = Math.max(Math.abs(dr), Math.abs(dc));
        } else {
            if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
            stepR = Math.sign(dr);
            stepC = Math.sign(dc);
            steps = Math.max(Math.abs(dr), Math.abs(dc));
        }

        const cells = [];
        for (let k = 0; k <= steps; k++) {
            const r = a.row + k * stepR;
            const c = a.col + k * stepC;
            if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) break;
            cells.push(`${r},${c}`);
        }
        return cells;
    }

    function checkSelection(cells) {
        if (!cells || cells.length < 2) return false;
        const forwardStr = cells.map((k) => {
            const [r, c] = k.split(",").map(Number);
            return board[r][c];
        }).join("");
        const reverseStr = forwardStr.split("").reverse().join("");

        const foundWord = WORDSEARCH_WORDS.find(
            (w) => !solvedOrder.includes(w.id) && (w.id === forwardStr || w.id === reverseStr)
        );

        if (foundWord) {
            solvedOrder.push(foundWord.id);
            hintedWordIds.delete(foundWord.id);
            saveState();
            return true;
        }
        return false;
    }

    function updateUI() {
        const cellShadeMap = {};
        solvedOrder.forEach((wordId, idx) => {
            const shade = WS_PASTEL_RED_SHADES[Math.min(idx, WS_PASTEL_RED_SHADES.length - 1)];
            (wordCellsMap[wordId] || []).forEach((key) => {
                cellShadeMap[key] = shade;
            });
        });

        const hintedStartKeys = new Set();
        hintedWordIds.forEach((wordId) => {
            if (!solvedOrder.includes(wordId)) {
                const firstKey = wordCellsMap[wordId]?.[0];
                if (firstKey) hintedStartKeys.add(firstKey);
            }
        });

        const selectingSet = new Set(currentSelection);
        const anchorKey = anchorCell ? `${anchorCell.row},${anchorCell.col}` : null;

        Object.keys(cellRefs).forEach((key) => {
            const el = cellRefs[key];
            const shade = cellShadeMap[key];

            el.classList.toggle("is-selecting", selectingSet.has(key));
            el.classList.toggle("is-anchor", key === anchorKey && !isDragging);
            el.classList.toggle("is-hinted", hintedStartKeys.has(key) && !shade);

            if (shade) {
                el.classList.add("is-solved");
                el.style.backgroundColor = shade.bg;
                el.style.color = shade.text;
            } else {
                el.classList.remove("is-solved");
                el.style.backgroundColor = "";
                el.style.color = "";
            }
        });

        container.querySelectorAll(".ws-word-tag").forEach((tag) => {
            const id = tag.dataset.id;
            const idx = solvedOrder.indexOf(id);
            if (idx !== -1) {
                const shade = WS_PASTEL_RED_SHADES[Math.min(idx, WS_PASTEL_RED_SHADES.length - 1)];
                tag.classList.add("is-found");
                tag.style.backgroundColor = shade.bg;
                tag.style.color = shade.text;
            } else {
                tag.classList.remove("is-found");
                tag.style.backgroundColor = "";
                tag.style.color = "";
            }
        });

        progressEl.textContent = `${solvedOrder.length} / ${WORDSEARCH_WORDS.length} mots trouvés`;

        if (solvedOrder.length === WORDSEARCH_WORDS.length) {
            const wasHidden = victoryEl.classList.contains("hidden");
            victoryEl.classList.remove("hidden");
            if (wasHidden) {
                setTimeout(() => {
                    victoryEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }, 100);
            }
        } else {
            victoryEl.classList.add("hidden");
        }
    }

    function getCellFromPoint(x, y) {
        const el = document.elementFromPoint(x, y);
        if (!el || !el.classList.contains("ws-cell")) return null;
        return { row: Number(el.dataset.row), col: Number(el.dataset.col) };
    }

    gridEl.addEventListener("pointerdown", (e) => {
        const cell = e.target.closest(".ws-cell");
        if (!cell) return;
        e.preventDefault();

        const pos = { row: Number(cell.dataset.row), col: Number(cell.dataset.col) };
        isDragging = true;
        startCell = pos;
        currentSelection = [`${pos.row},${pos.col}`];
        updateUI();
    });

    const handlePointerMove = (e) => {
        if (!isDragging || !startCell) return;
        const hoverPos = getCellFromPoint(e.clientX, e.clientY);
        if (!hoverPos) return;
        currentSelection = getLineCells(startCell, hoverPos, true);
        updateUI();
    };

    const handlePointerUp = () => {
        if (!isDragging) return;
        isDragging = false;

        if (currentSelection.length > 1) {
            checkSelection(currentSelection);
            anchorCell = null;
        } else if (startCell) {
            // Mode clic-clic : clic sur la 1re lettre puis sur la dernière lettre
            if (!anchorCell) {
                anchorCell = startCell;
            } else if (anchorCell.row === startCell.row && anchorCell.col === startCell.col) {
                anchorCell = null;
            } else {
                const line = getLineCells(anchorCell, startCell, false);
                if (line && checkSelection(line)) {
                    anchorCell = null;
                } else {
                    anchorCell = startCell;
                }
            }
        }

        startCell = null;
        currentSelection = [];
        updateUI();
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    activeModalCleanup = () => {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerUp);
        window.removeEventListener("pointercancel", handlePointerUp);
    };

    // Bouton Indice : met en évidence la première lettre d'un mot non trouvé
    hintBtn.addEventListener("click", () => {
        const remaining = WORDSEARCH_WORDS.filter((w) => !solvedOrder.includes(w.id));
        if (remaining.length === 0) return;

        const unhinted = remaining.filter((w) => !hintedWordIds.has(w.id));
        if (unhinted.length > 0) {
            const pick = unhinted[Math.floor(Math.random() * unhinted.length)];
            hintedWordIds.add(pick.id);
        } else {
            const pick = remaining[0];
            solvedOrder.push(pick.id);
            hintedWordIds.delete(pick.id);
            saveState();
        }
        updateUI();
    });

    // Bouton Recommencer
    resetBtn.addEventListener("click", () => {
        if (!confirm("Tu veux vraiment recommencer le mots mêlés depuis le début ?")) return;
        solvedOrder = [];
        hintedWordIds.clear();
        anchorCell = null;
        currentSelection = [];
        try {
            localStorage.removeItem(WS_STORAGE_KEY);
        } catch (e) {}
        updateUI();
    });

    updateUI();
}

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
    wasPlayingBeforeVideo = false;
    if (bgMusic.paused) {
        bgMusic.play();
        musicToggle.textContent = '🔊';
    } else {
        bgMusic.pause();
        musicToggle.textContent = '🔇';
    }
});

// Coupe automatiquement la musique de fond dès qu'une vidéo démarre
function attachVideoAudioControl(container) {
    const videos = container.querySelectorAll('video');
    videos.forEach((vid) => {
        vid.addEventListener('play', () => {
            if (!bgMusic.paused) {
                wasPlayingBeforeVideo = true;
                bgMusic.pause();
                musicToggle.textContent = '🔇';
            }
            videos.forEach((otherVid) => {
                if (otherVid !== vid && !otherVid.paused) {
                    otherVid.pause();
                }
            });
        });
    });
}

// 2. CRÉATION DES 42 JOURS DANS LE DÉSORDRE
const grid = document.getElementById('grid');
const modalOverlay = document.getElementById('modalOverlay');
const modalCard = document.querySelector('.modal-card');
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

        if (activeModalCleanup) {
            activeModalCleanup();
            activeModalCleanup = null;
        }

        const data = surprises[i] || {
            title: boxLabel,
            text: "Surprise en cours de préparation...",
            image: "",
            video: ""
        };

        // Case mots croisés (8 Décembre)
        if (data.type === "crossword") {
            modalCard.classList.add('modal-card--wide');
            renderCrossword(modalContent);
            modalOverlay.style.display = 'flex';
            return;
        }

        // Case mots mêlés (12 Décembre)
        if (data.type === "wordsearch") {
            modalCard.classList.add('modal-card--wide');
            renderWordSearch(modalContent, data);
            modalOverlay.style.display = 'flex';
            return;
        }

        // Case séquence de deux vidéos (10 Décembre)
        if (data.type === "videoSequence") {
            modalCard.classList.remove('modal-card--wide');
            modalContent.innerHTML = `
                <h2>${data.title}</h2>
                <div class="video-step-1">
                    <p>${data.text1}</p>
                    <video id="seqVideo1" controls playsinline preload="metadata" src="${data.video1}"></video>
                </div>
                <div id="videoStep2" class="video-step-2 hidden">
                    <p>${data.text2}</p>
                    <video id="seqVideo2" controls playsinline preload="metadata" src="${data.video2}"></video>
                </div>
            `;

            const seqVideo1 = modalContent.querySelector('#seqVideo1');
            const videoStep2 = modalContent.querySelector('#videoStep2');

            seqVideo1.addEventListener('ended', () => {
                if (videoStep2.classList.contains('hidden')) {
                    videoStep2.classList.remove('hidden');
                    setTimeout(() => {
                        videoStep2.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }, 100);
                }
            });

            attachVideoAudioControl(modalContent);
            modalOverlay.style.display = 'flex';
            return;
        }

        modalCard.classList.remove('modal-card--wide');

        let mediaHtml = "";

        if (data.video) {
            if (data.video.includes("youtube.com") || data.video.includes("youtu.be")) {
                mediaHtml += `<iframe width="100%" height="250" src="${data.video}" frameborder="0" allowfullscreen style="margin-top:1rem;"></iframe>`;
            } else {
                mediaHtml += `<video controls playsinline preload="metadata" src="${data.video}"></video>`;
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
                const match = data.music.match(/(track|playlist|album)\/([a-zA-Z0-9]+)/);
                if (match) {
                    const embedUrl = `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator`;
                    mediaHtml += `<iframe style="border-radius:12px; margin-top:1.2rem;" src="${embedUrl}" width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
                }
            } else {
                mediaHtml += `<audio controls src="${data.music}" class="audio-player"></audio>`;
            }
        }

        modalContent.innerHTML = `
            <h2>${data.title}</h2>
            <p>${data.text}</p>
            ${mediaHtml}
        `;
        attachVideoAudioControl(modalContent);
        modalOverlay.style.display = 'flex';
    });

    grid.appendChild(box);
});

// Fermeture du pop-up (coupe les vidéos et relance la musique de fond si elle jouait avant)
function closeModal() {
    if (activeModalCleanup) {
        activeModalCleanup();
        activeModalCleanup = null;
    }
    modalContent.querySelectorAll('video').forEach((v) => v.pause());
    modalOverlay.style.display = 'none';
    modalCard.classList.remove('modal-card--wide');
    modalContent.innerHTML = '';

    if (wasPlayingBeforeVideo) {
        wasPlayingBeforeVideo = false;
        bgMusic.play().then(() => {
            musicToggle.textContent = '🔊';
        }).catch(() => {
            musicToggle.textContent = '🔇';
        });
    }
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

    document.querySelectorAll('.countdown-number').forEach((el) => {
        el.textContent = daysLeft > 1 ? `${daysLeft} jours` : (daysLeft === 1 ? "1 jour" : "0 jour");
    });
}

updateCountdown();