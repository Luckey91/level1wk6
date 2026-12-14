const characters = [
    { title: "Superman", power: "Flight", released: "1978" },
    { title: "Batman", power: "Martial Arts", released: "1966" },
    { title: "Static Shock", power: "Voltage", released: "2000" }
];

function findTitleMatches(searchTitle) {
    const results = [];
    const normalizedSearch = searchTitle.trim().toLowerCase();

    for (const character of characters) {
        const normalizedTitle = character.title.trim().toLowerCase();
        if (normalizedSearch === "" || normalizedTitle.includes(normalizedSearch) 
        ){
            results.push(character);
        }
    }

    return results;
}

function renderCharacters(results) {
    const list = document.getElementById("character-favs");
    list.replaceChildren();

    for (const character of results) {
        const li = document.createElement("li");
        li.textContent = `${character.title}, ${character.power}, ${character.released}`;
        list.appendChild(li);
    }
}

const form = document.getElementById("fav-form");
const searchInput = document.getElementById("fav-search");
const status = document.getElementById("results-status");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const results = findTitleMatches(searchInput.value);
    renderCharacters(results);

    if (results.length === 0) {
        status.textContent = "No characters found.";
    } else {
        status.textContent = `${results.length} character${results.length === 1 ? "" : "s"} found.`;
    }

    searchInput.focus();
});

// Initial render and polite status.
const initialResults = findTitleMatches("");
renderCharacters(initialResults);
status.textContent = `${initialResults.length} characters found.`;
