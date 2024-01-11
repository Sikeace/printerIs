

function validateform() {
    var FNAME = document.forms["register"]["FName"].value;
    var SName = document.forms["register"]["SNAME"].value;
    var EMAIL = document.forms["register"]["email"].value;
    var UNAME = document.forms["register"]["uname"].value;
    var CPASS = document.forms["register"]["Cpass"].value;
    var PASS = document.forms["register"]["pass"].value;
    
if (FNAME == " "){
    alert("Please Fill First Name");
}
else if (SName == " "){
    alert("Please Fill Fast Name");
}
else if (EMAIL == " "){
    alert("Please Fill Email");
}
else if (UNAME == " "){
    alert("Please Create A Username");
}
else if (CPASS == " "){
    alert("Please Create A password");
}
else if (PASS == " "){
    alert("Please Confirm Your password");
}
else {
    alert("Thank You For Joining Us")
}



}
