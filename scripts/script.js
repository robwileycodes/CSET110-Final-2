//hamburger menu function
function hamburger() {
	var menu = document.getElementById("menu-links");
    var icon = document.getElementById("menu-icon");
    if (menu.style.top === "300px") {
        menu.style.top = "120px";
        icon.style.rotate = "0deg";
    } else {
        menu.style.top = "300px";
        icon.style.rotate = "90deg";
    }
}

// dr lightning viewport 
function viewport() {
    var mobile = document.getElementById("mobile");
    var desk = document.getElementById("desk"); 
    if (mobile.style.display === "block" && desk.style.display === "none") {
        mobile.style.display = "none";
        desk.style.display = "block";
    } else {
        mobile.style.display = "block";
        desk.style.display = "none";
    }
}


let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {        
    showSlides(slideIndex += n);
}


function currentSlide(n) {      
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("demo");
    let captionText = document.getElementById("caption");
    if (n > slides.length) {
        slideIndex = 1
    }

    if (n < 1) {
        slideIndex = slides.length
    }

    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    slides[slideIndex-1].style.display = "block";
    dots[slideIndex-1].className += " active";
    captionText.innerHTML = dots[slideIndex-1].alt;
}

// dr lightning slideshow
let slideIndex1 = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides1(n) {
    showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    if (n > slides.length) {
        slideIndex = 1
    }
    if (n < 1) {
        slideIndex = slides.length
    }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slides[slideIndex-1].style.display = "block";
    dots[slideIndex-1].className += " active";
} 

// dr lightning viewport
function viewport() {
    var mobile = document.getElementById("mobile");
    var desk = document.getElementById("desk"); 
    if (mobile.style.display === "none" && desk.style.display === "block") {
        mobile.style.display = "block";
        desk.style.display = "none";
    } else {
        mobile.style.display = "none";
        desk.style.display = "block";
    }
}

// all class viewport
function viewport2() {
    var mobile = document.getElementById("mobile2");
    var desk = document.getElementById("desk2"); 
    if (mobile.style.display === "none" && desk.style.display === "block") {
        mobile.style.display = "grid";
        desk.style.display = "none";
    } else {
        mobile.style.display = "none";
        desk.style.display = "block";
    }
}
