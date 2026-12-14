fetch('https://fakestoreapi.com/products')
.then(response => response.json())
.then(data => {
	console.log(data)
    afficheLesProduits(data)
})


//role: affiche les produits dans le documents dans une section
//parametre:produits, le tableaux de produits
//return:affiche

function afficheLesProduits(produits){
    let section = document.getElementById("listeproduits")
//pour chacun des produits de mon tableau:
//je construit le template
//ajout a la section 
produits.forEach(produit =>{
    let template = `
    <a href="detail.html?id=${produit.id}" class="card border flex">
    <img src="${produit.image}">
    <h2>${produit.title}</h2>
    </a>`
    // je l'ajoute a ma section
    section.innerHTML +=template

})



}

