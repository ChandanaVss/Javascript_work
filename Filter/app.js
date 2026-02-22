let mobiles = [
    { id: 1, name: "Laptop", desc: "High performance laptop for work and gaming", img: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/dell/dell-15-intel-3530/media-gallery/laptop-dell-dc15250nt-sl-metal-usbc-full-function-fpr-gallery-2.psd?fmt=png-alpha&pscan=auto&scl=1&hei=804&wid=1371&qlt=100,1&resMode=sharp2&size=1371,804&chrss=full", price: 65000, rating: 5 },
    { id: 2, name: "Smartphone", desc: "Android smartphone with AMOLED dispaly", img: "https://i.insider.com/66e447d7bf0250c214932f39?width=1200&format=jpeg", price: 25000, rating: 4 },
    { id: 3, name: "Headphones", desc: "Noise cancelling wireless headphones", img: "https://images-eu.ssl-images-amazon.com/images/I/71Wq67q-4VL._AC_UL232_SR232,232_.jpg", price: 4500, rating: 5 },
    { id: 4, name: "Smart Watch", desc: "Fitness tracking smart watch", img: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/watch-compare-s11-202509_FMT_WHH?wid=296&hei=296&fmt=jpeg&qlt=90&.v=dWNxM2FBcWh6K3lqd1ZDZ0J0SmQzLzRxZ3huVnJIT2RsYmVuZmY3VmJyWVVRZEpaT1dTYTRVRGJYVlZ5a1RjamJGcXNRQnFCV0w3WVRjTExvdm1ic2Zod2h2SXJqUWFnZjgyKzVoUEVRcndXZEdHNUFPR0hYUU12cjI0VlFzM1A", price: 7000, rating: 5 },
    { id: 5, name: "Keyboard", desc: "Mechanical keyboard with backlight", img: "https://upload.wikimedia.org/wikipedia/commons/9/96/Apple-wireless-keyboard-aluminum-2007.jpg", price: 3200, rating: 4 },
    { id: 6, name: "Mouse", desc: "Wireless ergonomic mouse", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQngTP33JdUqTKKK0m-yLoNw5Shf_BqjziFQQ&s", price: 1200, rating: 4 },
    { id: 7, name: "Monitor", desc: "24-inch Full HD LED monitor", img: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/studio-display-og-202203?wid=1200&hei=630&fmt=jpeg&qlt=90&.v=1645125507093", price: 15000, rating: 3 },
    { id: 8, name: "Speaker", desc: "Bluetooth portable speaker", img: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/homepod-select-202210_FMT_WHH?wid=640&hei=600&fmt=jpeg&qlt=90&.v=Q1RBQitMYmJvQlQ1STVESXY1WlV2UHpjMkwxYU8rbXJpUkFjQlJDOEdId21kWFdyUmdaSDBPOWtrUUs1Q1BGR3VUb3VPa2FUZVhQMFhDQnVBMWhwQTdMd09oclphb09tVUFNSEdpQmlqb0E", price: 2800, rating: 4 },
    { id: 9, name: "Power Bank", desc: "10000mAh fast charging power bank", img: "https://media-ik.croma.com/prod/https://media.tatacroma.com/275990_0_nj9tzm.png", price: 1800, rating: 3 },
    { id: 10, name: "USB Drive", desc: "64GB high speed USB flash drive", img: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/HNTZ2?wid=1144&hei=1144&fmt=jpeg&qlt=95&.v=N0tNYlJhb3REMG9TRHZoQnZsMHNYZ2tuVHYzMERCZURia3c5SzJFOTlPamJlN2ttNmh1VFJoOXhDbmx4cGVCU0tNampJbVJiMFFDeUpXSzMzVDFXblE", price: 900, rating: 3 }
]

let cart = [];

// mapping the data
function dataP(products) {
    document.getElementById('container').innerHTML = "";
    let a = products.map((item) => {
        return `
            <div id="card">
                <h1>${item.name}</h1>
                <img src=${item.img}/>
                <p>${item.desc}</p>
                <mark>${item.price}</mark></br></br>
                <button onclick="add(${item.id})">Add product</button>
            </div>
            `
    });
    document.getElementById('container').innerHTML = a.join('');
}
dataP(mobiles);

// filter the products
function filterD() {
    let search = document.getElementById('input').value.toLowerCase();
    let tempData = mobiles.filter(item => item.name.toLowerCase().includes(search));
    dataP(tempData);
}

// add to cart
function add(product) {
    let tempData = mobiles.find(item => item.id == product);
    alert(`${tempData.name} is added to cart`);
    cart.push(tempData);
    total();
    document.getElementById(`cartCount`).innerHTML = cart.length;
}

// totalBill
function total() {
    let sum = cart.reduce((acc, value) => acc + value.price, 0);
    document.getElementById('tb').innerHTML = sum;
}