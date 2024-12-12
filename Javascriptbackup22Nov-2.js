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
        //main (regular price)
        5: 10.00,
        6: 11.00,
        7: 11.50,
        8: 10.00,
        9: 12.00,
        10: 11.00,
        //sides (distinct)
        11: 4.00,
        12: 4.50,
        13: 3.50,
        14: 4.50,
        //specials (distinct)
        15: 20.00,
        16: 16.00,
        //drinks (cold)
        17: 10.00,
        18: 11.00,
        19: 12.00,
        20: 8.00,
        21: 8.00,
        22: 11.00,
        //deserts (distinct)
        23: 13.00,
        24: 10.00,
        25: 11.50,
        26: 10.00,
    };
    
    // Define prices for each item (example for 26 items)
    const itemNames = {
        //starters (distinct)
        1: 'S001: Loaded Fries',
        2: 'S002: Fried Mozzarella Sticks',
        3: 'S003: Sizzle Nachos',
        4: 'S004: Crispy Veg Spring Rolls',
        //main (regular price)
        5: 'M001: Sizzling BBQ Ribs',
        6: 'M002: Sizzling Chicken Fajita Platter',
        7: 'M003: Grilled Halloumi & Veggies',
        8: 'M004: Korean Beef Bulgogi Bowl',
        9: 'M005: Jerk Chicken with Coconut Rice',
        10: 'M006: Kung Pao Chicken with Cashews',
        //sides (distinct)
        11: 'SE001: French Fries',
        12: 'SE002: Mashed Potatoes',
        13: 'SE003: Cucumber Yogurt Salad',
        14: 'SE004: Corn on the Cob',
        //specials (distinct)
        15: 'SP001: Sunway Sizzle Platter',
        16: 'SP002: Sunway Spice Infusion',
        //drinks (cold)
        17: 'D001: Matcha Fusion',
        18: 'D002: Berry Hibiscus Delight',
        19: 'D003: Spiced Chai Bliss',
        20: 'D004: Coconut Choco Bliss',
        21: 'D005: placeholder',
        22: 'D006: placeholder',
        //deserts (distinct)
        23: 'DE001: Chocolate Lava Cake',
        24: 'DE002: Mango Sticky Rice',
        25: 'DE003: Pineapple Upside-Down Cake',
        26: 'DE004: Churros',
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
    
                // Insert item name 
                var cell1 = row.insertCell();
                cell1.textContent = itemNames[i]
                
                // Insert item quantity
                var cell2 = row.insertCell();
                cell2.textContent = "x" + quantities[i];

                // Insert individual item total
                var cell3 = row.insertCell();
                cell3.textContent = "RM " + itemTotal;
    
                // Insert "remove" button in the last cell
                removeButton(row, i, itemTotal, cell1, cell2, cell3);
                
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
    function toggleOrderSection(Show) {
        if (Show){
            const elements = document.getElementsByClassName('orderSection');
            for (let i = 0; i < elements.length; i++) {
                elements[i].style.display = 'table-row';
            }
    document.getElementById('totalPriceRow').style.display = 'table-row';
    document.getElementById('modalSection').style.display = 'table-row';  
        }
    }

    // Function to delete order row or decrement order quantity if order > 0.
    function removeButton(row, i, itemTotal, cell1, cell2, cell3) {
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
                cell1.textContent = itemNames[i];
                cell2.textContent = "x" + quantities[i];
                cell3.textContent = "RM " + itemTotal;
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

                //temporarily commented for functionality
                // if (!hotRadio.checked && !coldRadio.checked) {
                //     button.disabled = true;
                // } else {
                //     button.disabled = false;
                // }
        }
    }
    // Add event listeners to the radio buttons once the DOM is fully loaded

    // Attach event listeners to all radio buttons for the "Hot" and "Cold" choices
    document.querySelectorAll('input[type="radio"]').forEach((radio) => {
        radio.addEventListener('change', enablebutton); // Trigger enablebutton when any radio button is changed
    });

    // Call enablebutton initially to set the correct state of the buttons
    enablebutton();

    
    // --------Order Modal Section---------
    function initModal() {
        // Get the modal
        const modal = document.getElementById('myModal');
      
        // Get the button that opens the modal
        const openModalBtn = document.getElementById('finalOrder');
      
        // Get the <span> element that closes the modal
        const closeBtn = document.getElementById('closeBtn');
      
        // When the user clicks the button, open the modal
        openModalBtn.onclick = function() {
          modal.style.display = "block";
        }
      
        // When the user clicks on <span> (x), close the modal
        closeBtn.onclick = function() {
          modal.style.display = "none";
        }
      
        // When the user clicks anywhere outside of the modal, close it
        window.onclick = function(event) {
          if (event.target == modal) {
            modal.style.display = "none";
          }
        }
      }
      
      // Initialize the modal functionality
      initModal();


});

