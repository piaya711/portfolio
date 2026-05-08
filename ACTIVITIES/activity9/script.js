document.getElementById("promptBtn").addEventListener("click", function() {
    let message;
    let fullName = prompt("Full name :", "Enter full name here");

    // Check if the user cancelled or left it blank
    if (fullName == null || fullName.trim() == "") {
        message = "Please provide your name so I can send you a message!";
        document.getElementById("demo").style.color = "#d93025"; 
    } else {
        // Your custom supportive message
        message = "Hello, " + fullName + "! \n\n" + 
                  "How are you today? I hope you're doing good. " + 
                  "Please take good care of yourself. Don't push yourself too hard, " + 
                  "take a break if you're tired... You're doing great so far. " + 
                  "Keep going and don't ever give up. I do wish you the best!";
        
        document.getElementById("demo").style.color = "#188038"; 
    }

    document.getElementById("demo").innerHTML = message;
});