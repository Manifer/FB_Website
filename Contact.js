//function to check for white space dont ask me how it works idk
function hasWhiteSpace(s) { 
    return s.indexOf(' ') >= 0;
}

// function to check for symbols in the string
function hasSymbols(s) {
    // Regular expression to match symbols
    const symbolRegex = /[^a-zA-Z0-9\s_-]/;
    return symbolRegex.test(s);
}
// Also a function to check for symbols in the string for email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


function removeFirstNameError(){
    const firstnameError = document.getElementById('firstname-error');
    firstnameError.textContent= '';
    document.forms[0].elements['name'].classList.remove('error');

}
function removeLastNameError(){
    const lastnameError = document.getElementById('lastname-error');
    lastnameError.textContent = '';
    document.forms[0].elements['last-name'].classList.remove('error');

}
function removeEmailError(){
    const emailError = document.getElementById('email-error');
    emailError.textContent = '';
    document.forms[0].elements['email'].classList.remove('error');

}function removeMessageError(){
    const messageError = document.getElementById('message-error');
    messageError.textContent = '';
    document.forms[0].elements['message'].classList.remove('error');

}



function validateForm(event){
    event.preventDefault();

    const firstname = document.forms[0].elements['name'].value;
    const lastname = document.forms[0].elements['last-name'].value;
    const email = document.forms[0].elements['email'].value;
    const message = document.forms[0].elements['message'].value;


    const firstnameError = document.getElementById('firstname-error');
    const lastnameError = document.getElementById('lastname-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    
    removeEmailError();
    removeFirstNameError();
    removeLastNameError();

    let isValid = true;


    if(!firstname){
        firstnameError.textContent = "First name cannot be empty";
        document.forms[0].elements['name'].classList.add('error');
        isValid = false;
    } else if(hasSymbols(firstname)){
        firstnameError.textContent = "Names cannot have symbols"
        document.forms[0].elements['name'].classList.add('error')
        isValid = false;
    } 

    if(!lastname){
        lastnameError.textContent = "Last name cannot be empty";
        document.forms[0].elements['last-name'].classList.add('error');
        isValid = false;
    } else if(hasSymbols(lastname)){
        lastnameError.textContent = "Names cannot have symbols"
        document.forms[0].elements['last-name'].classList.add('error')
        isValid = false;
    } 

    if (!email) {
        emailError.textContent = "Email cannot be empty";
        document.forms[0].elements['email'].classList.add('error');
        isValid = false;
    } else if (!isValidEmail(email) || hasWhiteSpace(email)) {
        emailError.textContent = "Please enter a valid email address";
        document.forms[0].elements['email'].classList.add('error');
        isValid = false;
    }

    if(!message){
        messageError.textContent = "Message cannot be empty";
        document.forms[0].elements['message'].classList.add('error');
        isValid = false;
    }

    if(isValid){
        window.alert("Submission successful! We will get back to you shortly...");
        document.forms[0].reset();
        window.location.href = 'Contact.html';

    }else{
        document.getElementById('firstname-error').addEventListener('click', removeFirstNameError)
        document.getElementById('lastname-error').addEventListener('click', removeLastNameError)
        document.getElementById('email-error').addEventListener('click', removeEmailError)
        document.getElementById('message-error').addEventListener('click', removeMessageError)        
    }
}


document.getElementById('contact-form').addEventListener('submit', validateForm);
