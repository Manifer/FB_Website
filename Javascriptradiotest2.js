document.addEventListener('DOMContentLoaded', () => {
    // Object to store quantity values for each item
    var quantities = {};
    
    // Define prices for each item (example for 26 items)
    const itemPrices = {
        //starters (distinct)
        1: 7.00,
        2: 6.00,
        3: 8.00,
        4: 6.00,
        //sides (distinct)
        5: 4.00,
        6: 4.50,
        7: 3.50,
        8: 4.50,
        //specials (distinct)
        9: 20.00,
        10: 16.00,
        //deserts (distinct)
        11: 13.00,
        12: 10.00,
        13: 11.50,
        14: 10.00,
    };

    const radioPrices = {
        //main regular
        1: 10.00,
        2: 11.00,
        3: 11.50,
        4: 10.00,
        5: 12.00,
        6: 11.00,
        //main large
        7: 12.00,
        8: 14.00,
        9: 12.50,
        10: 11.50,
        11: 14.50,
        12: 12.50,
        //drinks hot
        13: 8.00,
        14: 8.00,
        15: 8.00,
        16: 9.00,
        17: 10.00,
        18: 8.00,
        //drink cold
        19: 10.00,
        20: 11.00,
        21: 12.00,
        22: 8.00,
        23: 8.00,
        24: 11.00,
    }

    const radioPricesConfirm = {
        //main
        1: 0.00,
        2: 0.00,
        3: 0.00,
        4: 0.00,
        5: 0.00,
        6: 0.00,
        //drinks
        7: 0.00,
        8: 0.00,
        9: 0.00,
        10: 0.00,
        11: 0.00,
        12: 0.00,
    }

    // Loop through the "Add to Order" buttons (1 to 26)
    for (let i = 1; i <= 14; i++) {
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

        });
    }

    // Function to add items to the order and calculate the price
    function addToOrder() {
        const orderSummary = document.getElementById('order-summary');
        const totalPriceDisplay = document.getElementById('total-price');
        
        // Clear the order summary before adding new items
        orderSummary.innerHTML = '';  // Remove previous table
        
        // Reveal the order section and total price row
        toggleOrderSection(true);
    
        let totalPrice = 0;
    
        // Create a single table for the order summary
        const orderTable = document.createElement("table");
        const tBody = orderTable.createTBody(); // Create a single tbody for the whole table
        
        
        // Loop through the quantities object and add items with quantity > 0 to the order
        for (let i = 1; i <= 14; i++) {
            if (quantities[i] > 0) {
                var itemTotal = itemPrices[i] * quantities[i]; // Calculate item total
    
                // Create a row for the current item
                const row = tBody.insertRow();
    
                // Insert item name and quantity into separate cells
                var cell1 = row.insertCell();
                cell1.textContent = "item " + i + " x" + quantities[i];
    
                var cell2 = row.insertCell();
                cell2.textContent = "RM " + itemTotal;
    
                // Insert "remove" button in the last cell
                const removeCell = row.insertCell();
                const removeButton = document.createElement("button");
                removeButton.textContent = "X";
                removeButton.onclick = () => {
                    quantities[i] = Math.max(0, quantities[i] - 1); // Decrement quantity but not below 0
                    document.getElementById(`quantity-box${i}`).value = quantities[i]; // Update the quantity box
                    if (quantities[i] === 0) {
                        row.remove(); // Remove the row if quantity is 0
                    } else{
                        itemTotal -= itemPrices[i];
                        cell1.textContent = "item " + i + " x" + quantities[i];
                        cell2.textContent = "RM " + itemTotal;
                    }
                    updateTotalPrice(); // Recalculate the total price
                };
                removeCell.appendChild(removeButton);
    
                // Add the row to the table
                totalPrice += itemTotal;  // Add item total to the overall total
            }
        }
        // Loop through the quantities object and add items with radio buttons to the order
        for (let i = 15; i <= 26; i++) {
            
            if (quantities[i] > 0) {

                var option1Total = null
                var option2Total = null
                var itemTotal = option1Total + option2Total; // Calculate item total

                // Create a row for the current item
                const row = tBody.insertRow();

                // Insert item name and quantity into separate cells
                var cell1 = row.insertCell();
                cell1.textContent = "item " + i + " x" + quantities[i];

                var cell2 = row.insertCell();
                cell2.textContent = "RM " + itemTotal;

                // Insert "remove" button in the last cell
                const removeCell = row.insertCell();
                const removeButton = document.createElement("button");
                removeButton.textContent = "X";
                removeButton.onclick = () => {
                    quantities[i] = Math.max(0, quantities[i] - 1); // Decrement quantity but not below 0
                    document.getElementById(`quantity-box${i}`).value = quantities[i]; // Update the quantity box
                    if (quantities[i] === 0) {
                        row.remove(); // Remove the row if quantity is 0
                    } else{
                        itemTotal -= itemPrices[i];
                        cell1.textContent = "item " + i + " x" + quantities[i];
                        cell2.textContent = "RM " + itemTotal;
                    }
                    updateTotalPrice(); // Recalculate the total price
                };
                removeCell.appendChild(removeButton);

                // Add the row to the table
                totalPrice += itemTotal;  // Add item total to the overall total
            
        }
    }
    
        // Append the order table to the summary section
        orderSummary.appendChild(orderTable);
    
        // Update total price after adding items
        totalPriceDisplay.textContent = totalPrice.toFixed(2); // Display the updated total price
    }

    // Reveal the order section and total price row function
    function toggleOrderSection(Show){
    const elements = document.getElementsByClassName('order-section');
    for (let i = 0; i < elements.length; i++) {
        elements[i].style.display = 'table-row';
        }
    document.getElementById('total-price-row').style.display = 'table-row';  
    }

    // Function to update the total price dynamically
    function updateTotalPrice() {
        let totalPrice = 0;
        for (let i = 1; i <= 14; i++) {
            if (quantities[i] > 0) {
                totalPrice += itemPrices[i] * quantities[i];
            }
        }
        for(let i = 15; i <=26; i++){
            if (quantities[i]>0) {
                totalPrice += radioPricesConfirm * quantities[i];
            }
        }
        const totalPriceDisplay = document.getElementById('total-price');
        totalPriceDisplay.textContent = totalPrice.toFixed(2); // Update the total price
    }

    function regularMain() {      
        for (let i = 1; i <= 6; i++) {
            const regularRadio = document.getElementById(`regular${i}`);
            const largeRadio = document.getElementById(`large${i}`);
            const button = document.getElementById(`addToOrder${14+i}`);
            
                // If both unchecked, button disabled
                if (!regularRadio.checked && !largeRadio.checked) {
                    button.disabled = true;
                } else {
                    // If either checked (but not both), button enabled
                    button.disabled = false;
                    if (regularRadio.checked) {
                        radioPricesConfirm[i] = radioPrices[i];
                    }
                    else {
                        radioPricesConfirm[i] = radioPrices[i + 6];
                    }
                }
        }
    }

    function hotCold() {      
        for (let i = 1; i <= 6; i++) {
            const hotRadio = document.getElementById(`hot${i}`);
            const coldRadio = document.getElementById(`cold${i}`);
            const button = document.getElementById(`addToOrder${20+i}`);

                // If both unchecked, button disabled
                if (!hotRadio.checked && !coldRadio.checked) {
                    button.disabled = true;
                } else {
                    // If either checked (but not both), button enabled
                    button.disabled = false;
                    if (hotRadio.checked) {
                        radioPricesConfirm[i + 6] = radioPrices[i + 12];
                    }
                    else {
                        radioPricesConfirm[i + 6] = radioPrices[i + 18];
                    }
                }
        }
    }
    // Add event listeners to the radio buttons once the DOM is fully loaded

    // Attach event listeners to all radio buttons for the "Hot" and "Cold" choices
    document.querySelectorAll('input[type="radio"]').forEach((radio) => {
        radio.addEventListener('change', hotCold); // Trigger hotCold when any radio button is changed
    });

    // Call hotCold initially to set the correct state of the buttons
    hotCold();

    document.querySelectorAll('input[type="radio"]').forEach((radio) => {
        radio.addEventListener('change', regularMain); // Trigger regularMain when any radio button is changed
    });

    // Call regularMain initially to set the correct state of the buttons
    regularMain();

});




