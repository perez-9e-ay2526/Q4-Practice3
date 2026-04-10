function showUserLevel(){
    var levelInput = Number(document.getElementById('userLevel').value);

    switch (levelInput) {
        case 1: 
            document.getElementById("showLevel").innerHTML="Level: Easy Mode";
            break;

        case 2: 
            document.getElementById("showLevel").innerHTML="Level: Normal Mode";
            break;
        
        case 3:
            document.getElementById("showLevel").innerHTML="Level: Difficult Mode";
            break;

        default:
            window.alert("Invalid Section Number");
    }
}