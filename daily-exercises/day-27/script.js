// Day 27 TODO: create three fictional activity titles in an array.
const retroList = ["Retro 11s", "Retro 8s","Retro 3s","Retro 10s"];
// TODO: select the list and status elements.
const retroList =document.querySelector("retro-list");
const resultStatus = document.querySelector("result-status");
//Select the button in JS
const addActivityCta =document.getElementById("add-activity")
// TODO: define renderTitles(items), clearing before a for...of loop.
function renderTitles (items) {
retroList.replaceChildren();
   // TODO: create each list item, set textContent, append it, and update the count.
    for(const title of retroList) {
        const listItem = document.createElement("li");
        listItem.textContent = title;
        retroList.append(listItem);
    }
    //update count
    resultStatus.textContent = items.length + "shoes shown.";
}

// TODO: render and check a repeated render. No completed answer is supplied.
renderTitles(retroList);
 // TODO: read/observe length and the first item; push a fourth title once.
 retroList.push("Retro 8s");

 //Render list again
 renderTitles(retroList);

 function handleAddActivity() {
    const newActivity = "Shoe Chosen";
    
    retroList.push(newActivity);

    renderTitles(retroList);
 }

 addActivityCta.addEventListener("click", handleAddActivity);