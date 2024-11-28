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


function validateForm(event){   
    event.preventDefault();
    
    const username = document.forms[0].elements['username'].value;
    const password = document.forms[0].elements['userpass'].value;

    const usernameError = document.getElementById('username-error');
    const passwordError = document.getElementById('password-error');
    
    usernameError.textContent= '';
    passwordError.textContent = '';

    let isValid = true;

    if(!username){
        usernameError.textContent = "Username cannot be empty";
        document.forms[0].elements['username'].classList.add('error');
        isValid = false;
    } else if(hasWhiteSpace(username) || hasWhiteSpace(username)){
        usernameError.textContent = "Username cannot have spaces or symbols"
        document.forms[0].elements['username'].classList.add('error')
        isValid = false;
    }


    if(!password){
        passwordError.textContent = "Password cannot be empty";
        document.forms[0].elements['username'].classList.add('error');
        isValid = false;
    }else if(hasWhiteSpace(password) || hasWhiteSpace(password)){
        passwordError.textContent = "Username cannot have spaces or symbols";
        document.forms[0].elements['userpass'].classList.add('error');
        isValid = false;
    }


    if(isValid){
        window.alert("Form submitted succesfully!");
    }
}
    

document.getElementById('loginform').addEventListener('submit', validateForm)