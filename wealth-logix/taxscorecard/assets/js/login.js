var passwordEye = document.querySelectorAll('.eye-btn');
passwordEye.forEach(function (eachPasswordEye) {
    eachPasswordEye.addEventListener('click', function (e) {
        var parentPassword = e.target.closest('.password-field');
        var input = parentPassword.querySelector('input');
        if (input.type === 'password') {
            input.type = 'text';
            parentPassword.querySelector('.eye-btn').src = 'images/icons/close-eye.svg'
        }
        else {
            input.type = 'password';
            parentPassword.querySelector('.eye-btn').src = 'images/icons/open-eye.svg'
        }
    })
})


$(document).ready(() => {
    if (rememberMe()) {
        // populate the user and password value in input field if remember me found true
        var remember = JSON.parse(rememberMe());
        if (remember) {
            $('#username').val(decryptString(remember.email, "username"));
            $('#password').val(decryptString(remember.password, "password"));
            $('#remember_checkbox').attr('checked', true);
        }
    }
})

$('input').on('input', () => {
    $('#username_error').hide();
    $('#password_error').hide();
    $('#login_error').hide();
})


function rememberMe() {
    return localStorage.getItem('remember');
}

function setRememberMe(data) {
    return localStorage.setItem('remember', JSON.stringify(data));
}

function encryptString(value, type) {
    // this function is used for encrypting the user login credentail
    if (value && type) {
        return CryptoJS.AES.encrypt(value, type).toString();
    }
    return 0;
}

function decryptString(value, type) {
    // this function is used for decrypting the user login credentail
    if (value && type) {
        return CryptoJS.AES.decrypt(value, type).toString(
            CryptoJS.enc.Utf8
        );
    }
    return 0;
}

function submitForm() {

    let remember = $('#remember_checkbox').is(":checked");
    let username = $('#username').val();
    let password = $('#password').val();
    let formValid = true;

    if (!username) {
        $('#username_error').show();
        formValid = false;
    }

    if (!password) {
        $('#password_error').show();
        formValid = false;
    }

    if (!formValid) {
        return false;
    }

    $(".loader-overlay").show();
    $.ajax({
        url: "https://wlxpy.bizbybot.com/auth/login/",
        type: 'post',
        data: $('form').serialize(),
        success: (response) => {
            let access = response.data.tokens.access;
            let refresh = response.data.tokens.refresh;
            if (remember) {
                // set remember me details
                setRememberMe({
                    email: encryptString(username, "username"),
                    password: encryptString(password, "password"),
                });
            } else {
                localStorage.removeItem("remember");
            }

            $(".loader-overlay").hide();
            return window.location.href = "https://wlxvue.bizbybot.com/tsc-login?token=" + access + "&refresh=" + refresh;
        },
        error: (error) => {
            if (error.responseJSON) {
                $('#login_error').show();
            }
            $(".loader-overlay").hide();
        }
    })
}