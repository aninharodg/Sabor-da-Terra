// LOGIN.JS - Controla o formulário de login

document.addEventListener('DOMContentLoaded', function() {
    
    // Pega o formulário
    const formulario = document.querySelector('form');
    
    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            // Impede o envio padrão do formulário
            e.preventDefault();
            
            // Pega os valores dos campos
            const email = document.getElementById('email').value;
            const senha = document.getElementById('senha').value;
            
            // Se passou nas validações
            alert('Login realizado com sucesso!');
        });
    }
});