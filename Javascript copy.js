// for (let i = 1; i <= 26; i++) {
//     const minusButton = document.getElementById(`minus${i}`);
//     const addButton = document.getElementById(`add${i}`);
//     const quantityBox = document.getElementById(`quantity-box${i}`);

//     // Increase quantity
//     addButton.addEventListener('click', () => {
//         let currentValue = parseInt(quantityBox.value);
//         quantityBox.value = currentValue + 1;
//     });

//     // Decrease quantity
//     minusButton.addEventListener('click', () => {
//         let currentValue = parseInt(quantityBox.value);
//         if (currentValue > 0) {
//             quantityBox.value = currentValue - 1;
//         }
//     });
// }

// Object to store quantity values for each input box
const quantities = {};

// Define prices for each item (for example, Item 1 costs $10, Item 2 costs $15, etc.)
const itemPrices = {
    1: 10.00,
    2: 15.00,
    3: 20.00,
    4: 12.50,
    5: 8.00,
    // Add prices for all items up to Item 26
    26: 22.00
};

// Makes sure content is loaded before starting html
document.addEventListener('DOMContentLoaded', () => {
// Iterate over each set of buttons and input fields (1 to 26)
    for (let i = 1; i <= 26; i++) {
        const minusButton = document.getElementById(`minus${i}`);
        const addButton = document.getElementById(`add${i}`);
        const quantityBox = document.getElementById(`quantity-box${i}`);

        if (!quantityBox) {
            console.error(`Quantity box for Item ${i} not found!`);
            continue;
        }
        
        // Initialize the quantity value in the object
        quantities[i] = parseInt(quantityBox.value);

        // Increase quantity
        addButton.addEventListener('click', () => {
            console.log('Button clicked'); // To check if the event listener is firing
            quantities[i] += 1; // Increment the stored value
            quantityBox.value = quantities[i]; // Update the displayed value
        });

        // Decrease quantity
        minusButton.addEventListener('click', () => {
            console.log('Button clicked'); // To check if the event listener is firing
            if (quantities[i] > 0) {
                quantities[i] -= 1; // Decrement the stored value
                quantityBox.value = quantities[i]; // Update the displayed value
            }
        });
    }
});

// Function to calculate the total price of the order
function calculateTotalPrice() {
    let totalPrice = 0;

    // Loop through the quantities object and calculate total for each item with quantity > 0
    for (let i = 1; i <= 26; i++) {
        if (quantities[i] > 0) {
            const itemTotal = itemPrices[i] * quantities[i];
            totalPrice += itemTotal;
        }
    }

    return totalPrice;
}

// Function to add items to the order and calculate the price
function addToOrder() {
    const orderSummary = document.getElementById('order-summary');
    const totalPriceDisplay = document.getElementById('total-price');
    
    // Reveal the hidden sections (order summary and total price rows)
    document.getElementById('order-section').style.display = 'table-row'; // Reveal the order section
    document.getElementById('total-price-row').style.display = 'table-row'; // Reveal the total price row
    
    // Clear the order summary before adding new items
    orderSummary.innerHTML = '';

    let totalPrice = 0;
    let itemsAdded = false;

    // Loop through the quantities object and add items with quantity > 0 to the order
    for (let i = 1; i <= 26; i++) {
        if (quantities[i] > 0) {
            const listItem = document.createElement('tr');
            const itemTotal = itemPrices[i] * quantities[i]; // Calculate item total
            listItem.innerHTML = `<td>Item ${i}: Quantity ${quantities[i]}</td><td>$${itemTotal.toFixed(2)}</td>`;
            orderSummary.appendChild(listItem); // Add the item to the order summary
            totalPrice += itemTotal; // Add item total to the overall total
            itemsAdded = true;
        }
    }        
    

      // If no items are added, show a message
      if (!itemsAdded) {
        const noItemsMessage = document.createElement('tr');
        const noItemsCell = document.createElement('td');
        noItemsCell.colSpan = 2;
        noItemsCell.textContent = 'No items added to the order.';
        noItemsMessage.appendChild(noItemsCell);
        orderSummary.appendChild(noItemsMessage);
    }

    // Update the total price
    totalPriceDisplay.textContent = totalPrice.toFixed(2); // Display the total price in the designated element
}

// Add event listener to the "Add to Order" button
document.getElementById('add-to-order').addEventListener('click', addToOrder);




