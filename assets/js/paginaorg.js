let nombre = localStorage.getItem("nombreUsuario");
    document.getElementById("nombre").innerText = nombre;

    // Esperar 5 segundos y volver a la página original
    setTimeout(function () {
        window.location.href = "index.html";
    }, 5000);
