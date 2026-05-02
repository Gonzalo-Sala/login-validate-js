document.addEventListener("DOMContentLoaded", loadPage);

function loadPage() {
    const formLogin = document.getElementById("form1");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById("confirmPasswordError");
    const showHide = document.getElementById("show-hide");
    const showHide2 = document.getElementById("show-hide2");
    const iconPassword = document.getElementById("icon-password");
    const iconConfirm = document.getElementById("icon-confirm");

    formLogin.addEventListener("submit", function (event) {
        event.preventDefault();
        formValidate();
    })

    emailInput.addEventListener("blur", function () {
        emailValidate();
    })

    emailInput.addEventListener("change", function () {
        clearError(emailError);
    })

    passwordInput.addEventListener("change", function () {
        clearError(passwordError);
    })

    confirmPasswordInput.addEventListener("change", function () {
        clearError(confirmPasswordError);
    })

    showHide.addEventListener("click", function(){
        if(passwordInput.type == "password"){
            passwordInput.type = "text";
            iconPassword.classList.remove("bx-hide");
            iconPassword.classList.add("bx-show");
        }else{
            passwordInput.type = "password";
            iconPassword.classList.remove("bx-show");
            iconPassword.classList.add("bx-hide");
        }
    })
    
    showHide2.addEventListener("click", function(){
        if(confirmPasswordInput.type == "password"){
            confirmPasswordInput.type = "text";
            iconConfirm.classList.remove("bx-hide");
            iconConfirm.classList.add("bx-show");
        }else{
            confirmPasswordInput.type = "password";
            iconConfirm.classList.remove("bx-show");
            iconConfirm.classList.add("bx-hide");
        }
    })

    function formValidate() {
        isValidEmail = emailValidate();
        isValidPassword = passwordValidate();
        isValidMatchPassword = passwordMatch();

        if (isValidEmail && isValidPassword && isValidMatchPassword) {
            saveToLocalStorage();
            alert("Has ingresado correctamente");
        }
    }

    function emailValidate() {
        const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
        const emailValue = emailInput.value.trim();

        if (!emailRegex.test(emailValue)) {
            showError(emailError, "Ingrese un email valido!");
            return false;
        }
        return true;
    }

    function passwordValidate() {
        const passwordValue = passwordInput.value.trim();

        if (passwordValue.length < 6) {
            showError(passwordError, "La contraseña debe tener mas de 6 caracteres!");
            return false;
        }
        return true;
    }

    function passwordMatch() {
        const passwordValue = passwordInput.value.trim();
        const confirmPasswordValue = confirmPasswordInput.value.trim();

        if (passwordValue != confirmPasswordValue) {
            showError(confirmPasswordError, "Las contraseñas no son iguales!");
            return false;
        }
        return true;
    }

    function showError(errorElement, message) {
        errorElement.innerHTML = message;
        errorElement.style.display = "block";
    }

    function clearError(errorElement) {
        errorElement.innerHTML = "";
        errorElement.style.display = "none";
    }

    function saveToLocalStorage() {
        const emailValue = emailInput.value.trim();
        localStorage.setItem("email", emailValue);
        const passwordValue = passwordInput.value.trim();
        localStorage.setItem("password",passwordValue);
        const body = bodyBuilderJson();
        console.log(body);
    }

    function bodyBuilderJson() {
        return {
            "email": emailInput.value,
            "password": passwordInput.value,
        }
    }
}