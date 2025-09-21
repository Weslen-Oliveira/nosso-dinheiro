
        // Inicializa os totais
    document.addEventListener('DOMContentLoaded', function() {
        calcularTotais();
    });
        
        // Função para mudar a situação do empréstimo
    function mudarSituacao(botao) {
        const linha = botao.parentElement.parentElement;
        const rendimento = parseFloat(linha.cells[5].textContent.replace('.', '').replace(',', '.'));
            
    if (botao.classList.contains('btn-pendente')) {
        // Muda para pago
        botao.classList.remove('btn-pendente');
        botao.classList.add('btn-pago');
        botao.textContent = 'Pago';
    } else {
        // Muda para pendente
        botao.classList.remove('btn-pago');
        botao.classList.add('btn-pendente');
        botao.textContent = 'Pendente';
    }
}
        
       