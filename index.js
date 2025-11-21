let good = localStorage.getItem('good');
let accExist = false;

if (good === 'true'){
    accExist = true;
}

console.log(accExist)

function logIn() {
    if (accExist == true){ 
        document.getElementById("popUp").setAttribute("style", "z-index:3");
        document.getElementById("popUpDiv").setAttribute("style", "z-index:3");
        let x = document.getElementById("loginMsg");
        x.innerHTML = 'SORRY BUT THE SERVER IS DOWN, LOG IN LATER.';
    }

    else if (accExist == false){
        console.log(2);
        document.getElementById("popUp").setAttribute("style", "z-index:3");
        document.getElementById("popUpDiv").setAttribute("style", "z-index:3");
    }
}

function goBack() {
    document.getElementById("popUp").setAttribute("style", "z-index:1");
    document.getElementById("popUpDiv").setAttribute("style", "z-index:1");
}

function goToRegister() {
    window.location.href = "register.html";
}
