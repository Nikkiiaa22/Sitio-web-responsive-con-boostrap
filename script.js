/* Aca hago el carrusel */
const frases = [
    "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit...",
    "No hay nadie que ame el dolor mismo, que lo busque y lo quiera tener",
    "simplemente porque es el dolor...",
]

/* Llamamos al carrusel  */
let indice = 0;
const texto = document.getElementById("texto-carrusel");
setInterval(() =>{
    indice = (indice + 1) % frases.length;
    texto.textContent = frases[indice];
},2000);