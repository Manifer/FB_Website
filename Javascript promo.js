// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", function() {
    // Get all the images with the class "image"
    const images = document.querySelectorAll('.image');

    // Loop through each image and add event listeners for hover
    images.forEach(image => {
        // When mouse enters the image, set opacity to 0.6 (semi-transparent)
        image.addEventListener('mouseenter', function() {
            image.style.opacity = 0.6;
        });

        // When mouse leaves the image, reset opacity to 1 (fully visible)
        image.addEventListener('mouseleave', function() {
            image.style.opacity = 1;
        });
    });
});
