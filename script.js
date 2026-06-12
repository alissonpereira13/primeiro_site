// Aguarda o carregamento do documento
document.addEventListener("DOMContentLoaded", function() {
    
    // Seleciona os elementos do HTML
    const botaoCalcular = document.getElementById("btn-calcular");
    const resultado = document.getElementById("resultado-calculo");

    // Adiciona o evento de clique ao botão
    botaoCalcular.addEventListener("click", function() {
        // Simulação de dados reais: o plantio direto com palha pode economizar muita água
        const economiaLitros PorHectare = 120000; // Exemplo hipotético de economia em um ciclo

        // Altera o texto e exibe o resultado na tela
        resultado.textContent = `A cobertura de palha pode economizar cerca de ${economiaLitrosPorHectare.toLocaleString('pt-BR')} litros de água por hectare em comparação ao solo descoberto!`;
        
        // Remove a classe que escondia o texto
        resultado.classList.remove("escondido");
    });
});