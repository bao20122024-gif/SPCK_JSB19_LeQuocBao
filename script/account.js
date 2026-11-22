var username = document.getElementById("username");
var email = document.getElementById("gmail")
var favo_list = document.getElementById("favo_list")
var login = localStorage.getItem("login_user")
var infor = JSON.parse(login)

function
nameShow() {

    var user = JSON.parse(login)
    username.innerHTML = user.Username
    email.innerHTML = user.Email
}
nameShow()

function renderCardFavo() {
    var key = "f_b_" + infor.Username
    var favorite_items = localStorage.getItem(key)
    var favo_books = JSON.parse(favorite_items) || []
    creatBookCard(favo_books)
}
renderCardFavo()

function creatBookCard(books) {
    favo_list.innerHTML = ""
    var list_inner = ""
    for (let i = 0; i < books.length; i++) {
        var book = books[i]
        list_inner += `
        <div class="col-sm-6 col-md-4 col-lg-3 my-2">
                    <div class="card h-100 pro_card">
                        <img src="img/img_card/${book.Img}" alt="loading" class="card-img-top">
                        <div class="card-body d-flex flex-column">
                            <span class="badge rounded-pill mb-3 align-self-start">
                                ${book.Category}
                            </span>
                            <h5 class="card-title fw-bold">
                                 ${book.Name}
                            </h5>
                            <p class="card-text text-muted mb-2">
                                ${book.Author}
                            </p>
                            <h5 class="book-price"> ${book.Price} &#8363 ;</h5>
                            <a href="./detailed.html?book_id=${book.Id}" class="btn btn-primary mt-auto">
                                View Details
                            </a>
                        </div>
                    </div>
        </div>
        `
    }
    favo_list.innerHTML = list_inner
}