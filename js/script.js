const mensaje = document.getElementById("mensaje");

if(mensaje){

const hora = new Date().getHours();

if(hora < 12){
mensaje.innerHTML = "☀️ Good Morning";
}
else if(hora < 18){
mensaje.innerHTML = "🌤️ Good Afternoon";
}
else{
mensaje.innerHTML = "🌙 Good Evening";
}

}

const imagenes = [
"images/londres1.jpg",
"images/londres2.jpg",
"images/londres3.jpg",
"images/londres4.jpg",
"images/londres5.jpg"
];

let indice = 0;

const slider = document.getElementById("slider-image");

const siguiente = document.querySelector(".next");
const anterior = document.querySelector(".prev");

function cambiarImagen(){

indice++;

if(indice >= imagenes.length){
indice = 0;
}

slider.src = imagenes[indice];

}

setInterval(cambiarImagen, 3000);

siguiente.addEventListener("click", () => {

indice++;

if(indice >= imagenes.length){
indice = 0;
}

slider.src = imagenes[indice];

});

anterior.addEventListener("click", () => {

indice--;

if(indice < 0){
indice = imagenes.length - 1;
}

slider.src = imagenes[indice];

});

const language = document.getElementById("language");

const titulo = document.getElementById("titulo");

const descripcion = document.getElementById("descripcion");

language.addEventListener("change", () => {

if(language.value === "es"){

titulo.innerHTML = "Patrimonio y Tradiciones de Inglaterra";

descripcion.innerHTML = "Descubre la rica historia y legado cultural de Inglaterra";

}

else{

titulo.innerHTML = "Heritage and Traditions of England";

descripcion.innerHTML = "Discover the rich history and cultural legacy of England";

}

});

const dropdown = document.querySelector(".dropdown");

const submenu = document.querySelector(".submenu");

dropdown.addEventListener("mouseover", () => {

submenu.style.display = "block";

});

dropdown.addEventListener("mouseout", () => {

submenu.style.display = "none";

});