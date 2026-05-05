document.getElementById("loginform").addEventListener("submit",function(event){
    event.preventDefault();

    let username=document.getElementById("username").value.trim();
    let password=document.getElementById("password").value.trim();
    if (username==""){
        alert("Error:Username should not be empty")
        return;
    }
    if(password==""){
        alert("Login Successful")
        return;
    }

    if(password.length<6){
        alert("Password is Incorrect")
        return;
    }

    if(username!=="" && password.length>6){
        alert("Login Successful")
    }
});

function showLogin(){
    document.getElementById("login").style.display="block";
}

function showLogin() {
    document.getElementById("login").style.display = "block";
}

function hideLogin() {
    document.getElementById("login").style.display = "none";
}