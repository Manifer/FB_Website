// Select all image elements
const images = document.querySelectorAll('.image-item img');

// Add click event listener to each image
images.forEach(image => {
    image.addEventListener('click', () => {
        // Toggle the 'active' class when the image is clicked
        image.classList.toggle('active');
    });
});
