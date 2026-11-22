var sign_in_form = document.getElementById("sign_in_form");
sign_in_form.addEventListener("submit", function(e) {
    e.preventDefault()

    var email = document.getElementById("txt_email").value;
    var password = document.getElementById("txt_password").value;

    var users = localStorage.getItem("users");
    var isLogin = null;
    var arr_user = JSON.parse(users)

    arr_user.forEach(user => {
        if (user.Email === email && user.Password === password) {
            isLogin = user
        }
    });
    if (isLogin === null) {
        showMessage("Email hoặc mật khẩu không đúng, vui lòng thử lại", 'warning')
        return
    }
    localStorage.setItem("login_user", JSON.stringify(isLogin));
    showMessage(`Chào mừng trở lại`, 'success')

    window.location.href = './index.html'
})
var toast_list = document.getElementById("toast_container");