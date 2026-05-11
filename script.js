// Seleciona o formulário pelo ID
const formulario = document.getElementById('meuFormulario');

formulario.addEventListener('submit', function(event) {
    // Impede o envio padrão que recarrega a página
    event.preventDefault();

    // Captura os valores dos campos
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // 1. Verificação de campos vazios
    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos antes de enviar.');
        return;
    }

    // 2. Validação de formato de e-mail (Regex básica)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('O formato do e-mail é inválido! Ex: usuario@dominio.com');
        return;
    }

    // 3. Simulação de envio com sucesso
    alert('Mensagem enviada com sucesso! (Simulação)');

    // 4. Limpa os campos após o sucesso
    formulario.reset();
});