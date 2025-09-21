

let mes = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

function verificarPagamento(botao) {
    // 1. Pegar o valor para adicionar
    let valorParaAdicionar = parseInt(botao.getAttribute('data-valor'));
    
    // 2. Pegar qual é o mês atual do botão
    let mesIndex = parseInt(botao.getAttribute('data-mes-index'));
    
    // 3. Achar o elemento do rendimento
    let celulaRendimento = botao.parentElement.previousElementSibling;
    let valorAtual = parseInt(celulaRendimento.textContent);
    
    // 4. Atualizar o valor
    celulaRendimento.textContent = valorAtual + valorParaAdicionar;
    
    // 5. VERIFICAR SE PRECISA MUDAR O MÊS (DATA REAL)
    let dataAtual = new Date();
    let mesAtualSistema = dataAtual.getMonth(); // 0-11
    
    // Se o mês do botão for diferente do mês atual do sistema
    if (mesIndex !== mesAtualSistema) {
        // Avançar para o mês atual do sistema
        botao.setAttribute('data-mes-index', mesAtualSistema);
        botao.textContent = mes[mesAtualSistema];
    }
    
    // 6. Mudar a cor do botão (para verde - pago)
    botao.classList.remove('btn-pendente');
    botao.classList.add('btn-pago');
    
    // 7. Impedir novos cliques (só pode pagar uma vez)
    botao.onclick = null;
    botao.style.cursor = 'default';
}

let btn1 = document.getElementById('btnGastos');
let btn2 = document.getElementById('btnLimpar');
let res = document.getElementById('resp');

btn1.addEventListener('click', () =>{
    res.innerText = 'Rendimento: '
});
btn2.addEventListener('click', () =>{
    res.innerText = ''
})
