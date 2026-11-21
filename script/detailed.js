var title = document.getElementById("title");
var author = document.getElementById("author");
var type = document.getElementById("type");
var price = document.getElementById("price");
var description = document.getElementById("description");
var img = document.getElementById("img");
var btn_buy = document.getElementById("btn_buy");
var btn_back = document.getElementById("btn_back");
//-------------------------------------------------------
btn_back.addEventListener("click", function() {
    window.location.href = './shop.html'
})

function renderDetailed() {
    var query = new URLSearchParams(location.search);
    var book_id = query.get("book_id")
    var url = "./LocalServer/mock/data/products.json"
    fetch(url)
        .then(res => res.json())
        .then(data => {
            var result = data.find(book => book.id == book_id)
            if (result) {
                img.src = `img/img_card/${result.img}`;
                title.innerText = result.name;
                author.innerText = result.author;
                price.innerText = `Giá tiền: ${result.price}`;
                description.innerText = result.description
                type.innerText = `Thể loại: ${result.category}`
            }
        })
}
renderDetailed()