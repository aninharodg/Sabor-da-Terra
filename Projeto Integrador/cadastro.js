// CADASTRO.JS - Controla o formulário de cadastro

document.addEventListener('DOMContentLoaded', function() {
    
    // Pega o botão de cadastrar
    const botaoCadastrar = document.querySelector('button[type="button"]');
    
    if (botaoCadastrar) {
        botaoCadastrar.addEventListener('click', function() {
            
            // Pega os valores dos campos
            const nome = document.getElementById('nome').value;
            const cpf = document.getElementById('cpf').value;
            const email = document.getElementById('email').value;
            const senha = document.getElementById('senha').value;
            const telefone = document.getElementById('telefone').value;
            const endereco = document.getElementById('endereco').value;
            
            // Validações
            if (nome === '') {
                alert('Por favor, digite seu nome!');
                return;
            }
            
            if (cpf === '') {
                alert('Por favor, digite seu CPF!');
                return;
            }
            
            // Validação simples de CPF (apenas verifica se tem 11 números)
            const cpfNumeros = cpf.replace(/\D/g, '');
            if (cpfNumeros.length !== 11) {
                alert('CPF deve ter 11 dígitos!');
                return;
            }
            
            if (email === '') {
                alert('Por favor, digite seu e-mail!');
                return;
            }
            
            // Validação de e-mail
            if (!email.includes('@') || !email.includes('.')) {
                alert('E-mail inválido!');
                return;
            }
            
            if (senha === '') {
                alert('Por favor, digite sua senha!');
                return;
            }
            
            if (senha.length < 6) {
                alert('A senha deve ter no mínimo 6 caracteres!');
                return;
            }
            
            if (telefone === '') {
                alert('Por favor, digite seu telefone!');
                return;
            }
            
            if (endereco === '') {
                alert('Por favor, digite seu endereço!');
                return;
            }
            
            // Se passou em todas as validações
            alert('Cadastro realizado com sucesso!');
            window.location.href = 'telalogin.html';
        });
    }
    
    // Máscara para CPF (coloca pontos e traço automaticamente)
    const campoCpf = document.getElementById('cpf');
    if (campoCpf) {
        campoCpf.addEventListener('input', function() {
            let valor = this.value.replace(/\D/g, '');
            
            if (valor.length <= 11) {
                valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
                valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
                valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
                this.value = valor;
            }
        });
    }
    
    // Máscara para telefone
    const campoTelefone = document.getElementById('telefone');
    if (campoTelefone) {
        campoTelefone.addEventListener('input', function() {
            let valor = this.value.replace(/\D/g, '');
            
            if (valor.length <= 11) {
                valor = valor.replace(/^(\d{2})(\d)/, '($1) $2');
                valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
                this.value = valor;
            }
        });
    }
});