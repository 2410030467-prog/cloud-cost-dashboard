function signup()
{
    let user =
    document.getElementById("newUser").value;

    let pass =
    document.getElementById("newPass").value;

    localStorage.setItem("user",user);
    localStorage.setItem("pass",pass);

    alert("Account Created");

    window.location.href="login.html";
}

function login()
{
    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    let savedUser =
    localStorage.getItem("user");

    let savedPass =
    localStorage.getItem("pass");

    if(username==savedUser &&
       password==savedPass)
    {
        localStorage.setItem(
        "currentUser",
        username);

        window.location.href=
        "dashboard.html";
    }
    else
    {
        alert("Invalid Login");
    }
}

function calculateCost()
{
    let vm =
    Number(document.getElementById("vm").value);

    let storage =
    Number(document.getElementById("storage").value);

    let database =
    Number(document.getElementById("database").value);

    let total =
    vm + storage + database;

    document.getElementById("cost").innerHTML =
    "$" + total;

    let tips = "";

    if(vm > 500)
        tips += "Reduce idle virtual machines.<br>";

    if(storage > 500)
        tips += "Delete unused storage.<br>";

    if(database > 500)
        tips += "Optimize database resources.<br>";

    if(tips=="")
        tips = "Excellent resource optimization!";

    document.getElementById("tips").innerHTML =
    tips;
}

function logout()
{
    window.location.href =
    "login.html";
}

window.onload = function()
{
    let welcome =
    document.getElementById("welcome");

    if(welcome)
    {
        welcome.innerHTML =
        "Welcome, " +
        localStorage.getItem("currentUser");
    }
}

