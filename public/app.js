 async function loadProducts(){

const res = await fetch("/products",{
headers:{
role:"USER"
}
});

const products = await res.json();

const list = document.getElementById("productList");

list.innerHTML="";

products.forEach(p=>{

const li = document.createElement("li");

li.innerHTML =
`${p.name} 
<button onclick="deleteProduct(${p.id})">Delete</button>`;

list.appendChild(li);

});

}

async function addProduct(){

const name = document.getElementById("productName").value;

await fetch("/products",{
method:"POST",
headers:{
"Content-Type":"application/json",
role:"ADMIN"
},
body:JSON.stringify({name})
});

loadProducts();

}

async function deleteProduct(id){

await fetch("/products/"+id,{
method:"DELETE",
headers:{
role:"ADMIN"
}
});

loadProducts();

}

loadProducts();