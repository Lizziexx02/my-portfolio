//Change Theme 
document.getElementById("themeBtn").onclick = function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        document.getElementById("themeBtn").textContent = "Light Mode";
    } else {
        document.getElementById("themeBtn").textContent = "Dark Mode";
    }
};

//Edit Job Title
document.getElementById("editJobBtn").onclick = function () {
    let newJobTitle = prompt("Please write a new job title:");

    if (newJobTitle != null) {
        document.getElementById("jobTitle").textContent = newJobTitle;
    }
};

//Show or Hide Skills
document.getElementById("toggleSkillsBtn").onclick = function () {   
    if (document.getElementById("skillsSection").style.display === "none") {
        document.getElementById("skillsSection").style.display = "block";
        document.getElementById("toggleSkillsBtn").textContent = "Hide Skills";

    } else {
        document.getElementById("skillsSection").style.display = "none";
        document.getElementById("toggleSkillsBtn").textContent = "Show Skills";
    }
};

//Live Character Counter
document.getElementById("msgBox").onkeyup = function () {
    let usedChars = document.getElementById("msgBox").value.length;
    let remainingChars = 200 - usedChars;

    document.getElementById("counter").textContent = remainingChars;
};

//Form Validation
function validateForm() {
    let name = document.getElementById("nameField").value;
    let email = document.getElementById("emailField").value;

    if (name === "") {
        alert("Name is required.");
        return false;
    } else if (email === "") {
        alert("Email is required.");
        return false;
    } else {
        alert("Form submitted.")
        return true;
    }
}

//Display Date
document.getElementById("dateDisplay").textContent = new Date().toDateString();

//Greeting Based on Time
function greeting() {
    if (new Date().getHours() < 12) {
        document.getElementById("greeting").textContent = "Good Morning!";
    } else if (new Date().getHours() < 18) {
        document.getElementById("greeting").textContent = "Good Afternoon!";
    } else {
        document.getElementById("greeting").textContent = "Good Evening!";
    }
}

greeting();
