fetch('https://fakestoreapi.com/products')
.then(response => response.json())
.then(data => {
	console.log(data)
})

let clic = document.querySelectorAll(card)

clic.addEventListener("click",()=>{})




