//je recupere les parametre d'url 
let params = new URLSearchParams(window.location.search);
// je tente de recup l'id

let id = params.get(`id`)
console.log(id)


fetch('https://fakestoreapi.com/products')
.then(response => response.json())
.then(data => {
	console.log(data)
    // je trie / filtre ma donnée pour ne garder QUE le produit que je veux afficher
    
    data.forEach(element => {
        if(element.id == id){
            //qui affiche un produit qu'elle recoit en parametre 
           if(id == afficheLesProduits.id ){
            //j'affiche le produit si je lui donne le  produit
            afficheLeProduits(produit)
           }
            console.log(element)
        }
    });
})

//role:affiche le detail du produit dans une section qui a l'id détail
//parametre:p, l'objet du produit qui m'interesse 
//retour:rien

 function afficheLeProduits(p) {
                //recuperer la bonne section dans le documents 
                let section = document.querySelector("#detail")
                //construire de bout de template
                let template = `  
                <img src="${p.image}" alt="" class="w30">
            <div class="w30">
            <h1>${p.title}</h1>
            <p class="prix">${p.price}</p>
            <p>${p.description}</p>
            <p>${p.rating.rate} (${p.rating.count} avis)</p>
        </div>
        `  
            //ajouter le contenu htmml dans la section
                section.innerHTML += template
            }


/* id.forEach(produit => {
    let template =`
      <p>${produit.description}</p>
    <p>${produit.price}</p>
    `
});
let produits = params.get(`produit`)
console.log(produits) */


/*appeler l'api et recuperer les produits
 ensuite
 une fois que j'ai ma data:je filtrer pour ne garder que le produit que je souhaite afficher */

//d'abord il parcours le tableaux un par un puis selectionne le produit grace a l'id

