document.addEventListener('DOMContentLoaded', () => {
    // Object to store quantity values for each item
    const quantities = {};

    // Define prices for each item (example for 26 items)
    const itemPrices = {
        //starters (distinct)
        1: 7.00,
        2: 6.00,
        3: 8.00,
        4: 6.00,
        //main1 
        5: 8.00,
        6: 10.00,
        7: 12.00,
        //main2
        8: 10.00,
        9: 11.00,
        10: 14.00,
        //main3
        11: 10.50,
        12: 11.50,
        13: 12.50,
        //main4
        14: 9.00,
        15: 10.00,
        16: 11.50,
        //main5
        17: 10.00,
        18: 12.00,
        19: 14.50,
        //main6
        20: 9.50,
        21: 11.00,
        22: 12.50,
        //sides (distinct)
        23: 4.00,
        24: 4.50,
        25: 3.50,
        26: 4.50,
        //specials (distinct)
        27: 20.00,
        28: 16.00,
        //drink1
        29: 8.00,
        30: 10.00,
        //drink2
        31: 8.00,
        32: 11.00,
        //drink3
        33: 8.00,
        34: 12.00,
        //drink4
        35: 9.00,
        36: 8.00,
        //drink5
        37: 10.00,
        38: 8.00,
        //drink6
        39: 8.00,
        40: 11.00,
        //deserts (distinct)
        41: 13.00,
        42: 10.00,
        43: 11.50,
        44: 10.00,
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
            addToOrder(i, quantityBox.value);  // Rebuild the order table with the latest quantities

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
    function addToOrder(itemIndex, itemQuant) {
        const orderSummary = document.getElementById('order-summary');
        const totalPriceDisplay = document.getElementById('total-price');

        let totalPrice = 0;
        let itemsAdded = false;

                // Reveal the order section and total price row
        const elements = document.getElementsByClassName('order-section');
        for (let i = 0; i < elements.length; i++) {
            elements[i].style.display = 'table-row';
            }
        document.getElementById('total-price-row').style.display = 'table-row';

        // Check if the item already exists in the order summary
        let existingRow = document.getElementById(`order-item-${itemIndex}`);
        
        if (existingRow) {
            // If the item already exists, update its quantity and total price
            const quantityCell = existingRow.querySelector('.quantity');
            const totalCell = existingRow.querySelector('.total-price');
            quantities[itemQuant] = Math.max(0, quantities[itemQuant]); // Ensure non-negative quantity
            quantityCell.textContent = `Quantity ${quantities[itemQuant]}`;
            const itemTotal = itemPrices[itemIndex] * quantities[itemQuant];
            totalCell.textContent = `$${itemTotal.toFixed(2)}`;
        } else {
            // Otherwise, create a new row for the item
            const itemTotal = itemPrices[itemIndex] * quantities[itemQuant]; // Calculate item total

            const listItem = document.createElement('tr');
            listItem.setAttribute('id', `order-item-${itemIndex}`);

            // Create the "Remove" button (X)
            const removeButton = document.createElement('button');
            removeButton.textContent = 'X';
            removeButton.style.cursor = 'pointer';
            removeButton.style.color = 'red';

            // Add event listener to decrement the item and update the table when the "X" button is clicked
            removeButton.addEventListener('click', () => {
                quantities[itemQuant] = Math.max(0, quantities[itemQuant] - 1); // Decrement quantity
                const quantityBox = document.getElementById(`quantity-box${itemIndex}`);
                quantityBox.value = quantities[itemQuant]; // Update the quantity box
                removeItemFromOrder(listItem); // Remove the item row
                totalPrice = updateTotalPrice(); // Update total price
                totalPriceDisplay.textContent = totalPrice.toFixed(2); // Display updated total
            });

            listItem.innerHTML = `
                <td style="padding: 8px; border: 1px solid #ddd;">Item ${itemIndex}: Quantity ${quantities[itemQuant]}</td>
                            <td style="padding: 8px; border: 1px solid #ddd;">$${itemTotal.toFixed(2)}</td>
                            <td style="padding: 8px; border: 1px solid #ddd;">${removeButton.outerHTML}</td>
            `;
            orderSummary.appendChild(listItem); // Add new row to the order summary
        } 

        // Update the total price
        totalPrice = updateTotalPrice();
        totalPriceDisplay.textContent = totalPrice.toFixed(2);
    }

    // // Function to add items to the order and calculate the price
    //     function addToOrder(itemIndex) {
    //         const orderSummary = document.getElementById('order-summary');
    //         const totalPriceDisplay = document.getElementById('total-price');
            
    //         // Clear the order summary before adding new items
    //         // orderSummary.innerHTML = '';  // Remove previous rows in the table
            
    //         // Reveal the order section and total price row
    //         const elements = document.getElementsByClassName('order-section');
    //             for (let i = 0; i < elements.length; i++) {
    //             elements[i].style.display = 'table-row';
    //             }
    //         document.getElementById('total-price-row').style.display = 'table-row';

    //         let totalPrice = 0;
    //         let itemsAdded = false;
            
    //         // Add the item directly based on the passed itemIndex
    //         if (quantities[itemIndex] > 0) {
    //                 const itemTotal = itemPrices[itemIndex] * quantities[itemIndex]; // Calculate item total

    //                 const listItem = document.createElement('tr');

    //                 // Add a unique ID to each row (e.g., order-item-1)
    //                 listItem.setAttribute('id', `order-item-${itemIndex}`);

    //                 // Create the "Remove" button (X)
    //                 const removeButton = document.createElement('button');
    //                 removeButton.textContent = 'X';
    //                 removeButton.style.cursor = 'pointer';
    //                 removeButton.style.color = 'red';

    //                 // Add event listener to decrement the item and update the table when the "X" button is clicked
    //                 removeButton.addEventListener('click', () => {
    //                     quantities[itemIndex] = Math.max(0, quantities[itemIndex] - 1); // Decrement quantity but not below 0
                        
    //                     // Update the corresponding quantity input field
    //                     const quantityBox = document.getElementById(`quantity-box${itemIndex}`);
    //                     quantityBox.value = quantities[itemIndex]; // Update the quantity box with the new value
                        
    //                     // Remove the row by its unique ID
    //                     const rowToRemove = document.getElementById(`order-item-${itemIndex}`);
    //                     rowToRemove.remove(); // This will remove the row from the table
                        
    //                     totalPrice = updateTotalPrice(); // Update total price
    //                     totalPriceDisplay.textContent = totalPrice.toFixed(2); // Display the updated total
    //                 });

    //                 // Add the remove button to the rightmost column
    //                 listItem.innerHTML = `
    //                     <td style="padding: 8px; border: 1px solid #ddd;">Item ${itemIndex}: Quantity ${quantities[itemIndex]}</td>
    //                     <td style="padding: 8px; border: 1px solid #ddd;">$${itemTotal.toFixed(2)}</td>
    //                     <td style="padding: 8px; border: 1px solid #ddd;">${removeButton.outerHTML}</td>
    //                 `;
    //                 orderSummary.appendChild(listItem); // Add the item to the order summary
    //                 totalPrice += itemTotal;  // Add item total to the overall total
    //                 itemsAdded = true;
    //             }
        

    //     // If no items are added, show a message
    //     if (!itemsAdded) {
    //         const noItemsMessage = document.createElement('tr');
    //         const noItemsCell = document.createElement('td');
    //         noItemsCell.colSpan = 3;
    //         noItemsCell.textContent = 'No items added to the order.';
    //         noItemsMessage.appendChild(noItemsCell);
    //         orderSummary.appendChild(noItemsMessage);
    //     }

    //     // Update total price after adding items
    //     totalPriceDisplay.textContent = totalPrice.toFixed(2); // Display the updated total price
    // }

    // Function to remove an item from the order
    // function removeItemFromOrder(itemRow) {
    //     itemRow.remove(); // Remove the row from the table
    // }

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
        radio.addEventListener('change', enablebutton); // Trigger enablebutton when any radio button is changed
    });

    // Call enablebutton initially to set the correct state of the buttons
    enablebutton();

    
});

