/*
    Author: Roger Nugang Nanjoh
    Date: November 29, 2026
    Assignment: 3.4 Guided Practice - Circling Back
    Purpose: Generate market content using arrays, objects, DOM
    manipulation, template literals, regular expressions and loops.
*/

// STEP 3 - Array creation
const events = [
    "Live Bluegrass Music",
    "Kids Gardening Workshop",
    "Local Chef Demonstration",
    "Pumpkin Decorating Station"
];
const tips = [
    "Bring reusable shopping bags.",
    "Buy seasonal produce to reduce transportation waste.",
    "Support small local farms.",
    "Compost leftover fruits and vegetables."
];
const reviews = [
    "The produce is always fresh and delicious!",
    "I love the friendly atmosphere every weekend.",
    "The local honey and baked goods are incredible."
];

// STEP 4 - Object creation
const marketStats = {
    Vendors: 28,
    VisitorsPerWeekend: 1400,
    YearsOpen: 12,
    CommunityEvents: 18
};
const vendors = [
    { name: "Green Valley Farms", specialty: "Organic Vegetables" },
    { name: "Honey Hill Apiary", specialty: "Wildflower Honey" },
    { name: "Sunrise Orchards", specialty: "Fresh Apples and Peaches" },
    { name: "Willow Creek Dairy", specialty: "Handmade Artisan Cheese" },
    // STEP 12 - Add new vendor (verify student ID and program)
    { name: "ROGNAN5104", specialty: "Software Development" }
];
const produce = [
    { item: "Tomatoes", farm: "Green Valley Farms" },
    { item: "Sweet Corn", farm: "Rolling Hills Farm" },
    { item: "Blueberries", farm: "Berry Patch Acres" },
    { item: "Peaches", farm: "Sunrise Orchards" },
    { item: "Bell Peppers", farm: "Oak Meadow Farm" },
    { item: "Zucchini", farm: "Willow Creek Gardens" }
];

// STEP 5 - Grab DOM elements
const vendorContainer = document.getElementById("vendorContainer");
const produceContainer = document.getElementById("produceContainer");
const eventContainer = document.getElementById("eventContainer");
const tipsContainer = document.getElementById("tipsContainer");
const reviewContainer = document.getElementById("reviewContainer");
const statsContainer = document.getElementById("statsContainer");

// STEP 6 - While loop: sustainability tips
let tipIndex = 0;
while (tipIndex < tips.length) {
    tipsContainer.innerHTML += `
        <article class="card">
            <h3>Eco-Friendly Tip #${tipIndex + 1}</h3>
            <p>${tips[tipIndex]}</p>
        </article>
    `;
    tipIndex++;
}

// STEP 7 - Do-while loop: customer reviews
let reviewIndex = 0;
if (reviews.length > 0) {
    do {
        reviewContainer.innerHTML += `
            <article class="card">
                <h3>Anonymous Customer Review</h3>
                <p>"${reviews[reviewIndex]}"</p>
            </article>
        `;
        reviewIndex++;
    } while (reviewIndex < reviews.length);
}

// STEP 8 - For loop: featured vendors
for (let i = 0; i < vendors.length; i++) {
    vendorContainer.innerHTML += `
        <article class="card">
            <h3>${vendors[i].name}</h3>
            <p>Specialty: ${vendors[i].specialty}</p>
        </article>
    `;
}

// STEP 9 - ForEach: seasonal produce
produce.forEach(function(item) {
    produceContainer.innerHTML += `
        <article class="card">
            <h3>${item.item}</h3>
            <p>Farm: ${item.farm}</p>
        </article>
    `;
});

// STEP 10 - For-of loop: weekly events
for (const event of events) {
    eventContainer.innerHTML += `
        <article class="card">
            <h3>${event}</h3>
            <p>Join the community and enjoy this special event.</p>
        </article>
    `;
}

// STEP 11 - For-in loop: market statistics
for (const stat in marketStats) {
    // Insert spaces before uppercase letters and trim the leading space.
    const formattedStat = stat.replace(/([A-Z])/g, " $1").trim();
    statsContainer.innerHTML += `
        <article class="stat-item">
            <p>${formattedStat}: ${marketStats[stat]}</p>
        </article>
    `;
}
