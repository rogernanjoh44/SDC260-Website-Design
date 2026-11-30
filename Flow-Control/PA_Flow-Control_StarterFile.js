/*
    Author: Roger Nugang Nanjoh
    Student ID: ROGNAN5104
    Date: November 29, 2026
    Assignment: 3.5 Performance Assessment - Flow Control
    Purpose: Render trail cards and recommend trails using visitor input.
*/

// STEP 6: Preserve original trails and add three new trails.
const trails = [
    { name: "River Walk", difficulty: "low", time: 20 },
    { name: "Forest Loop", difficulty: "medium", time: 45 },
    { name: "Hill Summit Trail", difficulty: "high", time: 90 },
    { name: "Lake Side Path", difficulty: "low", time: 30 },
    { name: "Rock Ridge Trail", difficulty: "high", time: 75 },
    { name: "Meadow Creek Trail", difficulty: "low", time: 25 },
    { name: "Pine Valley Trail", difficulty: "medium", time: 50 },
    { name: "ROGNAN5104 Nature Trail", difficulty: "medium", time: 40 }
];

// STEP 7: Dynamically display every trail using a loop.
const trailContainer = document.getElementById("trailContainer");
for (const trail of trails) {
    trailContainer.innerHTML += `
        <article class="card">
            <h3>${trail.name}</h3>
            <p>Difficulty: ${trail.difficulty}</p>
            <p>Average Time: ${trail.time} minutes</p>
        </article>
    `;
}

// STEP 8: Apply the six recommendation rules, including the default.
function recommendTrail(pets, experience) {
    if (pets === "yes" && experience === "low") {
        return "River Walk";
    } else if (pets === "yes" && (experience === "medium" || experience === "high")) {
        return "Forest Loop";
    } else if (pets === "no" && experience === "low") {
        return "Lake Side Path";
    } else if (pets === "no" && experience === "medium") {
        return "Forest Loop";
    } else if (pets === "no" && experience === "high") {
        return "Rock Ridge Trail";
    } else {
        return "River Walk";
    }
}

// Read the form selections and update the Results aside without reloading.
const trailForm = document.getElementById("trailForm");
const recommendationText = document.getElementById("recommendationText");
trailForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const pets = new FormData(trailForm).get("pets");
    const experience = document.getElementById("experience").value;
    recommendationText.textContent = "Recommended Trail: " + recommendTrail(pets, experience);
});
