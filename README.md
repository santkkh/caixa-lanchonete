# 🍔 Cantina do Byte

Caixa de uma lanchonete fictícia: monte o pedido, receba o desconto, escolha o pagamento e calcule o troco.

🔗 **[Abrir o site](https://santkkh.github.io/caixa-lanchonete/)**

O projeto tem duas versões independentes que seguem a mesma lógica:

- **Web** (HTML, CSS e JavaScript), com cardápio em lousa e comanda de papel.
- **Terminal** (Java).

## Funcionalidades

- Cardápio com quatro produtos
- Soma automática do pedido
- 10% de desconto em pedidos a partir de R$ 50,00
- Pagamento em Pix, cartão ou dinheiro (somente simulação)
- Cálculo de troco e bloqueio de valor insuficiente
- Aumentar e diminuir a quantidade de itens (versão web)

## Como rodar

### Versão web

Abra o arquivo `index.html` no navegador. Não precisa instalar nada.

### Versão Java

É preciso ter o JDK instalado.

```bash
cd java
javac -encoding UTF-8 CaixaLanchonete.java
java CaixaLanchonete
```

> Em computadores configurados em português, o Java espera **vírgula** nas casas decimais (`50,00`). Em inglês, ponto (`50.00`).

## Estrutura

```
caixa-lanchonete/
├── index.html
├── style.css
├── script.js
├── java/
│   └── CaixaLanchonete.java
└── README.md
```

## Conceitos praticados

- **Java:** `Scanner`, menu com `do-while`, validação com `while`, `equalsIgnoreCase`, contador e acumulador
- **JavaScript:** lista de objetos, criação de elementos na página, eventos e cálculo em centavos
- **HTML e CSS:** CSS Grid, gradientes, máscara para a borda serrilhada e layout responsivo

## Próximas melhorias

- [ ] Cadastrar novos produtos pela tela
- [ ] Guardar o histórico de pedidos
- [ ] Tratar letras digitadas no lugar de números na versão Java

## Autor

**Gabriel Araújo**, estudante de Sistemas de Informação na Unitins (Palmas/TO).
