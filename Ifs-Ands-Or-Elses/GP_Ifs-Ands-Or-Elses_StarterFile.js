/*
    Author: Roger Nugang Nanjoh
    Date: November 29, 2026
    Assignment: 3.3 Guided Practice - Ifs Ands Or Elses
    Purpose: Display membership benefits and special resource privileges.
*/

/* Display General Membership Benefits */
function showBenefits() {
    // STEP 6
    let message = "";
    const membership = document.getElementById("membership").value;

    switch (membership) {
        case "guest":
            message = "Guests may browse books and use public computers.";
            break;
        case "member":
            message = "Members may borrow books and access e-books.";
            break;
        case "premium":
            message = "Premium members have unlimited borrowing limits, study room access, and digital archive viewing permissions.";
            break;
        case "staff":
            message = "Staff members have full administrative rights and access to library content.";
            break;
    }
    document.getElementById("benefits-result").textContent = message;
    checkResources();
}

/* Check Special Resource Access */
function checkResources() {
    // STEP 7
    let accessMessage = "";
    const membership = document.getElementById("membership").value;
    const student = document.querySelector('input[name="student"]:checked').value;
    const educator = document.querySelector('input[name="educator"]:checked').value;

    // STEP 8 - Check special resource conditions
    if (student === "yes" && membership === "guest") {
        accessMessage = "Unlimited e-book access.";
    } else if (student === "yes" && membership === "premium") {
        accessMessage = "Access to media equipment on library premises.";
    } else if (educator === "yes" && membership === "guest") {
        accessMessage = "Unlimited e-book access and ability to reserve small study rooms.";
    } else if (educator === "yes" && membership === "member") {
        accessMessage = "Ability to reserve large study rooms for guests and have access to digital archives.";
    } else if (membership === "staff" || (educator === "yes" && membership === "premium")) {
        accessMessage = "Ability to borrow media equipment off library premises";
    // STEP 9 - New academic research resource
    } else if (student === "yes" && membership === "member" && educator === "no") {
        accessMessage = "Access to online research databases and academic journals.";
    } else {
        accessMessage = "No special access.";
    }
    document.getElementById("resource-result").textContent = accessMessage;
}
