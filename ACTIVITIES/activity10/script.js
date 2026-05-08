function calculate() {
    // Get values from inputs
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;

    // Convert strings to numbers and add them
    // Using Number() ensures it doesn't just stick the strings together
    let result = Number(n1) + Number(n2);

    // Display the result
    if (n1 === "" || n2 === "") {
        document.getElementById("sum").innerHTML = "Please enter both numbers";
        document.getElementById("sum").style.color = "#e74c3c";
    } else {
        document.getElementById("sum").innerHTML = "The sum is: " + result;
        document.getElementById("sum").style.color = "#2c3e50";
    }
}

function clearFields() {
    // This resets the result text when the clear button is pressed
    document.getElementById("sum").innerHTML = "Result will appear here";
    document.getElementById("sum").style.color = "#2c3e50";
}