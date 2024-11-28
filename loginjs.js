//function to check for white space dont ask me how it works idk
function hasWhiteSpace(s) { 
    return s.indexOf(' ') >= 0;
}

function validateForm(){
    const username = document.forms[0].elements['username'].value;
    const password = document.forms[0].elements['userpass'].value;

    const usernameError = document.getElementById('username-error');
    const passwordError = document.getElementById('password-error');
    
    let isValid = true;

    if(!username){
        usernameError.textContent = "Username cannot be empty"
    } else if(hasWhiteSpace(username))
        usernameError.textContent = "Username cannot have spaces or symbols"

    };


    if(!password){
        passwordError.textContent = "Password cannot be empty"
    }

    

document.getElementById('loginform').addEventListener('submit', validateForm)