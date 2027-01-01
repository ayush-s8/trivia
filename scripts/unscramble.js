import {loadData} from "./load.js";

let countries = [], capitals = [], multiple_capitals = [], territories = [];

let categories = {}

const dropdown = document.getElementById("unscramble-dropdown");
const select_button = document.getElementById("unscramble-select");
const submit_button = document.getElementById("submit-button");
const user_guess = document.getElementById("guess");
const feedback = document.getElementById("feedback");
const bank_button = document.getElementById("answer-bank-button");

const page = window.location.pathname.split("/").pop().replace(".html", "");

let lastSubmitTime = 0, score = 0, word = "";

// load csv files
async function data() {
    const data = await loadData();
    if (!data) return;

    ({countries, capitals, multiple_capitals, territories} = data);

    categories = {countries, capitals, territories};
}

//choose unscramble category
function chooseGamemode () {

    if (select_button) {
        
        select_button.addEventListener("click", () => {

        dropdown.value == "countries.html" ? window.location.href = dropdown.value :
        dropdown.value == "capitals.html" ? window.location.href = dropdown.value : 
        dropdown.value == "territories.html" ? window.location.href = dropdown.value :
        dropdown.value == "" ? document.getElementById("error").textContent = "Please select a category." : null;   

    })

    }

}

// choose word to unscramble
function chooseWord (arr) {
    const rng = Math.floor(Math.random() * arr.length);
    return word = arr[rng];
}

// scramble word
function scramble(word) {

    let letters = word.split("");
    for (let i = letters.length; i > 0; i--) {

        let j = Math.floor(Math.random() * i);
        let temp = letters[i-1];
        letters[i-1] = letters[j];
        letters[j] = temp;
    }

    return letters.join("");

}

// remove punctuation from name
function normalize(string) { return string.toUpperCase().replace(/['\u2019,\-() ]/g, "").trim(); }


// show new word
function newWord() {
    word = chooseWord(categories[page]);

    const scrambled = scramble(normalize(word));
    const scrambled_word = document.getElementById("scrambled-word");
   
    if (scrambled_word) scrambled_word.textContent = scrambled;

}

// on submit button clicked
function submit() {
    if (submit_button) {
    
    lastSubmitTime = performance.now();
    submit_button.addEventListener("click", checkAnswer); 
    }
}

//check answer when submitted
function checkAnswer() {

    if (performance.now()-lastSubmitTime < 300) return;

    if (user_guess)
    {
        let guess = user_guess.value.trim().toUpperCase();
        let isCorrect = normalize(word) === normalize(guess);

        if (isCorrect) score++;

        feedback.textContent = `${isCorrect ? `${word} was correct!` : `${normalize(guess)} was incorrect. The correct answer was ${word}.`}`;
        user_guess.value = "";

    }

    document.getElementById("score").textContent = `Score: ${score}`;

    newWord();
}


// if click answer bank button show answer bank
function show_bank() {
    if (bank_button) bank_button.addEventListener("click", () => {

        if (document.getElementById("answer-bank") && bank_button.textContent === "Show Answer Bank") {
            document.getElementById("answer-bank").textContent = categories[page].join("  |  ");
            bank_button.textContent = "Hide Answer Bank";
        }

        else if (document.getElementById("answer-bank") && bank_button.textContent === "Hide Answer Bank") {
            document.getElementById("answer-bank").textContent = "";
            bank_button.textContent = "Show Answer Bank";
        }
        
    });
}




async function main() {
    await data();
    chooseGamemode();
    newWord();
    submit();
    show_bank();
}

main();