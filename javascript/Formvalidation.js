function validateform() {
    var first = document.forms["register"]["FName"].value;
    var last = document.forms["register"]["SNAME"].value;
    var mail = document.forms["register"]["email"].value;
    var user = document.forms["register"]["uname"].value;
    var create = document.forms["register"]["Cpass"].value;
    var passc = document.forms["register"]["pass"].value;

    if (first == "") {
        alert("Please Fill First Name");
    } else if (last == "") {
        alert("Please Fill Last Name");
    } else if (mail == "") {
        alert("Please Fill Email");
    } else if (user == "") {
        alert("Please Create A Username");
    } else if (create == "") {
        alert("Please Create A password");
    } else if (passc == "") {
        alert("Please Confirm Your password");
    } else {
        alert("Thank You For Joining Us");
    }
}

function Formvalidate() {
    var Username = document.forms["login"]["username"].value;
    var Passcode = document.forms["login"]["psw"].value;

    if (Username == "") {
        alert("Please Fill Username");
    } else if (Passcode == "") {
        alert("Please Fill Password");
    } else {
        alert("Logged In");
    }
}
