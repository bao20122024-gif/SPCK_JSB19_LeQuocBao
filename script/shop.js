var bookList = document.getElementById("book_list");
var url = "./LocalServer/mock/data/products.json"

function getBookData(link) {
    fetch(link)
        .then(res => res.json())
        .then(data => {
            // console.log(data);
            creatBookCard(data)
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
                        <img src=${book.img} alt="loading" class="card-img-top">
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