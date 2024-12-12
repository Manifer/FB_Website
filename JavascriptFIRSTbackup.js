function addToOrder() {

}

function closeModal() {

}

for (let i = 1; i <= 26; i++) {
    const addButton = document.getElementById(`addToOrder${i}`);
    const quantityBox = document.getElementById(`quantity-box${i}`);

    // Increase quantity
    addButton.addEventListener('click', () => {
        let currentValue = parseInt(quantityBox.value);
        quantityBox.value = currentValue + 1;
    });

}

