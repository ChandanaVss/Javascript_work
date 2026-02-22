let erroru = document.getElementById('erroru')
let errorp = document.getElementById('errorp')
let errorem = document.getElementById('errorem')
let errorph = document.getElementById('errorph')
let erroran = document.getElementById('erroran')
let errorpn = document.getElementById('errorpn')

let namePattern = /^[A-Z][a-z]{3,9}[0-9]{0,}$/;
let passPattern = /^[A-Z][a-z@#$%^&*]{3,8}[0-9]{1,}$/;
let mobilePattern = /^[6-9][0-9]{9}$/;
let adharPattern = /^[0-9]{4} [0-9]{4} [0-9]{4}$/;
let panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
let mailPattern = /^[A-Za-z0-9!@#$%^&*]+@[A-Za-z0-9%^&*#]+\.[A-Za-z]{2,}$/

function valid() {
    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;
    let email = document.getElementById('email').value;
    let Phone = document.getElementById('Phone').value;
    let aadhar = document.getElementById('aadhar').value;
    let pan = document.getElementById('pan').value;
    let isvalid = true

    if (!namePattern.test(username)) {
        erroru.innerText = "please give valid username";
        erroru.style.color = "red";
        isvalid = false;
    }
    else {
        erroru.innerText = " ";
    }

    if (!passPattern.test(password)) {
        errorp.innerText = "please give valid password";
        errorp.style.color = "red";
        isvalid = false;
    }
    else {
        errorp.innerText = "";
    }

    if (!mailPattern.test(email)) {
        errorem.innerText = "please give valid email";
        errorem.style.color = "red";
        isvalid = false;
    }
    else {
        errorem.innerText = "";
    }

    if (!mobilePattern.test(Phone)) {
        errorph.innerText = "please give valid mobileno";
        errorph.style.color = "red";
        isvalid = false;
    }
    else {
        errorph.innerText = "";
    }

    if (!adharPattern.test(aadhar)) {
        erroran.innerText = "please give valid adhar";
        erroran.style.color = "red";
        isvalid = false;
    }
    else {
        erroran.innerText = "";
    }

    if (!panPattern.test(pan)) {
        errorpn.innerText = "please give valid pancard";
        errorpn.style.color = "red";
        isvalid = false;
    }
    else {
        errorpn.innerText = "";
    }

    if (isvalid) {
        alert("success")
    }

    return isvalid;

}



// if (username.trim() === "" || password.trim() === "" || email.trim() === "" || Phone.trim() === "" || aadhar.trim() === "" || pan.trim() === "") {
//     alert("please enter valid details")
//     return false;
// }
// else {
//     alert("sucessfully registered")
//     return true;
// }