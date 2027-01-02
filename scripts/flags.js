import {loadData} from "../scripts/load.js";

let countries = [], country_domain = [], territories = [], territory_domain = [];

const flag_icon = document.getElementById("flag-icon");
const submit_button = document.getElementById("submit-button");
const user_guess = document.getElementById("guess");
const feedback = document.getElementById("feedback");

let lastSubmitTime = 0, index = "", score = 0;

async function data() {

    const data = await loadData();
    if (!data) return;

    ({countries, country_domain, territories, territory_domain} = data);

}

// choose word to unscramble
function choose (arr) {
    const rng = Math.floor(Math.random() * arr.length);
    index = rng;
    return arr[rng];
}

function showFlag () {

    const flag_domain = choose(country_domain);
    if (flag_icon) flag_icon.className = `fi fi-${flag_domain}`;

}

// remove punctuation from name
function normalize(string) { return string.toUpperCase().replace(/['\u2019,\-(). ]/g, "").trim(); }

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
        let isCorrect = normalize(countries[index]) === normalize(guess);

        if (isCorrect) score++;

        feedback.textContent = `${isCorrect ? `${countries[index]} was correct!` : `${guess} was incorrect. The correct answer was ${countries[index]}.`}`;
        user_guess.value = "";

    }

    document.getElementById("score").textContent = `Score: ${score}`;

    newRound();
}

function newRound() {
    showFlag();
}

async function main() {
    await data();
    newRound();
    submit();

}

main();