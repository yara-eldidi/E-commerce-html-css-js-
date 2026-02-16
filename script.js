const bar = document.getElementById("bar");
const nav = document.getElementById("navbar");
const close = document.getElementById("close");

if (bar) {
  bar.addEventListener("click", () => {
    nav.classList.add("active");
  });
}

if (close) {
  close.addEventListener("click", () => {
    nav.classList.remove("active");
  });
}

//shop page

let containers = document.querySelectorAll(".pro");
containers.forEach((container) => {
  container.addEventListener("click", () => {
    let img = container.querySelector("img").src;
    let name = container.querySelector("h5").innerText;
    let price = container.querySelector("h4").innerText;
    let brand = container.querySelector("span").innerText;

    let productData = {
        img: img,
        name: name,
        price: price,
        brand: brand,
        desc: "High quality cotton, modern design and comfortable fit."
    }

    localStorage.setItem('selectedProduct' , JSON.stringify(productData));
    window.location.href='sproduct.html';
  });
});

let data = JSON.parse(localStorage.getItem("selectedProduct"));

if (data) {
  document.getElementById("mainImg").src = data.img;
  document.getElementById("productName").innerText = data.name;
  document.getElementById("productPrice").innerText = data.price;
  document.getElementById("productBrand").innerText = "Home / " + data.brand;
  document.getElementById("productDesc").innerText = data.desc;
}
