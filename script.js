// Función para filtrar productos
function filterSelection(c) {
    var x, i;
    x = document.getElementsByClassName("product-card");
    if (c == "all") c = "";
    for (i = 0; i < x.length; i++) {
        x[i].style.display = "none";
        if (x[i].className.indexOf(c) > -1) x[i].style.display = "block";
    }
}

// Función para enviar al perfil de Instagram
function sendInstagram(productName) {
    const username = "TU_USUARIO_INSTAGRAM"; // Cambia esto por tu usuario de Instagram
    const url = `https://ig.me/m/${username}`;
    window.open(url, '_blank');
}