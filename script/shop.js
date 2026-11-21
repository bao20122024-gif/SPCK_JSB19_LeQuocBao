var bookList = document.getElementById("book_list");
var btn_cate_all = document.getElementById("btn_cate_all")
var btn_cate_1 = document.getElementById("btn_cate_1");
var btn_cate_2 = document.getElementById("btn_cate_2");
var btn_cate_3 = document.getElementById("btn_cate_3");
var url = "./LocalServer/mock/data/products.json"

var list = []

function cho_noi_bat(btn) {

    var buttons = document.querySelectorAll(".category");

    buttons.forEach(btn => {
        btn.classList.remove("active");
    });

    btn.classList.add("active");
}

function LocTheoCategories(name) {
    var book_updated;

    if (name === "Tất cả sách") {
        book_updated = list;
    } else {
        book_updated = list.filter(book =>
            book.category === name
        );
    }
    creatBookCard(book_updated)

}
btn_cate_all.addEventListener("click", function() {
    LocTheoCategories("Tất cả sách");
    cho_noi_bat(this)
});
btn_cate_1.addEventListener("click", function() {
    LocTheoCategories("Văn học thiếu nhi");
    cho_noi_bat(this)
});

btn_cate_2.addEventListener("click", function() {
    LocTheoCategories("Tản văn");
    cho_noi_bat(this)
});

btn_cate_3.addEventListener("click", function() {
    LocTheoCategories("Thơ");
    cho_noi_bat(this)
});


function getBookData(link) {
    fetch(link)
        .then(res => res.json())
        .then(data => {
            // console.log(data);
            list = data
            creatBookCard(list)
        })
        .catch(error => {
            alert("Error")
            console.error(error)
        })
}

function creatBookCard(books) {
    bookList.innerHTML = ""
    var list_inner = ""
    for (let i = 0; i < books.length; i++) {
        var book = books[i]
        list_inner += `
        <div class="col-sm-6 col-md-4 col-lg-3 my-2">
                    <div class="card h-100 pro_card">
                        <img src="img/img_card/${book.img}" alt="loading" class="card-img-top">
                        <div class="card-body d-flex flex-column">
                            <span class="badge rounded-pill mb-3 align-self-start">
                                ${book.category}
                            </span>
                            <h5 class="card-title fw-bold">
                                 ${book.name}
                            </h5>
                            <p class="card-text text-muted mb-2">
                                ${book.author}
                            </p>
                            <h5 class="book-price"> ${book.price} &#8363 ;</h5>
                            <a href="./detailed.html?book_id=${book.id}" class="btn btn-primary mt-auto">
                                View Details
                            </a>
                        </div>
                    </div>
        </div>
        `
    }
    bookList.innerHTML = list_inner
}
getBookData(url)