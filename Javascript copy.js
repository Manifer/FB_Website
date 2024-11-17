function addToOrder() {
        const orderListContent = document.getElementById('orderListContent');
        let subTotal = 0;
        orderListContent.innerHTML = '';  // Clear previous content

        // Create the order summary
        Object.keys(items).forEach(itemId => {
            const item = items[itemId];
            if (item.quantity > 0) {
                const itemTotal = item.price * item.quantity;
                subTotal += itemTotal;

                const listItem = document.createElement('p');
                listItem.textContent = `${getItemName(itemId)} - Quantity: ${item.quantity} - Total: RM ${itemTotal.toFixed(2)}`;
                orderListContent.appendChild(listItem);
            }
        });

        // Display the sub-total
        const subTotalElement = document.getElementById('subTotal');
        subTotalElement.textContent = `Sub-total: RM ${subTotal.toFixed(2)}`;

        // Show the modal
        document.getElementById('orderModal').style.display = 'block';
}

// Function to get item name from item ID
function getItemName(itemId) {
    const itemNames = {
        item1: 'Food1',
        item2: 'Food2',
        item3: 'Food3',
        item4: 'Food4'
    };
    return itemNames[itemId] || '';
}

function closeModal() {
            document.getElementById('orderModal').style.display = 'none';
        }

        // Close modal if the user clicks anywhere outside the modal
        window.onclick = function(event) {
            const modal = document.getElementById('orderModal');
            if (event.target === modal) {
                modal.style.display = 'none';
            }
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
