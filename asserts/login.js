const form = document.getElementById("form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const pass = document.getElementById("pass");
const repass = document.getElementById("repass");
const button = document.getElementById("button");
const namereq = document.getElementById("namereq");
const emailreq = document.getElementById("emailreq");
const passreq = document.getElementById("passreq");
const confirm = document.getElementById("repassreq");
const match = document.getElementById("match");
const long = document.getElementById("long");

form.addEventListener('submit', (e) => {
    let errors = [];

    if (name && repass) {
        errors = signupformerrors(name.value, email.value, pass.value, repass.value);
    } else {
        errors = loginformerrors(email.value, pass.value);
    }

    if (errors.length > 0) {
        e.preventDefault();
        console.log(errors);
    }
});

function signupformerrors(name, email, pass, repass) {
    let errors = [];

    if (name == '' || name == null) {
        errors.push('Name is required');
        namereq.style.display = 'inline';
    }
    if (email == '' || email == null) {
        errors.push('Email is required');
        emailreq.style.display = 'inline';
    }
    if (pass == '' || pass == null || pass.length < 8) {
        errors.push('Password is required');
        passreq.style.display = 'inline';
        long.style.display = 'inline';
    }
    if (repass == '' || repass == null) {
        errors.push('Confirm Password is required');
        confirm.style.display = 'inline';
    } else if (repass !== pass) {
        errors.push('Passwords do not match');
        match.style.display = 'inline';
    }

    return errors;
}

function loginformerrors(email, pass) {
    let errors = [];

    if (email == "" || email == null) {
        errors.push('Email is required');
        emailreq.style.display = 'inline';
    }
    if (pass == '' || pass == null) {
        errors.push('Password is required');
        passreq.style.display = 'inline';
    }

    return errors;
}
