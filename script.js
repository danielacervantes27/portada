// Función para el botón de la portada
function saludar() {
    alert("Accediendo al Portafolio de Aurea Daniela Cervantes Lara");
}

// Opcional: Duplicar el texto de la marquesina para que no queden huecos
window.onload = function() {
    const marquesina = document.getElementById('marquesina');
    marquesina.innerHTML += " " + marquesina.innerHTML; 
};