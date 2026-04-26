function criarcartao(categoria, pergunta, resposta) {
    const conteiner = document.getElementById("conteiner")
    const cartao = document.createElement("article")
    cartao.className = "cartao"

    cartao.innerHTML = `
        <div class="cartao-conteudo">
            <button class="btn-remover">x</button>
            <div class="frente">
                <p><strong>${categoria}</strong></p>
                <p>${pergunta}</p>
            </div>
            <div class="verso">
                <p>${resposta}</p>
            </div>
        </div>
    `;

    cartao.addEventListener('click', () => {
        cartao.classList.toggle('active')
    });

    cartao.querySelector('.btn-remover').addEventListener('click', (e) => {
        e.stopPropagation()
        cartao.remove()
    });

    conteiner.appendChild(cartao)
}

function adicionarNovoCartao() {
    const cat = document.getElementById("categoria").value
    const per = document.getElementById("pergunta").value
    const res = document.getElementById("resposta").value

    if (per && res) {
        criarcartao(cat || "Geral", per, res)
        document.getElementById("categoria").value = ""
        document.getElementById("pergunta").value = ""
        document.getElementById("resposta").value = ""
    } else {
        alert("Preencha a pergunta e a resposta!")
    }
}