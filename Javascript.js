//ensure DOMcontent is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Object to store quantity values for each item
    var quantities = {};
    var radioQuantities = {};
    // Define prices for each item (example for 26 items)
    const itemPrices = {
        //starters (distinct)
        1: 7.00,
        2: 6.00,
        3: 8.00,
        4: 6.00,
        //main (regular/large)
        5: 10.00,
        6: 12.00,
        7: 11.00,
        8: 13.00,
        9: 13.50,
        10: 11.50,
        //sides (distinct)
        11: 4.00,
        12: 4.50,
        13: 3.50,
        14: 4.50,
        //specials (distinct)
        15: 20.00,
        16: 16.00,
        //drinks (hot/cold)
        17: 0.00,
        18: 0.00,
        19: 0.00,
        20: 0.00,
        21: 0.00,
        22: 0.00,
        //deserts (distinct)
        23: 13.00,
        24: 10.00,
        25: 11.50,
        26: 10.00,
        //promotions
        27: 7.00,
        28: 7.00,
        29: 7.00,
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
        //drinks (choice)
        17: 'D001: Matcha Fusion',
        18: 'D002: Berry Hibiscus Delight',
        19: 'D003: Spiced Chai Bliss',
        20: 'D004: Coconut Choco Bliss',
        21: 'D005: Peach Green Tea',
        22: 'D006: Strawberry Matcha Latte',
        //deserts (distinct)
        23: 'DE001: Chocolate Lava Cake',
        24: 'DE002: Mango Sticky Rice',
        25: 'DE003: Pineapple Upside-Down Cake',
        26: 'DE004: Churros',
        //promotions(distinct)
        27: 'P001: DOUBLE BEAST',
        28: 'P002: GOLDEN SHOWER MEAL',
        29: 'P003: MCSIGMA SPECIAL',

    };

    const radioNames = {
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
        13: 'D001: Matcha Fusion',
        14: 'D002: Berry Hibiscus Delight',
        15: 'D003: Spiced Chai Bliss',
        16: 'D004: Coconut Choco Bliss',
        17: 'D005: Peach Green Tea',
        18: 'D006: Strawberry Matcha Latte',
        //drink cold
        19: 'D001: Matcha Fusion',
        20: 'D002: Berry Hibiscus Delight',
        21: 'D003: Spiced Chai Bliss',
        22: 'D004: Coconut Choco Bliss',
        23: 'D005: Peach Green Tea',
        24: 'D006: Strawberry Matcha Latte',
    }
    
    let isAdd=false;
    // Loop through the "Add to Order" buttons (1 to 29)
    for (let i = 1; i <= 29; i++) {
        const addButton = document.getElementById(`addToOrder${i}`);
        const quantityBox = document.getElementById(`quantity-box${i}`);

        // Initialize the quantity in the quantities object
        quantities[i] = parseInt(quantityBox.value);

        // Add event listener for the "Add to Order" button
        addButton.addEventListener('click', () => {
        
        if (!(i>26)) {
        let currentValue = parseInt(quantityBox.value);
        quantityBox.value = currentValue + 1;  // Increment quantity
        quantities[i] = currentValue + 1;     // Update the quantities object
        // Show a pop-up message stating order has been added
        isAdd=true;
        popUp(isAdd);
        } else {
            let currentValue = parseInt(quantityBox.value);
            if (currentValue === 1){
                alert("Promotional items are one-time purchases only!")
            } else {
                currentValue = Math.min(currentValue + 1, 1);
                quantityBox.value = currentValue;
                quantities[i] = currentValue;
                // Show a pop-up message stating order has been added
                isAdd=true;
                popUp(isAdd);
            }
        }
        hotColdCheck();
        // Update the order summary immediately
        addToOrder();  // Rebuild the order table with the latest quantities
        hotColdUnCheck();
        updateTotalPrice();

        });
    }
    
    // Function to add items to the order and calculate the price
    function addToOrder() {
        
        const orderSummary = document.getElementById('order-summary');
        
        const checkoutOrder = document.getElementById('checkoutOrder');
        checkoutOrder.disabled = false;

        // Clear the order summary before adding new items
        orderSummary.innerHTML = '';  // Remove previous table
        
        // Reveal the order section and total price row
        toggleOrderSection(true);
    
        // Create a single table for the order summary
        const orderTable = document.createElement("table");
        orderTable.id = 'oTable';
        orderTable.style.backgroundColor = "#FFF0B5";
        orderTable.style.borderRadius = "5px";
        orderTable.style.fontFamily = "'Poppins' ,sans-serif";
        orderTable.style.fontSize = "16px"
        const tBody = orderTable.createTBody(); // Create a single tbody for the whole table
        let isRadio = false;

        const seenItems = new Set();  // To keep track of items we've already processed

        // Loop through the quantities object and add items with quantity > 0 to the order
        for (let i = 1; i <= 29; i++) {
            if(i>=17 && i<=22) {
                isRadio = true;
                if (quantities[i] > 0) {
                    for (const key in radioQuantities) {
                        if (radioQuantities[key] > 0) {

                            const itemName = itemNames[key];
                            const itemKey = `${itemName}-${radioQuantities[key]}`;

                            if (!seenItems.has(itemKey)){
                                
                                buildRow(isRadio, i, tBody, key)

                                // Mark this item as processed
                                seenItems.add(itemKey);
                            }
                        }
                    } 
                }
            }
            else if (quantities[i] > 0) {
                isRadio = false;
                key = null;
                buildRow(isRadio, i, tBody, key);   
            }
        }
    
        // Append the order table to the summary section
        orderSummary.appendChild(orderTable);
    
    }

    // Reveal the order section and total price row function
    function toggleOrderSection(Show) {
        if (Show){
            const elements = document.getElementsByClassName('orderSection');
            for (let i = 0; i < elements.length; i++) {
                elements[i].style.display = 'table-row';
            }
            document.getElementById('totalPriceRow').style.display = 'table-row';
            document.getElementById('modalOrderSection').style.display = 'table-row';  
        }
    }

    // Function to construct order table
    function buildRow(isRadio, i, tBody, key) {
        if (!isRadio) {
            console.log(i);
            
            var itemTotal = itemPrices[i] * quantities[i]; // Calculate item total

            // Create a row for the current item
            const row = tBody.insertRow();

            // Get the current number of rows in the table body
            const currentRowCount = tBody ? tBody.rows.length : 0;
            var cell0 = row.insertCell();
            cell0.style.width = '1px';
            cell0.id = `${i}-${currentRowCount}`; // button ID-currentRowCount
            console.log(cell0.id)
            
            // Insert item name 
            var cell1 = row.insertCell();
            cell1.style.textAlign = 'left';
            cell1.style.paddingLeft = '50px';
            cell1.textContent = itemNames[i];
        
            // Insert item quantity
            var cell2 = row.insertCell();
            cell2.style.paddingLeft = '55px';
            cell2.textContent = "x" + quantities[i];

            // Insert individual item total
            var cell3 = row.insertCell();
            cell3.style.paddingLeft = '15px';
            cell3.textContent = itemTotal.toFixed(2);

            // Insert "remove" button in the last cell
            removeButton(row, i, itemTotal, cell0, cell1, cell2, cell3, currentRowCount);
        
        } else {
            console.log(i);

            var itemTotal = itemPrices[key] * radioQuantities[key]; // Calculate total for this item
            
            const row = tBody.insertRow();

            // Get the current number of rows in the table body
            const currentRowCount = tBody ? tBody.rows.length : 0;
            var cell0 = row.insertCell();
            cell0.style.width = '1px';
            cell0.id = `${i}-${currentRowCount}`; // button ID-currentRowCount

            // Insert item name
            var cell1 = row.insertCell();
            cell1.style.textAlign = 'left';
            cell1.style.paddingLeft = '50px';
            cell1.textContent = `${itemNames[key]}`;
            
            // Insert item row
            var cell2 = row.insertCell();
            cell2.style.paddingLeft = '55px';
            cell2.textContent = `x${radioQuantities[key]}`;

            // Insert item total price
            var cell3 = row.insertCell();
            cell3.style.paddingLeft = '15px';
            cell3.textContent = `${itemTotal.toFixed(2)}`;

            // Insert remove button
            removeButton1(row, key, itemTotal, cell0, cell1, cell2, cell3, currentRowCount);

        }
    }

    // function to remove whole table
    function clearTable() {
        document.addEventListener('click', (event) => {
            if (event.target && event.target.id === 'clearTable') {
                var table = document.getElementById('oTable');
                if (table) {
                    table.parentNode.removeChild(table);
                    for (let i = 1; i <= 29; i++) {
                        // Empty quantities
                        quantities[i] = 0;
                        document.getElementById(`quantity-box${i}`).value = 0; // Update the quantity box    
                    }
                    for (const key in radioQuantities) {
                        radioQuantities[key] = 0; // Update the radio quantity values 
                    }
                    alert("Order Cleared!")
                    updateTotalPrice()
                }
            }
        });
    }
    //Initialize clearTable()
    clearTable()

    // function to build remove button on table cell
    function removeButton(row, i, itemTotal, cell0, cell1, cell2, cell3, currentRowCount) {
        var removeCell = row.insertCell();
        var removeButton = document.createElement("button");

        removeButton.textContent = "X";
        removeButton.style.color = "red";
        removeButton.classList.add("remove-button");
        removeCell.appendChild(removeButton);

        let setId = parseInt(cell0.id.split('-')[0]);
        removeCell.id = setId;

        removeButton.onclick = () => {
            popUp();
            refId = removeCell.id;

            quantities[refId] = Math.max(0, quantities[refId] - 1); // Decrement quantity but not below 0
            document.getElementById(`quantity-box${refId}`).value = quantities[refId]; // Update the quantity box
            if (quantities[i] === 0) {
                row.remove(); // Remove the row if quantity is 0
                const table = document.getElementById('oTable');
                    if (table.rows.length === 0) {
                        table.parentNode.removeChild(table);
                    }
            } else{
                itemTotal -= itemPrices[i];

                cell0.style.width = '1px';
                cell0.id = `${refId}-${currentRowCount}`;

                cell1.style.textAlign = 'left';
                cell1.style.paddingLeft = '50px';
                cell1.textContent = itemNames[i];

                cell2.style.paddingLeft = '55px';
                cell2.textContent = "x" + quantities[i];

                cell3.style.paddingLeft = '15px';
                cell3.textContent = itemTotal.toFixed(2);
            }
            updateTotalPrice(); // Recalculate the total price
        };
    }


    // Function to delete order row or decrement order quantity if order > 0.
    function removeButton1(row, key, itemTotal, cell0, cell1, cell2, cell3, currentRowCount) {
        var removeCell = row.insertCell();
        var removeButton1 = document.createElement("button");

        removeButton1.textContent = "X";
        removeButton1.style.color = "red";
        removeButton1.classList.add("remove-button");
        removeCell.appendChild(removeButton1);
    
        let setId = parseInt(cell0.id.split('-')[0]);
        removeCell.id = setId;

        removeButton1.onclick = () => {
            popUp();
            refId = parseInt(removeCell.id);

            for (let i = 1; i<=6; i++) {
            // Check if it's a hot or cold drink and decrement the corresponding quantity
                document.getElementById(`quantity-box${16+i}`).value = quantities[16+i]; // Update the quantity box 
                quantities[16+i] = Math.max(0, quantities[16+i] - 1); // Decrement quantity but not below 0
                            
            };
            if (key.startsWith("hot")) {
                radioQuantities[key] = Math.max(0, radioQuantities[key] - 1);
                if (radioQuantities[key] === 0) {
                    row.remove(); // Remove the row if quantity becomes 0
                    const table = document.getElementById('oTable');
                    if (table.rows.length === 0) {
                        table.parentNode.removeChild(table);
                    }
                } else {
                    itemTotal = radioQuantities[key] * itemPrices[key]; 
                    
                    cell0.style.width = '1px';
                    cell0.id = `${refId}-${currentRowCount}`;
                    
                    cell1.style.textAlign = 'left';
                    cell1.style.paddingLeft = '50px';
                    cell1.textContent = `${itemNames[key]}`;

                    cell2.style.paddingLeft = '55px';
                    cell2.textContent = `x${radioQuantities[key]}`;

                    cell3.style.paddingLeft = '15px';
                    cell3.textContent = `${itemTotal.toFixed(2)}`;
                }
            } else if (key.startsWith("cold")) {
                radioQuantities[key] = Math.max(0, radioQuantities[key] - 1);
                if (radioQuantities[key] === 0) {
                    row.remove(); // Remove the row if quantity becomes 0
                    const table = document.getElementById('oTable');
                    if (table.rows.length === 0) {
                        table.parentNode.removeChild(table);
                    }
                } else {
                    itemTotal = radioQuantities[key] * itemPrices[key];

                    cell0.style.width = '1px';
                    cell0.id = `${refId}-${currentRowCount}`;

                    cell1.style.textAlign = 'left';
                    cell1.style.paddingLeft = '50px';
                    cell1.textContent = `${itemNames[key]}`;

                    cell2.style.paddingLeft = '55px';
                    cell2.textContent = `x${radioQuantities[key]}`;

                    cell3.style.paddingLeft = '15px';
                    cell3.textContent = `${itemTotal.toFixed(2)}`;
                }
            }



            
    
            // Update the total price after changes
            updateTotalPrice();
        };
    };

    // Function to update the total price dynamically
    function updateTotalPrice() {
        const table = document.getElementById('oTable');
        let totalPrice = 0;
        if (table) {
            for (let rowIndex = 0; rowIndex < table.rows.length; rowIndex++){
                const row = table.rows[rowIndex];
                if (row.cells.length > 2) {
                    let priceFloat = parseFloat(row.cells[3].textContent)
                    totalPrice += priceFloat;
                }    
            }
        }
        
        const totalPriceDisplay = document.getElementById('total-price');
        totalPriceDisplay.textContent = totalPrice.toFixed(2); // Update the total price
    }
    
    // Promotions select/deselect
    function promoAtF(){
        for (let i = 1; i<=3; i++) {
            promoId = document.getElementById(`promo${i}`)
            
            promoId.addEventListener("click", function() {
                initPromoModal(i)
            });
        }
    }

    promoAtF()

    let lastPopupPosition = 20;  // Variable to track the last popup's bottom position
    let isAnyPopupVisible = false;  // To track if there are any popups on the screen

    function popUp(isAdd) {
        // Create a new div for the popup
        const popUp = document.createElement("div");
        popUp.classList.add("popUpStyle");

        // Set the message inside the new popup
        if (isAdd) {
            popUp.style.fontFamily = "'Poppins', sans-serif";
            popUp.textContent = "Order Added!";
        } else {
            popUp.style.fontFamily = "'Poppins', sans-serif";
            popUp.textContent = "Order Removed!";
        }

        // Select the container (e.g., a div with class or id 'popUpContainer')
        const popUpContainer = document.getElementById('popUpContainer');

        // Add the new popup to the container
        popUpContainer.appendChild(popUp);

        // Use a small delay to make sure the popup is added before applying styles
        setTimeout(function() {
            // Check if there's any popup already visible
            if (!isAnyPopupVisible) {
                // If no popups are visible, reset to the top position (e.g., 20px)
                popUp.style.top = `20px`;
                lastPopupPosition = 20;
                isAnyPopupVisible = true;  // Mark that a popup is now visible
            } else {
                // If there are popups, set this one slightly below the last one
                popUp.style.top = `${lastPopupPosition}px`;
            }

            // Update the lastPopupPosition after the popup has been positioned
            lastPopupPosition += popUp.offsetHeight + 10; // 10px gap after each popup

            // Make the popup visible by changing display to block
            popUp.style.display = "block";

            // After 1 second, slide the popup out of view
            setTimeout(function() {
                popUp.style.top = "-100px";  // Move the popup above the screen
            }, 1000);  // Slide after 1 second

            // Hide the popup completely after the slide is done
            setTimeout(function() {
                popUp.style.display = "none";
                // Remove the popup from the container completely
                popUpContainer.removeChild(popUp);

                // Check if no popups are left in the container
                if (popUpContainer.children.length === 0) {
                    isAnyPopupVisible = false;  // Reset when there are no more popups
                }
            }, 2000);  // Hide after 2 seconds (1 second for visibility, 1 second for sliding)
        }, 0); // Delay the animation a little bit to ensure the popup is added
    }

    // --------Promo Modal Section---------
    function initPromoModal(i) {
        // Get the modal
        const modal = document.getElementById(`promoModal${i}`);
        // Get the <span> element that closes the modal
        const closePromoBtn = document.getElementById(`closePromoBtn${i}`);
        modal.style.display = "block";
        // When the user clicks on <span> (x), close the modal
        closePromoBtn.onclick = function() {
            modal.style.display = "none";
        }
        // When the user clicks anywhere outside of the modal, close it
        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }

    orderCount = 0;
    // --------Order Modal Section---------
    function initOrderModal() {
        // Get the modal
        const modal = document.getElementById('confirmModal');
        // Get the button that opens the modal
        const checkoutOrder = document.getElementById('checkoutOrder');
        // Get the <span> element that closes the modal
        const closeBtn = document.getElementById('closeBtn');

        // Get the confirm order button
        const confirmOrder = document.getElementById('confirmOrder');
        // Get tooltip Id
        var orderTooltip = document.getElementById("orderTooltip");
        
        // Function to show tooltip when button is disabled and hovered
        confirmOrder.addEventListener('mouseenter', (e) => {
            if (confirmOrder.disabled) {
                const buttonRect = confirmOrder.getBoundingClientRect();
                // Calculate the position where the tooltip should appear
                const tooltipX = e.clientX - buttonRect.left; // X relative to the button
                const tooltipY = e.clientY - buttonRect.top;  // Y relative to the button
    
                orderTooltip.style.left = `${tooltipX + 10}px`; // Add some offset for better positioning
                orderTooltip.style.top = `${tooltipY + 10}px`; // Add some offset for better positioning
                orderTooltip.style.opacity = '1'; // Fade in the tooltip
                orderTooltip.style.visibility = 'visible'; // Make the tooltip visible
            }
        });

        // Function to hide tooltip when mouse leaves the button
        confirmOrder.addEventListener('mouseleave', () => {
            orderTooltip.style.opacity = '0'; // Fade out the tooltip
            orderTooltip.style.visibility = 'hidden'; // Hide the tooltip
        });

        // Function to handle button enable/disable state changes
        confirmOrder.addEventListener('change', () => {
            if (!confirmOrder.disabled) {
                orderTooltip.style.visibility = 'hidden'; // Ensure tooltip is hidden when button is not disabled
                orderTooltip.style.opacity = '0'; // Ensure opacity is 0 when hidden
            }
        });
            

        // When the user clicks the button, open the modal
        checkoutOrder.onclick = function() {

            // Get order table
            const table = document.getElementById('oTable');
            checkoutOrder.disabled = true;
            if (table) {
                console.log(table)
                checkoutOrder.disabled = false;
                modal.style.display = "block";
                copyTableToModal()
                getTotal()
            } else {
                console.log(table)
                alert("No orders made!")
                checkoutOrder.disabled = true;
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

        //Whenthe user clicks on confirmOrder, the order is finalized
        confirmOrder.onclick = function() {
            const table = document.getElementById('oTable')
            
            if (table.rows[0] != null) {
                // Alert the user that order has submitted
                alert("Order Submitted!");
                // Reset orders
                table.parentNode.removeChild(table);
                for (let i = 1; i <= 29; i++) {
                    // Empty quantities
                    quantities[i] = 0;
                    document.getElementById(`quantity-box${i}`).value = 0; // Update the quantity box    
                }
                for (const key in radioQuantities) {
                    radioQuantities[key] = 0; // Update the radio quantity values 
                }
                modal.style.display = "none";
                updateTotalPrice() // Reset total price
            } else {
                alert("No Orders Taken Yet!")
            }
        }
    }

    // Update confirm modal total price
    function getTotal(){
        let totalPrice = document.getElementById('total-price').textContent;
        document.getElementById('getTotal').textContent = totalPrice;
    }

    // Function to copy table data into the modal
    function copyTableToModal(){
        const originalTable = document.getElementById('oTable');
        const modalTable = document.getElementById('modalTable').getElementsByTagName('tbody')[0];

        // Clear the modal table body before copying
        modalTable.innerHTML = '';
        modalTable.style.fontFamily = "'Poppins', sans-serif";

        // if table exist
        if (originalTable) {

            // Loop through rows in the original table
            for (let i = 0; i < originalTable.rows.length; i++) {
                const row = originalTable.rows[i];
                
                const newRow = modalTable.insertRow();
                
                for (let j = 1; j < (row.cells.length - 1); j++) {
                    const newCell = newRow.insertCell();
                    newCell.textContent = row.cells[j].textContent;
                    if (j === 1){
                        // newCell.style.textAlign = 'left';
                        // newCell.style.paddingLeft = '50px';
                        newCell.classList.add('order-modal-td'); //for css access
                    }
                    newCell.style.color = 'white';
                }
            }
        }
    }

    // toggle hot and cold
    function hotCold() {
        for (let i = 1; i <= 6; i++) {
            const hotRadio = document.getElementById(`hot${i}`);
            const coldRadio = document.getElementById(`cold${i}`);
            const button = document.getElementById(`addToOrder${16 + i}`);
            
            if (!hotRadio.checked && !coldRadio.checked) {
                button.disabled = true;
            } else {
                button.disabled = false;
            }
        }
    }
    
    // check toggle status and add correct quantity
    function hotColdCheck() {
        for (let i = 1; i <= 6; i++) {
            const hotRadio = document.getElementById(`hot${i}`);
            const coldRadio = document.getElementById(`cold${i}`);
            
            if (hotRadio.checked) {
                const key = `hot${i}`;
                itemPrices[key] = radioPrices[i + 12];
                itemNames[key] = `${radioNames[i + 12]} (Hot)`;
                radioQuantities[key] = (radioQuantities[key] || 0) + 1;
            }
    
            if (coldRadio.checked) {
                const key = `cold${i}`;
                itemPrices[key] = radioPrices[i + 18];
                itemNames[key] = `${radioNames[i + 18]} (Cold)`;
                radioQuantities[key] = (radioQuantities[key] || 0) + 1;
            }
        }
    }

    // uncheck other radio button if second radio button is checked
    function hotColdUnCheck() {
        for (let i = 1; i <= 6; i++) {
            const hotRadio = document.getElementById(`hot${i}`);
            const coldRadio = document.getElementById(`cold${i}`);

            hotRadio.checked = false;
            coldRadio.checked = false;
            hotCold();
        }
    }

    document.querySelectorAll('input[type="radio"]').forEach((radio) => {
        radio.addEventListener('change', hotCold); // Trigger hotCold when any radio button is changed
    });

    // Call hotCold initially to set the correct state of the buttons
    hotCold();

    // Initialize the order modal functionality
    initOrderModal();
      


});

// Dine In/Takeaway
document.addEventListener('DOMContentLoaded', function() {
    // Function to handle button clicks
    function handleButtonClick(event) {
        console.log('Button clicked:', event.target);
        event.target.classList.toggle('active'); // Toggle 'active' class

        if (event.target.id === 'takeDine1') {
            document.getElementById('takeDine2').classList.remove('active');
        } else {
            document.getElementById('takeDine1').classList.remove('active');
        }

        manageButtonState(); // Manage the disabled state of the buttons
    }

    // Function to manage button states
    function manageButtonState() {
        const takeDine1 = document.getElementById('takeDine1');
        const takeDine2 = document.getElementById('takeDine2');
        const confirmOrder = document.getElementById('confirmOrder')
        
        // If Take Away button is active, disable Dine In button
        if (takeDine1.classList.contains('active') || takeDine2.classList.contains('active')) {
            confirmOrder.disabled = false;
        } else {
            confirmOrder.disabled = true;
        }
    }

    manageButtonState();

    // Get buttons
    const takeDine1 = document.getElementById('takeDine1');
    const takeDine2 = document.getElementById('takeDine2');
    
    console.log(takeDine1, takeDine2); // Check if buttons are found

    // Add event listeners for the buttons
    if (takeDine1 && takeDine2) {
        takeDine1.addEventListener('click', handleButtonClick);
        takeDine2.addEventListener('click', handleButtonClick);
    } else {
        console.error("Buttons not found!");
    }



// Gabriel's snippet
updateUsername();

function updateUsername(event) {
    // Get username from localStorage after login successful
    const username = localStorage.getItem('username');

    // Display the username if available
    if (username) {
        document.getElementById('login-icon-username').textContent = `${username}`;
        document.getElementById('order-confirm-username').textContent = `${username}.`;

        // Update dropdown options
        document.getElementById('submenu-link1').setAttribute('href', '#');
        document.getElementById('submenu-link1').textContent = `Accounts`;
        document.getElementById('submenu-link2').setAttribute('href', '#');
        document.getElementById('submenu-link2').textContent = `Logout`;

        // Add the event listener to the logout link
        document.getElementById('submenu-link2').addEventListener('click', logoutHandler); // Add logout handler

    } else {
        // Set to default guest when no username
        document.getElementById('login-icon-username').textContent = `Guest`;
        document.getElementById('order-confirm-username').textContent = `Guest`;

        // Update dropdown options
        document.getElementById('submenu-link1').setAttribute('href', '#');
        document.getElementById('submenu-link1').textContent = `Signup`;
        document.getElementById('submenu-link2').setAttribute('href', 'Login.html');
        document.getElementById('submenu-link2').textContent = `Login`;

        // Add the event listener to the login link (if needed)
        document.getElementById('submenu-link2').removeEventListener('click', logoutHandler); // Ensure no logout handler
    }
}

function logoutHandler(event) {
    event.preventDefault(); // Prevent navigation for logout
    localStorage.removeItem('username');
    updateUsername(); // Update the UI after logout
}


// Updated everytime u select it
// We assign before the function the values for hot cold
// check w3hich option, then update a quantity local for the the x3,x2 

});