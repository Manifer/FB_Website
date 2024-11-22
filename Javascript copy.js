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
        orderTable.style.backgroundColor = "#FFF0B5";
        const tBody = orderTable.createTBody(); // Create a single tbody for the whole table
    
        // Loop through the quantities object and add items with quantity > 0 to the order
        for (let i = 1; i <= 26; i++) {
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
                removeButton(row, i, itemTotal, cell1, cell2);
                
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

    // Function to delete order row or decrement order quantity if order > 0.
    function removeButton(row, i, itemTotal, cell1, cell2) {
        var removeCell = row.insertCell();
        var removeButton = document.createElement("button");
        removeButton.textContent = "X";
        removeButton.style.color = "red";
        removeCell.appendChild(removeButton);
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
    }

    // Function to update the total price dynamically
    function updateTotalPrice() {
        let totalPrice = 0;
        for (let i = 1; i <= 26; i++) {
            if (quantities[i] > 0) {
                totalPrice += itemPrices[i] * quantities[i];
            }
        }
        const totalPriceDisplay = document.getElementById('total-price');
        totalPriceDisplay.textContent = totalPrice.toFixed(2); // Update the total price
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

