// Get references to the HTML elements
const dateButton = document.getElementById('dateBtn');
const displayPara = document.getElementById('demo');

// maka pa add a 'click' event listener to the button
dateButton.addEventListener('click', function() {
    // mo kuha sa current date/time
    const now = new Date();
    
    // Update sa paragraph text
    displayPara.innerHTML = now.toLocaleString();
    
    displayPara.style.color = "#0984e3";
    displayPara.style.fontWeight = "bold";
});