var username = document.getElementById("username");
var email = document.getElementById("gmail")

function
nameShow() {
    var login = localStorage.getItem("login_user")
    var user = JSON.parse(login)
    username.innerHTML = user.Username
    email.innerHTML = user.Email
}
nameShow()