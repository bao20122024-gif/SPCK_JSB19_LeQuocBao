var re_form = document.getElementById("re_form")
re_form.addEventListener("submit", function(e) {
    e.preventDefault()

    var username = document.getElementById("txt_name").value;
    var email = document.getElementById("txt_email").value;
    var crPass = document.getElementById("txt_Crpassword").value;
    var cPass = document.getElementById("txt_cpassword").value;
    var check = document.getElementById("check_box")

    if (username === "" || email === "" || crPass === "" || cPass === "" || !check.checked) {
        showMessage("Thiếu thông tin =, vui lòng thử lại", 'warning')
        return
    }
    if (crPass.length < 6) {
        showMessage("Mật khẩu phải có ít nhất 6 kí tự", 'warning')
        return;
    }
    if (crPass !== cPass) {
        showMessage("Mật khẩu không khớp, vui lòng thử lại", 'warning')
        return
    }
    var users = localStorage.getItem("users")
    var new_users = {
        Username: username,
        Email: email,
        Password: cPass
    }
    if (users == null) {
        localStorage.setItem("users", JSON.stringify([new_users]))
    } else {
        var arr_users = JSON.parse(users)
        var is_in = false
        arr_users.forEach(user => {
            if (user.Email === email) {
                is_in = true;
            }
        });

        if (is_in) {
            alert("Tài khoản đã tồn tại");
            return;
        }

        arr_users.push(new_users);
        localStorage.setItem('users', JSON.stringify(arr_users));
    }
    showMessage("Tài khoản " + email + " đã được đăng ký thành công", 'success')
    window.location.href = "./log_in.html";
})