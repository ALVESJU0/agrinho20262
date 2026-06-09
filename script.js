document.getElementById("btnMensagem").addEventListener("click", () => {
    alert("O futuro sustentável depende da união entre tecnologia, produtividade e preservação ambiental!");
});

const contadores = document.querySelectorAll(".contador");

contadores.forEach(contador => {

    const atualizar = () => {
        const alvo = +contador.getAttribute("data-target");
        const atual = +contador.innerText;

        const incremento = alvo / 100;

        if(atual < alvo){
            contador.innerText = Math.ceil(atual + incremento);
            setTimeout(atualizar, 20);
        } else {
            contador.innerText = alvo;
        }
    };

    atualizar();
});