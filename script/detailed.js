var title = document.getElementById("title");
var author = document.getElementById("author");
var type = document.getElementById("type");
var price = document.getElementById("price");
var description = document.getElementById("description");
var img = document.getElementById("img");


function renderDetailed() {
    var query = new URLSearchParams(location.search);
    var book_id = query.get("book_id")
    var url = "./LocalServer/mock/data/products.json"
    fetch(url)
        .then(res => res.json())
        .then(data => {
            var result = data.find(book => book.id == book_id)
            if (result) {
                img.src = `img/img_detailed"${result.imgDetailed}"`;
                title.innerText = result.name;
                author.innerText = result.author;
                price.innerText = `Giá tiền: ${result.price}`;
                description.innerText = result.description
                type.innerText = `Thể loại: ${result.category}`
            }
        })
}
renderDetailed()