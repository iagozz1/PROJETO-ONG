const card = document.getElementById("card-doacao");

const resultado = document.getElementById("resultado-pix");
const inputNome = document.getElementById("nome");



card.addEventListener("submit", (e) =>{
    e.preventDefault();

    resultado.classList.remove("oculto");
    const chavePix = "3f8a1c7e-52b4-4d9a-9e61-b7c04a2d58f3";

    if (nome === "") {
    resultado.classList.add("oculto");
    return;
    }

    resultado.innerHTML = 
    ` 
    <div class="card-pix">
      <p>Chave Pix para a doação: <span id="chave-texto">${chavePix}</span> </p>
        <button type="button" id="btn-copiar">Copiar</button>
      </div>
    </div>
  `;


  const botao = document.getElementById("btn-copiar");


  botao.addEventListener("click", (e) =>{
    navigator.clipboard.writeText(chavePix);
    e.target.textContent = "Copiado!";


  });
});

const contadores = document.querySelectorAll(".contador");

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (!entrada.isIntersecting) return;

    const el = entrada.target;
    const alvo = Number(el.dataset.alvo);
    const duracao = 1500;
    const inicio = performance.now();

    function animar(agora) {
      const progresso = Math.min((agora - inicio) / duracao, 1);
      el.textContent = Math.floor(progresso * alvo);
      if (progresso < 1) requestAnimationFrame(animar);
    }

    requestAnimationFrame(animar);
    observador.unobserve(el);
  });
});

contadores.forEach((c) => observador.observe(c));