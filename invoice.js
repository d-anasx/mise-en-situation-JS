

document.addEventListener('DOMContentLoaded', function() {

    /**
     * TODO: Initialiser l'état de la facture dès que la page est chargée
     * - Sélectionner toutes les lignes du tableau
     * - Appeler updateItemTotal sur chaque ligne pour recalculer les totaux existants
     * - Appeler updateInvoiceTotal pour afficher le total global correct
     */

    // Ces références seront réutilisées dans plusieurs fonctions
    const invoiceTable = document.getElementById('invoiceTable').getElementsByTagName('tbody')[0];
    const invoiceTotal = document.getElementById('invoiceTotal');
    let currentRow = 4;
    let add_button = document.querySelector('.add-button');
    add_button.onclick = addNewItem;



    let tbody = document.querySelector('tbody');

    let trs = tbody.querySelectorAll('tr');
    trs.forEach( tr =>{

        tr.addEventListener("change" , ()=> {updateItemTotal(tr) ; updateInvoiceTotal() } )
        
    })

    tbody.querySelectorAll(".delete").forEach(b => {
        b.addEventListener("click" , deleteItem )
    })
    



    /**
     * Fonction pour mettre à jour le total d'un article (ligne du tableau)
     * TODO:
     * - Récupérer les inputs .quantity et .unitPrice à l'intérieur de `row`
     * - Convertir leurs valeurs en nombres (parseFloat / Number)
     * - Calculer le total (quantité * prix)
     * - Mettre à jour la cellule .itemTotal avec un format à deux décimales
     * - Retourner le total calculé afin de pouvoir le réutiliser
     */
    function updateItemTotal(row) {
       let quantity = parseFloat (row.querySelector('.quantity').value);
       let unit_price = parseFloat (row.querySelector('.unitPrice').value);
       let item_Total = row.querySelector('.itemTotal');

       let total = quantity * unit_price;
        item_Total.textContent = total.toFixed(2);

        return total;

    }


    /**
     * Fonction pour mettre à jour le total global de la facture
     * TODO:
     * - Parcourir toutes les lignes du corps du tableau
     * - Utiliser updateItemTotal(row) pour récupérer chaque total (ou lire la cellule .itemTotal)
     * - Additionner tous les totaux de lignes
     * - Mettre à jour le texte de `invoiceTotal` avec la somme formatée en deux décimales
     */
    function updateInvoiceTotal() {
        let totalAll =0
        trs = tbody.querySelectorAll('tr');
        trs.forEach((tr) =>{
         totalAll += updateItemTotal(tr)
        
    })
    
    console.log(totalAll.toFixed(2))
    invoiceTotal.innerText = totalAll.toFixed(2)
    }


    /**
     * Fonction pour ajouter une nouvelle ligne d'article dans la facture
     * TODO:
     * - Créer un nouvel élément <tr>
     * - Ajouter les cellules nécessaires (nom, inputs quantité/prix, total)
     * - Veiller à ce que les inputs aient les mêmes classes que les autres lignes
     * - Ajouter des écouteurs d'événement sur les inputs pour recalculer les totaux en direct
     * - Insérer la nouvelle ligne dans `invoiceTable`
     * - Appeler updateInvoiceTotal pour recalculer le total global après l'ajout
     */
    function addNewItem() {

        

        let tr = document.createElement("tr")
        tr.innerHTML = `
            
                <td>Article ${currentRow++}</td>
                <td><input type="number" value="0" class="quantity" min="0"></td>
                <td><input type="number" value="0" class="unitPrice" min="0" step="0.01"></td>
                <td class="itemTotal">0</td>
                <td class="delete"><a href="#">delete</a></td>
            
        `;

    

        invoiceTable.appendChild(tr) ;
        tr.addEventListener("change" , ()=> {updateItemTotal(tr) ; updateInvoiceTotal() })
        
        tbody.querySelectorAll(".delete").forEach(b => {
        b.addEventListener("click" , deleteItem )
    })

        

    }


    /**
     * Bonus facultatif si les TODO précédents sont terminés:
     * - Ajouter un bouton "Supprimer" sur chaque ligne
     * - Lorsque l'utilisateur clique dessus, retirer la ligne et recalculer le total via updateInvoiceTotal
     */

    function deleteItem(row){
        
       tr = row.target.parentElement.parentElement;
      
       
        tbody.removeChild(tr)
        updateInvoiceTotal()
       
    }
 
});
