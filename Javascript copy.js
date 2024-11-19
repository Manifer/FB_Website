document.addEventListener('DOMContentLoaded', () => {
    // Object to store quantity values for each item
    const quantities = {};

    // Define prices for each item (example for 26 items)
    const itemPrices = {
        1: 7.00,
        2: 6.00,
        3: 8.00,
        4: 6.50,
        5: 8.00,
        15: 20.00,
        16: 16.00,
        // Add prices for all items up to Item 26
        26: 22.00
    };

    // Loop through the "Add to Order" buttons (1 to 26)
    for (let i = 1; i <= 26; i++) {
        const addButton = document.getElementById(`addToOrder${i}`);
        const quantityBox = document.getElementById(`quantity-box${i}`);

        // Initialize the quantity in the quantities object
        quantities[i] = parseInt(quantityBox.value);

        // Add event listener for the "Add to Order" button
        addButton.addEventListener('click', () => {
            let currentValue = parseInt(quantityBox.value);
            quantityBox.value = currentValue + 1;  // Increment quantity
            quantities[i] = currentValue + 1;     // Update the quantities object

            // Update the order summary immediately
            addToOrder();  // Rebuild the order table with the latest quantities

            // Optionally, remove the "Add to Order" button if all items are added
            document.getElementById(`add-to-order-${i}`).style.display = 'none'; // Hide the individual button after adding an item
        });
    }

    // Function to calculate the total price of the order
    function calculateTotalPrice() {
        let totalPrice = 0;
        for (let i = 1; i <= 26; i++) {
            if (quantities[i] > 0) {
                totalPrice += itemPrices[i] * quantities[i];
            }
        }
        return totalPrice;
    }

    // Function to add items to the order and calculate the price
    function addToOrder() {
        const orderSummary = document.getElementById('order-summary');
        const totalPriceDisplay = document.getElementById('total-price');
        
        // Clear the order summary before adding new items
        orderSummary.innerHTML = '';  // Remove previous rows in the table
        
        // Reveal the order section and total price row
        document.getElementById('order-section').style.display = 'table-row';
        document.getElementById('total-price-row').style.display = 'table-row';

        let totalPrice = 0;
        let itemsAdded = false;

        // Loop through the quantities object and add items with quantity > 0 to the order
        for (let i = 1; i <= 26; i++) {
            if (quantities[i] > 0) {
                const itemTotal = itemPrices[i] * quantities[i]; // Calculate item total

                const listItem = document.createElement('tr');
                // Create the "Remove" button (X)
                const removeButton = document.createElement('button');
                removeButton.textContent = 'X';
                removeButton.style.cursor = 'pointer';
                removeButton.style.color = 'red';

                // Add event listener to decrement the item and update the table when the "X" button is clicked
                removeButton.addEventListener('click', () => {
                    quantities[i] = Math.max(0, quantities[i] - 1); // Decrement quantity but not below 0
                    document.getElementById(`quantity-box${i}`).value = quantities[i]; // Update the quantity box
                    removeItemFromOrder(listItem); // Remove the item row from the table
                    totalPrice = updateTotalPrice(); // Update total price
                    totalPriceDisplay.textContent = totalPrice.toFixed(2); // Display the updated total
                });

                // Add the remove button to the rightmost column
                listItem.innerHTML = `
                    <td style="padding: 8px; border: 1px solid #ddd;">Item ${i}: Quantity ${quantities[i]}</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">$${itemTotal.toFixed(2)}</td>
                    <td style="padding: 8px; border: 1px solid #ddd;">${removeButton.outerHTML}</td>
                `;
                orderSummary.appendChild(listItem); // Add the item to the order summary
                totalPrice += itemTotal;  // Add item total to the overall total
                itemsAdded = true;
            }
        }

        // If no items are added, show a message
        if (!itemsAdded) {
            const noItemsMessage = document.createElement('tr');
            const noItemsCell = document.createElement('td');
            noItemsCell.colSpan = 3;
            noItemsCell.textContent = 'No items added to the order.';
            noItemsMessage.appendChild(noItemsCell);
            orderSummary.appendChild(noItemsMessage);
        }

        // Update total price after adding items
        totalPriceDisplay.textContent = totalPrice.toFixed(2); // Display the updated total price
    }

    // Function to remove an item from the order
    function removeItemFromOrder(itemRow) {
        itemRow.remove(); // Remove the row from the table
    }

    // Function to update the total price dynamically
    function updateTotalPrice() {
        let totalPrice = 0;
        for (let i = 1; i <= 26; i++) {
            if (quantities[i] > 0) {
                totalPrice += itemPrices[i] * quantities[i];
            }
        }
        return totalPrice;
    }

    function getHotCold() {
        // Loop through the 6 drink items
        for (let i = 1; i <= 6; i++) {
            const hotRadio = document.getElementById(`hot${i}`);
            const coldRadio = document.getElementById(`cold${i}`);
            let selectedValue = '';
    
            // Check if the hot radio button is selected
            if (hotRadio.checked) {
                selectedValue = 'Hot';
            } 
            // Check if the cold radio button is selected
            else if (coldRadio.checked) {
                selectedValue = 'Cold';
            }
        }
    }
    
    //function toggleSelection(event, radioButton) {
        //if (radioButton.checked) {
            // Prevent the radio button from staying selected
          //  event.preventDefault();
            //radioButton.checked = false;
        //} else {
            // Allow selection if it wasn't already selected
          //  radioButton.checked = true;
        //}
    //}

    function enablebutton() {      
        for (let i = 1; i <= 6; i++) {
            const hotRadio = document.getElementById(`hot${i}`);
            const coldRadio = document.getElementById(`cold${i}`);
            const button = document.getElementById(`addToOrder${16+i}`);

                if (!hotRadio.checked && !coldRadio.checked) {
                    button.disabled = true;
                } else {
                    button.disabled = false;
                }
            
        }
    }

    // Add event listeners to the radio buttons once the DOM is fully loaded

        // Attach event listeners to all radio buttons for the "Hot" and "Cold" choices
        document.querySelectorAll('input[type="radio"]').forEach((radio) => {
            radio.addEventListener('change', enablebutton); // Trigger getHotCold when any radio button is changed
        });

        // Call getHotCold initially to set the correct state of the buttons
        enablebutton();

    
});

