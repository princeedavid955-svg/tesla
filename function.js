let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("demo");
  let captionText = document.getElementById("caption");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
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

// section two







varslideIndex = 1;
showDivs(slideIndex);
carousel();





function plusDivs(n) {
    showDivs(slideIndex += n);
}

function currentDiv(n) {
    showDivs(slideIndex = n);
}

function showDivs(n) {
    let i;
    let x = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("demo");
    

    // NEXT BUTTON if the selection reaches the end of the slide, of the maximum length of the slide go back to the beggining or  number (1)
    if (n > x.length) {
        slideIndex = 1
    }

    // PREV. if the selection is less than 1 or trying to go to beyond the first one, take it back to the last slide
    if (n < 1) {
        slideIndex = x.length
    }

    for (i = 0; i < x.length; i++) {
        x[i].style.display = "none";
    }

    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace("w3-white", "");
    }

    x[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += "w3-white";
    

}



// Automatice Slide Section
function carousel(){
    let i;
    let x = document.getElementsByClassName("mySlides");
    for (i = 0; i < x.length; i++) {
        x[i].style.display = "none";
    }

    slideIndex++;

    if(slideIndex > x.length) {slideIndex = 1}
    x[slideIndex-1].style.display = "block";
    setTimeout(carousel, 5000);
}

document.addEventListener('DOMContentLoaded', (event) => {
    const sliderWrapper = document.getElementById('sliderWrapper');
    const slides = document.querySelectorAll('.slide');
    const slideHeight = slides[0].offsetHeight; // Get the height of one slide
    let currentIndex = 0;
    const totalSlides = slides.length;
    const intervalTime = 3000; // Time in milliseconds (3 seconds)

    function slideNext() {
        currentIndex++;
        if (currentIndex === totalSlides) {
            currentIndex = 0; // Reset to the first slide for a continuous loop
        }
        // Move the wrapper up by the height of one slide for each index
        const offset = -currentIndex * slideHeight;
        sliderWrapper.style.transform = `translateY(${offset}px)`;
    }

    // Automate the slider movement
    setInterval(slideNext, intervalTime);
});
