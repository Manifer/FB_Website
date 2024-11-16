function addToOrder() {

}

function closeModal() {

}

for (let i = 1; i <= 26; i++) {
    const minusButton = document.getElementById(`minus${i}`);
    const addButton = document.getElementById(`add${i}`);
    const quantityBox = document.getElementById(`quantity-box${i}`);

    // Increase quantity
    addButton.addEventListener('click', () => {
        let currentValue = parseInt(quantityBox.value);
        quantityBox.value = currentValue + 1;
    });

    // Decrease quantity
    minusButton.addEventListener('click', () => {
        let currentValue = parseInt(quantityBox.value);
        if (currentValue > 0) {
            quantityBox.value = currentValue - 1;
        }
    });
}
