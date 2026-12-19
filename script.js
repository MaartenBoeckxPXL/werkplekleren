let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(slideOffset) {
    showSlides(slideIndex + slideOffset);
}

function currentSlide(slideNumber) {
    showSlides(slideNumber);
}

function showSlides(slideNumber) {
    let index;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    if (slideNumber > slides.length) { slideNumber = 1 }
    if (slideNumber < 1) { slideNumber = slides.length }
    slideIndex = slideNumber;
    for (index = 0; index < slides.length; index++) {
        slides[index].style.display = "none";
    }
    for (index = 0; index < dots.length; index++) {
        dots[index].className = dots[index].className.replace(" active", "");
    }
    slides[slideNumber - 1].style.display = "block";
    dots[slideNumber - 1].className += " active";
}