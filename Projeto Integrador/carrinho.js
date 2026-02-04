// CARRINHO.JS - Controla as funcionalidades do carrinho

// Espera a página carregar completamente
document.addEventListener('DOMContentLoaded', function() {
    
    // Carrega os produtos do localStorage ao abrir a página
    carregarCarrinho();
    
    // Função para carregar produtos do localStorage
    function carregarCarrinho() {
        const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        const containerCarrinho = document.querySelector('.carrinho');
        
        // Limpa os produtos de exemplo (se existirem)
        const produtosExemplo = containerCarrinho.querySelectorAll('.produto');
        produtosExemplo.forEach(function(prod) {
            prod.remove();
        });
        
        // Se o carrinho estiver vazio
        if (carrinho.length === 0) {
            const mensagemVazio = document.createElement('p');
            mensagemVazio.style.textAlign = 'center';
            mensagemVazio.style.padding = '30px';
            mensagemVazio.style.fontSize = '18px';
            mensagemVazio.textContent = 'Seu carrinho está vazio. Adicione produtos para continuar!';
            containerCarrinho.insertBefore(mensagemVazio, containerCarrinho.firstChild);
            return;
        }
        
        // Adiciona cada produto do carrinho na página
        carrinho.forEach(function(produto, index) {
            const produtoHTML = criarProdutoHTML(produto, index);
            containerCarrinho.insertBefore(produtoHTML, containerCarrinho.querySelector('hr'));
        });
        
        // Adiciona eventos aos produtos carregados
        adicionarEventosProdutos();
        
        // Atualiza o total
        atualizarTotal();
    }
    
    // Função para criar o HTML de um produto
    function criarProdutoHTML(produto, index) {
        const div = document.createElement('div');
        div.className = 'produto';
        div.setAttribute('data-index', index);
        
        div.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            
            <div class="info">
                <p class="nome">${produto.nome}</p>
                <p class="preco">${produto.preco}</p>
            </div>
            
            <div class="quantidade">
                <button class="btn-qtd">-</button>
                <span>${produto.quantidade}</span>
                <button class="btn-qtd">+</button>
            </div>
            
            <a href="#" class="excluir">Excluir</a>
        `;
        
        return div;
    }
    
    // Função para adicionar eventos aos produtos
    function adicionarEventosProdutos() {
        const produtos = document.querySelectorAll('.produto');
        
        produtos.forEach(function(produto) {
            const botoes = produto.querySelectorAll('.btn-qtd');
            const quantidade = produto.querySelector('.quantidade span');
            const botaoExcluir = produto.querySelector('.excluir');
            const index = produto.getAttribute('data-index');
            
            // Botão de diminuir (-)
            botoes[0].addEventListener('click', function() {
                let valor = parseInt(quantidade.textContent);
                if (valor > 1) {
                    valor--;
                    quantidade.textContent = valor;
                    atualizarQuantidadeLocalStorage(index, valor);
                    atualizarTotal();
                }
            });
            
            // Botão de aumentar (+)
            botoes[1].addEventListener('click', function() {
                let valor = parseInt(quantidade.textContent);
                valor++;
                quantidade.textContent = valor;
                atualizarQuantidadeLocalStorage(index, valor);
                atualizarTotal();
            });
            
            // Botão de excluir
            botaoExcluir.addEventListener('click', function(e) {
                e.preventDefault();
                if (confirm('Deseja remover este produto do carrinho?')) {
                    removerProdutoLocalStorage(index);
                    produto.remove();
                    atualizarTotal();
                    
                    // Se não tiver mais produtos, recarrega a página
                    if (document.querySelectorAll('.produto').length === 0) {
                        location.reload();
                    }
                }
            });
        });
    }
    
    // Função para atualizar quantidade no localStorage
    function atualizarQuantidadeLocalStorage(index, novaQuantidade) {
        let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        if (carrinho[index]) {
            carrinho[index].quantidade = novaQuantidade;
            localStorage.setItem('carrinho', JSON.stringify(carrinho));
        }
    }
    
    // Função para remover produto do localStorage
    function removerProdutoLocalStorage(index) {
        let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        carrinho.splice(index, 1);
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
    }
    
    // Função para atualizar o total do carrinho
    function atualizarTotal() {
        const produtosRestantes = document.querySelectorAll('.produto');
        let subtotal = 0;
        
        produtosRestantes.forEach(function(prod) {
            const precoTexto = prod.querySelector('.preco').textContent;
            const preco = parseFloat(precoTexto.replace('R$', '').replace('kg', '').replace('un', '').replace(',', '.').trim());
            const qtd = parseInt(prod.querySelector('.quantidade span').textContent);
            subtotal += preco * qtd;
        });
        
        const frete = subtotal > 0 ? 10.00 : 0;
        const total = subtotal + frete;
        
        // Atualiza os valores na tela
        const resumoSubtotal = document.querySelector('.resumo p:nth-child(1) span');
        const resumoTotal = document.querySelector('.resumo .total span');
        
        if (resumoSubtotal && resumoTotal) {
            resumoSubtotal.textContent = 'R$ ' + subtotal.toFixed(2).replace('.', ',');
            resumoTotal.textContent = 'R$ ' + total.toFixed(2).replace('.', ',');
        }
    }
    
    // ========== VALIDAÇÕES DOS CAMPOS ==========
    
    // Campo NOME - apenas letras e espaços
    const campoNome = document.getElementById('nome');
    if (campoNome) {
        campoNome.addEventListener('input', function() {
            this.value = this.value.replace(/[0-9!@#$%^&*()_+=\[\]{};':"\\|,.<>?]/g, '');
        });
    }
    
    // Campo CEP - apenas números com máscara
    const campoCep = document.getElementById('cep');
    if (campoCep) {
        campoCep.addEventListener('input', function() {
            let valor = this.value.replace(/\D/g, '');
            
            if (valor.length <= 8) {
                valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
                this.value = valor;
            } else {
                this.value = valor.substring(0, 9);
            }
        });
    }
    
    // Campo NÚMERO - apenas números
    const campoNumero = document.getElementById('numero');
    if (campoNumero) {
        campoNumero.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '');
        });
    }
    
    // Campo ENDEREÇO - letras, números e caracteres comuns
    const campoEndereco = document.getElementById('endereco');
    if (campoEndereco) {
        campoEndereco.addEventListener('input', function() {
            this.value = this.value.replace(/[^a-záàâãéèêíïóôõöúçñA-ZÁÀÂÃÉÈÊÍÏÓÔÕÖÚÇÑ0-9\s,.º-]/g, '');
        });
    }
    
    // Campo BAIRRO - apenas letras e espaços
    const campoBairro = document.getElementById('bairro');
    if (campoBairro) {
        campoBairro.addEventListener('input', function() {
            this.value = this.value.replace(/[^a-záàâãéèêíïóôõöúçñA-ZÁÀÂÃÉÈÊÍÏÓÔÕÖÚÇÑ\s]/g, '');
        });
    }
    
    // Campo CIDADE - apenas letras e espaços
    const campoCidade = document.getElementById('cidade');
    if (campoCidade) {
        campoCidade.addEventListener('input', function() {
            this.value = this.value.replace(/[^a-záàâãéèêíïóôõöúçñA-ZÁÀÂÃÉÈÊÍÏÓÔÕÖÚÇÑ\s]/g, '');
        });
    }
    
    // Campo ESTADO - apenas letras, máximo 2 caracteres, converte para maiúscula
    const campoEstado = document.getElementById('estado');
    if (campoEstado) {
        campoEstado.addEventListener('input', function() {
            this.value = this.value.replace(/[^a-zA-Z]/g, '').toUpperCase();
            if (this.value.length > 2) {
                this.value = this.value.substring(0, 2);
            }
        });
    }
    
    // Campo TELEFONE - apenas números com máscara
    const campoTelefone = document.getElementById('telefone');
    if (campoTelefone) {
        campoTelefone.addEventListener('input', function() {
            let valor = this.value.replace(/\D/g, '');
            
            if (valor.length <= 11) {
                if (valor.length <= 10) {
                    valor = valor.replace(/^(\d{2})(\d)/, '($1) $2');
                    valor = valor.replace(/(\d{4})(\d)/, '$1-$2');
                } else {
                    valor = valor.replace(/^(\d{2})(\d)/, '($1) $2');
                    valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
                }
                this.value = valor;
            } else {
                this.value = valor.substring(0, 15);
            }
        });
    }
    
    // Botão finalizar compra com validações completas
    const botaoFinalizar = document.querySelector('.finalizar');
    if (botaoFinalizar) {
        botaoFinalizar.addEventListener('click', function() {
            
            // Verifica se tem produtos no carrinho
            const produtosRestantes = document.querySelectorAll('.produto');
            if (produtosRestantes.length === 0) {
                alert('Seu carrinho está vazio!');
                return;
            }
            
            // Pega todos os valores dos campos
            const nome = campoNome ? campoNome.value.trim() : '';
            const cep = campoCep ? campoCep.value.trim() : '';
            const numero = campoNumero ? campoNumero.value.trim() : '';
            const endereco = campoEndereco ? campoEndereco.value.trim() : '';
            const bairro = campoBairro ? campoBairro.value.trim() : '';
            const cidade = campoCidade ? campoCidade.value.trim() : '';
            const estado = campoEstado ? campoEstado.value.trim() : '';
            const telefone = campoTelefone ? campoTelefone.value.trim() : '';
            
            // Validações de campos obrigatórios
            if (!nome) {
                alert('Por favor, preencha o nome completo!');
                if (campoNome) campoNome.focus();
                return;
            }
            
            if (nome.split(' ').length < 2) {
                alert('Por favor, digite seu nome completo (nome e sobrenome)!');
                if (campoNome) campoNome.focus();
                return;
            }
            
            if (!cep) {
                alert('Por favor, preencha o CEP!');
                if (campoCep) campoCep.focus();
                return;
            }
            
            if (cep.replace(/\D/g, '').length !== 8) {
                alert('CEP inválido! O CEP deve ter 8 dígitos.');
                if (campoCep) campoCep.focus();
                return;
            }
            
            if (!numero) {
                alert('Por favor, preencha o número do endereço!');
                if (campoNumero) campoNumero.focus();
                return;
            }
            
            if (!endereco) {
                alert('Por favor, preencha o endereço!');
                if (campoEndereco) campoEndereco.focus();
                return;
            }
            
            if (!bairro) {
                alert('Por favor, preencha o bairro!');
                if (campoBairro) campoBairro.focus();
                return;
            }
            
            if (!cidade) {
                alert('Por favor, preencha a cidade!');
                if (campoCidade) campoCidade.focus();
                return;
            }
            
            if (!estado) {
                alert('Por favor, preencha o estado (UF)!');
                if (campoEstado) campoEstado.focus();
                return;
            }
            
            if (estado.length !== 2) {
                alert('Estado inválido! Digite a sigla com 2 letras (ex: SP, RJ, MG).');
                if (campoEstado) campoEstado.focus();
                return;
            }
            
            if (!telefone) {
                alert('Por favor, preencha o telefone!');
                if (campoTelefone) campoTelefone.focus();
                return;
            }
            
            const telefoneLimpo = telefone.replace(/\D/g, '');
            if (telefoneLimpo.length < 10 || telefoneLimpo.length > 11) {
                alert('Telefone inválido! Digite um telefone válido com DDD.');
                if (campoTelefone) campoTelefone.focus();
                return;
            }
            
            // Verifica se selecionou forma de pagamento
            const pagamentoSelecionado = document.querySelector('input[name="pagamento"]:checked');
            if (!pagamentoSelecionado) {
                alert('Por favor, selecione uma forma de pagamento!');
                return;
            }
            
            // Se tudo ok, finaliza e limpa o carrinho
            alert('Pedido realizado com sucesso!\n\nEm breve você receberá a confirmação por e-mail.\n\nObrigado por comprar no Sabor da Terra!');
            
            // Limpa o carrinho do localStorage
            localStorage.removeItem('carrinho');
            
            window.location.href = 'pedido.html';
        });
    }
    
    // Botão alterar endereço
    const botaoAlterar = document.querySelector('.btn-alterar');
    if (botaoAlterar) {
        botaoAlterar.addEventListener('click', function() {
            alert('Funcionalidade de alterar endereço em desenvolvimento!');
        });
    }
});