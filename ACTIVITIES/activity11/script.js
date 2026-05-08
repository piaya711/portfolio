// --- For Loop Logic ---
function runFor() {
    let num = document.getElementById("forNum").value;
    let text = document.getElementById("forText").value;
    let display = document.getElementById("forDisplay");
    let result = "";

    if (num === "" || text === "") return alert("Please fill both fields");

    for (let i = 1; i <= num; i++) {
        result += i + ". " + text + "\n";
    }
    display.innerText = result;
}

// --- While Loop Logic ---
function runWhile() {
    let num = document.getElementById("whileNum").value;
    let text = document.getElementById("whileText").value;
    let display = document.getElementById("whileDisplay");
    let result = "";
    
    if (num === "" || text === "") return alert("Please fill both fields");

    let i = 1;
    while (i <= num) {
        result += i + ". " + text + "\n";
        i++;
    }
    display.innerText = result;
}

// --- Do-While Loop Logic ---
function runDoWhile() {
    let num = document.getElementById("doNum").value;
    let text = document.getElementById("doText").value;
    let display = document.getElementById("doDisplay");
    let result = "";

    if (num === "" || text === "") return alert("Please fill both fields");

    let i = 1;
    do {
        result += i + ". " + text + "\n";
        i++;
    } while (i <= num);
    
    display.innerText = result;
}

// --- Clear Function ---
function clearBox(type) {
    // Clears the specific display and inputs based on the type passed
    document.getElementById(type + "Num").value = "";
    document.getElementById(type + "Text").value = "";
    document.getElementById(type + "Display").innerText = "";
}