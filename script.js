//Change Theme 
document.getElementById("themeBtn").onclick = function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        document.getElementById("themeBtn").textContent = "Light Mode";
    } else {
        document.getElementById("themeBtn").textContent = "Dark Mode";
    }
};

let index = 0;

function autoSlide() {
    index++;

    if (index >= document.querySelectorAll(".slider img").length) {
        index = 0;
    }

    document.querySelector(".slider").scrollTo({
        left: document.querySelector(".slider").clientWidth * index,
        behavior: "smooth"
    });
}

setInterval(autoSlide, 2000);
