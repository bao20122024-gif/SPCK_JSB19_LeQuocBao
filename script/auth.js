var btn_link = document.getElementById("a_l_link")
var btn_logout = document.getElementById("button_log_out");


function checkAuth() {
    var login_user = localStorage.getItem("login_user")
    if (btn_link == null) {
        return;
    }
    if (login_user == null) {
        btn_link.innerHTML = 'Login';
        btn_link.href = "./log_in.html";

    } else {
        btn_link.innerHTML = 'Account';
        btn_link.href = "./account.html";
    }

}

if (btn_logout != null) {
    btn_logout.addEventListener("click", function() {
        localStorage.removeItem("login_user");
        window.location.href = "./index.html";
    });
}
checkAuth()