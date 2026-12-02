
const botoesCurtir = document.querySelectorAll(".curtir");

botoesCurtir.forEach(function (botaoCurtir) {
    let curtiu = false;

    botaoCurtir.addEventListener("click", function () {
        const contador = botaoCurtir.querySelector("span");
        let valorAtual = Number(contador.textContent);

        if (!curtiu) {
            contador.textContent = valorAtual + 1;
            curtiu = true;
            botaoCurtir.classList.add("curtido"); // Útil se quiser mudar a cor no CSS
        } else {
            contador.textContent = valorAtual - 1;
            curtiu = false;
            botaoCurtir.classList.remove("curtido");
        }
    });
});

const btnTema = document.querySelector(".btn-tema");

btnTema.addEventListener("click", function () {
    document.body.classList.toggle("tema-escuro");

    // Alterna o emoji entre lua e sol
    if (document.body.classList.contains("tema-escuro")) {
        btnTema.textContent = "☀️";
    } else {
        btnTema.textContent = "🌙";
    }
});