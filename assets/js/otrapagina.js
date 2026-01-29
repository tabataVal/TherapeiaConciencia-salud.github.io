let nombre = prompt(" Ingresa tu nombre ☻");
nombre = nombre.toUpperCase().trim()

if (nombre === null || nombre.trim() === "") {
    nombre = "Visitante";
}

document.getElementById("saludo").innerText = "HOLA " + nombre + " ESPERO DISFRUTES DE THERAPEIA , Y CONOZCAS MAS SOBRE SALUD MENTAL ";
document.getElementById("ussopund").style.display = "block";
document.querySelector(".base").style.visibility = "visible";

setTimeout(() => {
    window.location.href = "home.html"; 
}, 5000);