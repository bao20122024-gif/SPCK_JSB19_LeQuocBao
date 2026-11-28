var title = document.getElementById("title");
var author = document.getElementById("author");
var type = document.getElementById("type");
var price = document.getElementById("price");
var description = document.getElementById("description");
var img = document.getElementById("img");
var btn_buy = document.getElementById("btn_buy");
var btn_back = document.getElementById("btn_back");
var btn_favo = document.getElementById("favorite_btn");

var url = "./LocalServer/mock/data/products.json";
var login = localStorage.getItem("login_user");

function renderDetailed() {
    var query = new URLSearchParams(location.search);
    var book_id = query.get("book_id");

    fetch(url)
        .then(res => res.json())
        .then(data => {
            var result = data.find(book => book.id == book_id);

            if (result) {
                img.src = `img/img_card/${result.img}`;
                title.innerText = result.name;
                author.innerText = result.author;
                price.innerText = `Giá tiền: ${result.price}`;
                description.innerText = result.description;
                type.innerText = `Thể loại: ${result.category}`;

                check();
            }
        })
        .catch(error => console.log(error));
}

function check() {
    var query = new URLSearchParams(location.search);
    var book_id = query.get("book_id");

    var info = JSON.parse(login);

    if (info === null) {
        btn_favo.classList.remove("active");
        var icon = btn_favo.querySelector("i");
        icon.classList.replace("fa-solid", "fa-regular");
        return;
    }

    var key = "f_b_" + info.Username;

    var favorite_books = JSON.parse(
        localStorage.getItem(key)
    ) || [];

    var isFavorite = favorite_books.some(
        book => book.Id == book_id
    );

    var icon = btn_favo.querySelector("i");

    if (isFavorite) {
        btn_favo.classList.add("active");
        icon.classList.replace("fa-regular", "fa-solid");
    } else {
        btn_favo.classList.remove("active");
        icon.classList.replace("fa-solid", "fa-regular");
    }
}

renderDetailed();
btn_back.addEventListener("click", function() {
    window.location.href = "./shop.html";
});
btn_favo.addEventListener("click", function() {
    var query = new URLSearchParams(location.search);
    var book_id = query.get("book_id");

    var info = JSON.parse(login);

    if (info === null) {
        alert("Cần đăng nhập tài khoản");
        return;
    }

    fetch(url)
        .then(res => res.json())
        .then(data => {
            var result = data.find(book => book.id == book_id);

            if (!result) {
                return;
            }

            var key = "f_b_" + info.Username;

            var favorite_books = JSON.parse(
                localStorage.getItem(key)
            ) || [];

            var index = favorite_books.findIndex(
                book => book.Id == book_id
            );

            var icon = this.querySelector("i");

            if (index === -1) {
                var info_f_b = {
                    Id: result.id,
                    Name: result.name,
                    Price: result.price,
                    Author: result.author,
                    Category: result.category,
                    Img: result.img
                };

                favorite_books.push(info_f_b);

                this.classList.add("active");
                icon.classList.replace("fa-regular", "fa-solid");

            } else {
                favorite_books.splice(index, 1);

                this.classList.remove("active");
                icon.classList.replace("fa-solid", "fa-regular");
            }

            localStorage.setItem(
                key,
                JSON.stringify(favorite_books)
            );
        })
        .catch(error => console.log(error));
});
btn_buy.addEventListener("click", function() {
    var query = new URLSearchParams(location.search);
    var book_id = query.get("book_id");
    var infor = JSON.parse(login);
    if (infor === null) {
        alert("Cần đăng nhập tài khoản");
        return;
    }
    var keys = "b_b_" + infor.Username;
    fetch(url)
        .then(res => res.json())
        .then(data => {
            var result = data.find(book => book.id == book_id);
            if (!result) {
                return;
            }
            var bought_books = JSON.parse(
                localStorage.getItem(keys)
            ) || [];
            var index = bought_books.findIndex(
                book => book.Id == book_id
            );
            if (index === -1) {
                var info_b_b = {
                    Id: result.id,
                    Name: result.name,
                    Price: result.price,
                    Author: result.author,
                    Category: result.category,
                    Img: result.img
                };
                bought_books.push(info_b_b);

                localStorage.setItem(
                    keys,
                    JSON.stringify(bought_books)
                );

                showMessage("Mua hàng thành công!", "success");

            } else {
                showMessage("Sách đã có trong danh sách mua hàng!", "warning");
            }
        })
        .catch(error => {
            console.log(error);
            showMessage("Có lỗi xảy ra khi mua hàng!", "error");
        });
});