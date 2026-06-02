// common word given more value
const TARGET_WORDS = ["APPLE", "BEACH", "CHIEF", "DRIVE", "EARTH", "FLAME", "GUIDE", "HOUSE", "IMAGE", "JUICE", "KNOCK", "LIGHT", "MATCH", "NIGHT", "OCEAN", "PAPER", "QUEEN", "ROUND", "STAGE", "TRAIN", "UNDER", "VOICE", "WATER", "YOUTH", "ZEBRA"];

//  valid dictionary word
const VALID_DICTIONARY = [
    ...TARGET_WORDS, // All target words are automatically valid guesses
    "ABOUT", "ABOVE", "ADULT", "AGENT", "ALIVE", "ANGER", "AWARD", "BASIC", "BLOCK", "BLOOD", 
    "BOARD", "BRAIN", "BREAD", "BREAK", "BROWN", "BUYER", "CHAIR", "CHEST", "CHIEF", "CHILD", 
    "CLASS", "CLOCK", "COACH", "COAST", "COURT", "COVER", "CREAM", "CRIME", "CROSS", "CROWD", 
    "CROWN", "CYCLE", "DANCE", "DEPTH", "DIRTY", "DOUBT", "DRAFT", "DRAMA", "DREAM", "DRESS", 
    "DRINK", "ELITE", "EMPTY", "ENEMY", "ENJOY", "ENTER", "ENTRY", "EQUAL", "EVENT", "EVERY", 
    "EXACT", "EXIST", "FAITH", "FALSE", "FAULT", "FIBER", "FIELD", "FIFTH", "FIFTY", "FIGHT", 
    "FINAL", "FIRST", "FLOOR", "FOCUS", "FORCE", "FRAME", "FRANK", "FRESH", "FRONT", "FRUIT", 
    "GLASS", "GLOBE", "GLOVE", "GRACE", "GRAND", "GREAT", "GREEN", "GROSS", "GROUP", "GROWN", 
    "GUARD", "GUEST", "HEAVY", "IDEAL", "INDEX", "INPUT", "IRONY", "LEVIS", "LOCAL", "LOGIC", 
    "LUNCH", "MACRO", "MAJOR", "MAKER", "METAL", "MINER", "MINOR", "MINUS", "MIXER", "MONEY", 
    "MONTH", "MOTOR", "MOUTH", "MUSIC", "NIVEL", "NOBLE", "NORTH", "NOTED", "NOVEL", "NURSE", 
    "OFFER", "ORDER", "OTHER", "OWNER", "PANEL", "PARTY", "PEACE", "PHASE", "PHONE", "PHOTO", 
    "PIECE", "PILOT", "PITCH", "PIXEL", "PLACE", "PLAIN", "PLANE", "PLANT", "PLATE", "POINT", 
    "POUND", "POWER", "PRESS", "PRICE", "PRIDE", "PRIME", "PRINT", "PRIZE", "PROOF", "PROUD", 
    "PROVE", "PROXY", "RADIO", "RAISE", "RANGE", "RATIO", "REPLY", "RIGHT", "RIVER", "ROBOT", 
    "ROUGH", "ROUTE", "ROYAL", "RUGER", "RURAL", "SCALE", "SCENE", "SCOPE", "SCORE", "SENSE", 
    "SHAPE", "SHARE", "SHARP", "SHEET", "SHIFT", "SHIRT", "SHOCK", "SHOOT", "SHORT", "SIGHT", 
    "SIGMA", "SKILL", "SLEEP", "SMILE", "SMOKE", "SOLID", "SOLVE", "SOUND", "SOUTH", "SPACE", 
    "SPARE", "SPEAK", "SPEED", "SPEND", "SPICE", "SPIKE", "SPITE", "SPLIT", "SPOKE", "SPORT", 
    "STAFF", "STAMP", "STAND", "START", "STATE", "STEAM", "STEEL", "STEEP", "STEER", "STICK", 
    "STILL", "STOCK", "STONE", "STOOD", "STOOL", "STORM", "STORY", "STRIP", "STUCK", "STUDY", 
    "STUFF", "STYLE", "SUGAR", "SUITE", "SUPER", "SWEET", "SWEPT", "SWIFT", "SWING", "TABLE", 
    "TAKEN", "TASTE", "TAXIS", "TEETH", "TEXTO", "THANK", "THEFT", "THEIR", "THEME", "THERE", 
    "THICK", "THIEF", "THIGH", "THING", "THINK", "THIRD", "THREW", "THROW", "THUMB", "TIGER", 
    "TIGHT", "TILED", "TIMER", "TITLE", "TODAY", "TOKEN", "TONIC", "TOPIC", "TOTAL", "TOUCH", 
    "TOUGH", "TOWER", "TRACK", "TRADE", "TRAIL", "TREAT", "TREND", "TRIAL", "TRIBE", "TRICK", 
    "TRIED", "TRIES", "TRIPO", "TRUCK", "TRULY", "TRUNK", "TRUST", "TRUTH", "TUBES", "TUMOR", 
    "TUNED", "TUNER", "TURBO", "TURNS", "TUTOR", "TWEET", "TWICE", "TWINS", "TWIST", "TYPED", 
    "TYPES", "UNCLE", "UNDER", "UNION", "UNITE", "UNITS", "UNITY", "UNTIL", "UPPER", "UPSET", 
    "URBAN", "USAGE", "USERS", "USING", "USUAL", "VAGUE", "VALID", "VALUE", "VALVE", "VAPOR", 
    "VAULT", "VECTOR", "VENUE", "VIRAL", "VIRUS", "VISIT", "VISTA", "VITAL", "VIVID", "VOCAL", 
    "VOICE", "VOTED", "VOTER", "VOTES", "WAGES", "WAGON", "WAITO", "WAITS", "WALKED", "WALKS", 
    "WALLS", "WANTS", "WARMTH", "WARNED", "WASHO", "WASTE", "WATCH", "WAVED", "WAVES", "WEARY", 
    "WEAVE", "WEDER", "WEEKS", "WEIGH", "WEIRD", "WELCH", "WELLS", "WENTZ", "WEREW", "WHALE", 
    "WHARF", "WHEAT", "WHEEL", "WHELM", "WHENZ", "WHERE", "WHICH", "WHIFF", "WHILE", "WHIMS", 
    "WHINE", "WHIPS", "WHIRL", "WHISK", "WHITE", "WHOLE", "WHOMP", "WHOOP", "WHORE", "WHORL", 
    "WHOSE", "WICKS", "WIDEN", "WIDER", "WIDOW", "WIDTH", "WIELD", "WIGHT", "WIKIS", "WILCO", 
    "WILDER", "WILES", "WILLS", "WILTS", "WIMPS", "WINCE", "WINCH", "WINDS", "WINDY", "WINES", 
    "WINGS", "WINGY", "WINKS", "WINOS", "WIPED", "WIPER", "WIPES", "WIRED", "WIRES", "WIRING", 
    "WISER", "WISHES", "WISPS", "WISPY", "WITCH", "WITHS", "WITTY", "WIVES", "WIZARD", "WIZEN", 
    "WOAD", "WOBBLE", "WOEBE", "WOEUL", "WOFUL", "WOKEN", "WOLFE", "WOLFS", "WOMAN", "WOMBS", 
    "WOMEN", "WONKY", "WONTED", "WOODS", "WOODY", "WOOED", "WOOER", "WOOFB", "WOOFS", "WOOLB", 
    "WOOLS", "WOOLY", "WOOSHI", "WOOZY", "WORDS", "WORDY", "WORKS", "WORLD", "WORMS", "WORMY", 
    "WORRY", "WORSE", "WORST", "WORTH", "WORTS", "WOULD", "WOUND", "WOVEN", "WOWED", "WRACK", 
    "WRANG", "WRAPS", "WRAPT", "WRATH", "WREAK", "WRECK", "WRENS", "WREST", "WRIED", "WRIER", 
    "WRIES", "WRING", "WRIST", "WRITE", "WRITS", "WRONG", "WROTE", "WROTH", "WRUNG", "WRYLY", 
    "XENIA", "XENON", "XERIC", "XEROX", "XLYEM", "XYLEM", "YACHT", "YAHWE", "YAKKA", "YAMAS", 
    "YARDS", "YARNS", "YATES", "YAWED", "YAWLS", "YAWNS", "YAWNY", "YAWPS", "YEARN", "YEARS", 
    "YEAST", "YECCH", "YELLS", "YELPS", "YEMEN", "YENTL", "YERBA", "YESES", "YETIS", "YIELD", 
    "YIKES", "YILLS", "YINCE", "YIPES", "YIRDS", "YIRKS", "YOACH", "YOCKE", "YODEL", "YODH", 
    "YODHS", "YODLE", "YOGAS", "YOGIC", "YOGIS", "YOKED", "YOKEL", "YOKES", "YOLKS", "YOLKY", 
    "YOMIM", "YOMIP", "YONDI", "YONIC", "YONIS", "YOREE", "YORES", "YOUNG", "YOURS", "YOUSE", 
    "YOUTH", "YOWLS", "YOWZA", "YUCCH", "YUCCA", "YUCKS", "YUCKY", "YUKON", "YULES", "YUMMY", 
    "YURTS", "ZAIRE", "ZAMIA", "ZANER", "ZANES", "ZANIE", "ZANIS", "ZANZA", "ZAPPO", "ZAPPY", 
    "ZARAT", "ZAZEN", "ZEALS", "ZEBRA", "ZEBUS", "ZECHS", "ZEDER", "ZEINS", "ZEIST", "ZELOS", 
    "ZELOT", "ZEMIS", "ZENAS", "ZENDS", "ZENITH", "ZEPHYR", "ZEROS", "ZESTS", "ZESTY", "ZETAS", 
    "ZIBET", "ZILCH", "ZILLA", "ZILLS", "ZIMBI", "ZIMBS", "ZINCO", "ZINCS", "ZINCY", "ZINEB", 
    "ZINES", "ZINGE", "ZINGS", "ZINGY", "ZINKE", "ZINKS", "ZINKY", "ZIPPO", "ZIPPY", "ZIRAM", 
    "ZIRKS", "ZISCO", "ZITIS", "ZIZIT", "ZIZZI", "ZIZZY", "ZOEAL", "ZOEAS", "ZOGGY", "ZOISM", 
    "ZOIST", "ZOMBI", "ZOMBO", "ZONAL", "ZONED", "ZONES", "ZONKS", "ZOOAL", "ZOOEA", "ZOIDS", 
    "ZONER", "ZOOEY", "ZOOKS", "ZOOMS", "ZOOMY", "ZOONS", "ZOOTY", "ZOPPA", "ZOPPO", "ZORIL", 
    "ZORRA", "ZORRO", "ZOUST", "ZOWIE", "ZULUS", "ZUMBA", "ZUPAN", "ZURNA", "ZUTTY", "ZYMES", "ZYMIC"
];

let targetWord = TARGET_WORDS[Math.floor(Math.random() * TARGET_WORDS.length)];
const MAX_ATTEMPTS = 6;
const WORD_LENGTH = 5;

let currentAttempt = 0;
let currentTile = 0;
let gameOver = false;

const board = document.getElementById("board");

function initBoard() {
    for (let i = 0; i < MAX_ATTEMPTS; i++) {
        let row = document.createElement("div");
        row.className = "board-row";
        for (let j = 0; j < WORD_LENGTH; j++) {
            let tile = document.createElement("div");
            tile.className = "tile";
            tile.setAttribute("id", `tile-${i}-${j}`);
            row.appendChild(tile);
        }
        board.appendChild(row);
    }
}

window.addEventListener("keydown", (e) => {
    if (gameOver) return;
    if (e.key === "Enter") submitGuess();
    else if (e.key === "Backspace") deleteLetter();
    else if (/^[a-zA-Z]$/.test(e.key)) insertLetter(e.key.toUpperCase());
});

document.getElementById("keyboard").addEventListener("click", (e) => {
    if (gameOver || !e.target.classList.contains("key")) return;
    const key = e.target.getAttribute("data-key");
    if (key === "ENTER") submitGuess();
    else if (key === "BACKSPACE") deleteLetter();
    else insertLetter(key);
});

function insertLetter(letter) {
    if (currentTile < WORD_LENGTH) {
        const tile = document.getElementById(`tile-${currentAttempt}-${currentTile}`);
        tile.innerText = letter;
        tile.setAttribute("data-state", "tardy");
        currentTile++;
    }
}

function deleteLetter() {
    if (currentTile > 0) {
        currentTile--;
        const tile = document.getElementById(`tile-${currentAttempt}-${currentTile}`);
        tile.innerText = "";
        tile.removeAttribute("data-state");
    }
}

function submitGuess() {
    if (currentTile !== WORD_LENGTH) {
        alert("Not enough letters!");
        return;
    }

    // Read the typed guess from the row
    let guess = "";
    for (let i = 0; i < WORD_LENGTH; i++) {
        const tile = document.getElementById(`tile-${currentAttempt}-${i}`);
        guess += tile.innerText;
    }

    //  Check if word exists in our valid dictionary array
    if (!VALID_DICTIONARY.includes(guess)) {
        alert("Not in word list!");
        shakeRow(); // Optional visual hint
        return;
    }

    let targetLetters = targetWord.split("");
    let guessStatuses = Array(WORD_LENGTH).fill("absent");

    // First pass, Correct slots (Green)
    for (let i = 0; i < WORD_LENGTH; i++) {
        if (guess[i] === targetWord[i]) {
            guessStatuses[i] = "correct";
            targetLetters[i] = null;
        }
    }

    // Second pass, Misplaced slots (Yellow)
    for (let i = 0; i < WORD_LENGTH; i++) {
        if (guessStatuses[i] === "correct") continue;
        let index = targetLetters.indexOf(guess[i]);
        if (index !== -1) {
            guessStatuses[i] = "present";
            targetLetters[index] = null;
        }
    }

    // Update Tiles & Virtual Keyboard
    for (let i = 0; i < WORD_LENGTH; i++) {
        const tile = document.getElementById(`tile-${currentAttempt}-${i}`);
        tile.setAttribute("data-state", guessStatuses[i]);
        updateKeyboard(guess[i], guessStatuses[i]);
    }

    if (guess === targetWord) {
        alert("Splendid! You won!");
        gameOver = true;
        return;
    }

    currentAttempt++;
    currentTile = 0;

    if (currentAttempt >= MAX_ATTEMPTS) {
        alert(`Game Over! The word was: ${targetWord}`);
        gameOver = true;
    }
}

function updateKeyboard(letter, status) {
    const keyElement = document.querySelector(`.key[data-key="${letter}"]`);
    if (!keyElement) return;
    const currentStatus = keyElement.getAttribute("data-state");
    if (currentStatus === "correct") return;
    if (currentStatus === "present" && status === "absent") return;
    keyElement.setAttribute("data-state", status);
}


initBoard();