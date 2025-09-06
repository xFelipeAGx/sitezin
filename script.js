const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");
const putinho = document.getElementById("putinho");

let primeiroClique = true;

const mensagensAleatorias = [
    "Para de apertar!",
    "Você clicou de novo!",
    "Já era seu merda, não tem como desfazer oq ja foi feito",
    "Olha só quem clicou outra vez!",
    "Vagabundo 🖕"
];

botao.addEventListener("click", () => {
    let textoParaMostrar;

    if (primeiroClique) {
        textoParaMostrar = "Vagabundo 🖕";
        primeiroClique = false;
    } else {
        textoParaMostrar = mensagensAleatorias[Math.floor(Math.random() * mensagensAleatorias.length)];
    }

    // Substitui o conteúdo mantendo a imagem fixa
    mensagem.innerHTML = `
        <div class="imagem-com-texto">
            <img src="cachorro puto.jpg" alt="dedo do meio" width="500" height="500">
            <p class="texto-pop">${textoParaMostrar}</p>
        </div>
    `;

    // Faz o texto pop out
    const textoPop = document.querySelector(".texto-pop");
    textoPop.classList.remove("texto-pop");
    void textoPop.offsetWidth; // força reflow
    textoPop.classList.add("texto-pop");

    putinho.style.display = "block";

    document.addEventListener("mousemove", (e) => {
        putinho.style.left = e.pageX + "px";
        putinho.style.top = e.pageY + "px";
    });
});