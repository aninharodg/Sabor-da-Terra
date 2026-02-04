// PRODUTOS.JS - Controla os botões de adicionar ao carrinho

// Espera a página carregar
document.addEventListener('DOMContentLoaded', function() {
    
    // Pega todos os botões de adicionar ao carrinho
    const botoesAdicionar = document.querySelectorAll('.card-produto button');
    
    // Para cada botão, adiciona o evento de click
    botoesAdicionar.forEach(function(botao) {
        botao.addEventListener('click', function() {
            
            // Pega as informações do produto
            const cardProduto = this.closest('.card-produto');
            const nomeProduto = cardProduto.querySelector('h3').textContent;
            const precoProduto = cardProduto.querySelector('.preco').textContent;
            const imagemProduto = cardProduto.querySelector('img').src;
            
            // Cria um objeto com os dados do produto
            const produto = {
                nome: nomeProduto,
                preco: precoProduto,
                imagem: imagemProduto,
                quantidade: 1
            };
            
            // Adiciona o produto ao carrinho (salva no localStorage)
            adicionarAoCarrinho(produto);
        });
    });
    
    // Função para adicionar produto ao carrinho
    function adicionarAoCarrinho(produto) {
        // Pega o carrinho atual do localStorage (ou cria um vazio)
        let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        
        // Verifica se o produto já existe no carrinho
        let produtoExistente = carrinho.find(function(item) {
            return item.nome === produto.nome;
        });
        
        if (produtoExistente) {
            // Se já existe, aumenta a quantidade
            produtoExistente.quantidade++;
        } else {
            // Se não existe, adiciona o produto novo
            carrinho.push(produto);
        }
        
        // Salva o carrinho atualizado no localStorage
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
        
        // Atualiza o contador do carrinho (se existir)
        atualizarContadorCarrinho();
    }
    
    // Função para atualizar contador do carrinho
    function atualizarContadorCarrinho() {
        let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        let totalItens = 0;
        
        carrinho.forEach(function(item) {
            totalItens += item.quantidade;
        });
        
        // Você pode criar um elemento para mostrar a quantidade
        // Por exemplo, um número ao lado do link "Carrinho"
        console.log('Total de itens no carrinho: ' + totalItens);
    }
    
    // Função de pesquisa (barra de pesquisa)
    const barraPesquisa = document.querySelector('.barradepesquisa');
    if (barraPesquisa) {
        barraPesquisa.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const termoPesquisa = this.value.toLowerCase();
                
                if (termoPesquisa === '') {
                    alert('Digite algo para pesquisar!');
                    return;
                }
                
                alert('Você pesquisou por: ' + termoPesquisa + '\n\nFuncionalidade de pesquisa em desenvolvimento!');
            }
        });
    }
});