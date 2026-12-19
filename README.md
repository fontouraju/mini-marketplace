# Girls Tech - Mini Marketplace

Loja virtual com o tema **Girls Tech**: acessórios de tecnologia (teclado, mouse, headphone, webcam e mais) em tons de rosa, pensados para mulheres que programam, jogam e criam.

Projeto Final Integrador da disciplina de desenvolvimento web.

🔗 **Site publicado:** https://fontouraju.github.io/mini-marketplace/

## Funcionalidades

- Vitrine de produtos gerada dinamicamente com JavaScript a partir de um array de objetos
- Carrinho de compras em aba lateral, com adição e remoção de itens e cálculo do valor total
- Carrinho salvo no `localStorage`: os itens continuam ali após atualizar a página (F5)
- Checkout com busca automática de endereço pelo CEP usando a API do ViaCEP
- Validação do CEP e tratamento de erros (CEP inválido, CEP inexistente e falha de rede)
- Mensagem de confirmação ao finalizar o pedido, com o carrinho sendo esvaziado
- Layout responsivo para computador, tablet e celular

## Tecnologias utilizadas

- **HTML5** semântico
- **CSS3** com Flexbox e Grid
- **JavaScript (ES6+)**: manipulação do DOM, `localStorage`, `fetch` com `async/await`
- **API ViaCEP** para consulta de endereços
- **Git e GitHub Pages** para versionamento e publicação

## Estrutura do projeto

```
mini-marketplace/
├── index.html
├── style.css
├── script.js
├── imagens/
└── README.md
```

## Como executar

1. Clone o repositório:
   ```
   git clone https://github.com/fontouraju/mini-marketplace.git
   ```
2. Abra o arquivo `index.html` no navegador.

## Autora

Feito por **Julia Fontoura** - [GitHub](https://github.com/fontouraju)