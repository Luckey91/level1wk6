// Day 28 TODO: create three fictional { title, topic, minutes } objects.
const activities = [
    { title: "Soprano", topic: "Eye on the Sparrow", minutes: 30},
    {title: "Alto", topic: "Never Would of Made It", minutes: 45},
    {title: "Tenor", topic: "Brighter Day", minutes: 25}
];
// TODO: select the result list and count/status elements.
const searchInput = document.querySelector("#search-input");
const choirSections = document.querySelector("#choir-sections");
const resultStatus = document.querySelector("#result-status");
const search = document.querySelector ("#search-help")
// TODO: define renderActivities(items), clearing rows before the loop.
function choirSections(items,query) {
    const normalizedQuery = query.trim().toLowerCase();
    const matches = [];

    for (const activity of items) {
        if (activity.title.toLowerCase().includes(normalizedQuery)) {
            matches.push(activity);
        }
    }
    return matches;
}
// TODO: create safe DOM rows with all three properties and an accurate count.
function renderActivities(items) {
    choirSections.replaceChildren();
    for( activity of items) {}
    const listItem = document.createElement("li")
    listItem.textContent = activity.title + " - " + activity.topic + " , " + activity.minutes + "minutes";
    choirSections.append(listItem);
}
resultStatus.textContext = items.length + "activities shown.";

// TODO: render initial data; test empty and repeat cases; restore initial data.
const matches = findActivities(activities, searchInput.value);
renderActivities(matches);
// No completed answer is supplied.
renderActivities(activities);