// Select the ul using querySelector
const itemList = document.querySelector('#itemList');
const addItemBtn = document.querySelector('#addItemBtn');

addItemBtn.addEventListener('click', function() {
    // Create a new li element
    const newItem = document.createElement('li');
    newItem.textContent = 'New Item';

    // Determine the sequence number (current number of children + 1)
    const sequenceNumber = itemList.children.length + 1;

    // Apply styling based on odd/even sequence number
    if (sequenceNumber % 2 !== 0) {
        // Odd: bold font & blue color
        newItem.style.fontWeight = 'bold';
        newItem.style.color = 'blue';
    } else {
        // Even: italic font & red color
        newItem.style.fontStyle = 'italic';
        newItem.style.color = 'red';
    }

    // Append the new li to the ul
    itemList.appendChild(newItem);
});