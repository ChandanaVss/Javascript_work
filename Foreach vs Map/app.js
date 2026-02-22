const productsData=[
    {name:'laptop',desc:'this is desktop',price:20000},
    {name:'books',desc:'this is laptop',price:15000},
    {name:'fan',desc:'this is desktop',price:20000},
    {name:'cot',desc:'this is laptop',price:15000},
    {name:'table',desc:'this is desktop',price:20000},
    {name:'iphone',desc:'this is laptop',price:15000},
    {name:'mobile',desc:'this is desktop',price:20000},
    {name:'desktop',desc:'this is laptop',price:15000}
]


let container=document.getElementById('container')
function data(productsData){
    container.innerHTML+=" "
    let b=productsData.map(value => {
        return `<div id="card">
                           <h1>${value.name}</h1>
                           <p>${value.desc}</p>
                           <mark>${value.price}</mark>
                           <br><br>
                           <button>Add Product</button>
                           </div>`
        
    });
    container.innerHTML+=b.join('');

}
data(productsData)

function filterD(){
    let search=document.getElementById('search').value.toLowerCase()
    let tempData=productsData.filter((item)=>item.name.toLowerCase().includes(search))
    data(tempData)
}







// data.forEach((value)=>{
//     container.innerHTML+=`<div id="card">
//                           <h1>${value.name}</h1>
//                           <p>${value.desc}</p>
//                           <mark>${value.price}</mark>
//                           </div>`
// })

// let b=data.map((value)=>{
//     return `<div id="card">
//                           <h1>${value.name}</h1>
//                           <p>${value.desc}</p>
//                           <mark>${value.price}</mark>
//                           </div>`
// })
// container.innerHTML+=b.join('');

