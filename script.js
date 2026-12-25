const form = document.getElementById("form-inscription");
const tbody = document.getElementById("tbody-inscrits");
const nombre = document.getElementById("nombre");
const inscrits = document.getElementById("btn-inscription");
const rechercheBtn = document.getElementById("btn-recherche");
const rechercheInput = document.getElementById("recherche-input");

let prochainId = 1;
inscrits.addEventListener("click", function (event) {
event.preventDefault();
  const nom = form.elements.nom.value;
  const prenom = form.elements.prenom.value;
  const age = form.elements.age.value;
  const activite = form.elements.activite.value;
if (nom === "" || prenom === "" || age === "" || activite === "") {
  alert("Veuillez remplir tous les champs du formulaire.");
  return;
}
const ligne = tbody.insertRow();
const celluleId = ligne.insertCell();
const celluleNom = ligne.insertCell();
const cellulePrenom = ligne.insertCell();
const celluleAge = ligne.insertCell();
const celluleActivite = ligne.insertCell();
celluleId.textContent = prochainId++;
celluleNom.textContent = nom;
cellulePrenom.textContent = prenom;
celluleAge.textContent = age;
celluleActivite.textContent = activite;
createuneBoutonSupprimer(ligne);
nombre.textContent = tbody.rows.length;
form.reset();
})
function createuneBoutonSupprimer(ligne) {
  const cellule = ligne.insertCell();
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = "Supprimer";
  bouton.addEventListener("click", function () {
    ligne.remove();
  });
  cellule.appendChild(bouton);
}
rechercheBtn.addEventListener("click", function () {
  const mot = rechercheInput.value.trim().toLowerCase();
for (let i = 0; i < tbody.rows.length; i++) {
  const ligne = tbody.rows[i];
    const texte = (ligne.cells[1].textContent.toLowerCase());
  if (texte.includes(mot)) {
    ligne.style.display = "";
  }else {
    ligne.style.display = "none";
}
}
})