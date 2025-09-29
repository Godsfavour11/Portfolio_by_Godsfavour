const slideshow = document.querySelector('.slideshow');
const images = ['moimoi.jpg', 'face.me.jpg', 'Snapchat-1185382719.jpg', 'IMG_20250921_174533_759.jpg'];
let currentIndex = 0;

function showNextImage() {
    const img = document.createElement('img');
    img.src = images[currentIndex];
    img.alt = 'profile Image';
    slideshow.innerHTML = '';
    slideshow.appendChild(img);
    currentIndex = (currentIndex + 1) % images.length;
}

setInterval(showNextImage, 3000);

function toggleMenu() {
       const icon = document.querySelector(".hamburger i");
       const navLinks = document.querySelector(".nav-links");
         const overlay = document.getElementById("overlay");


       navLinks.classList.toggle("show");
         overlay.classList.toggle("show");

       // Smooth scrolling for navigation links
    if (icon.classList.contains("fa-bars")) {
        icon.classList.remove("fa-bars");
    icon.classList.add("fa-times");
}
else {
    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");
}
};