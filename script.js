const imagem = document.getElementById("imagem");

window.addEventListener("load", () => {
    imagem.style.opacity = "0";
    imagem.style.transition = "opacity .8s ease";

    setTimeout(() => {
        imagem.style.opacity = "1";
    },100);
});