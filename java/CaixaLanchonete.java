import java.util.Scanner;

public class CaixaLanchonete {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int opcao, quantidade;
        double preco;

        // contador de itens e acumulador do pedido
        int qtdItens = 0;
        double subtotal = 0;

        System.out.println("=== CANTINA DO BYTE ===");

        // o menu aparece pelo menos uma vez, por isso do-while
        do {
            System.out.println("\n1 - X-Salada      R$ 15,00");
            System.out.println("2 - Pastel        R$  8,00");
            System.out.println("3 - Suco natural  R$  7,00");
            System.out.println("4 - Refrigerante  R$  6,00");
            System.out.println("0 - Fechar pedido");
            System.out.print("Escolha: ");
            opcao = sc.nextInt();

            preco = 0;

            if (opcao == 1) {
                preco = 15;
            } else if (opcao == 2) {
                preco = 8;
            } else if (opcao == 3) {
                preco = 7;
            } else if (opcao == 4) {
                preco = 6;
            } else if (opcao != 0) {
                System.out.println("Opção inválida.");
            }

            if (preco > 0) {
                do {
                    System.out.print("Quantidade: ");
                    quantidade = sc.nextInt();
                    if (quantidade <= 0) {
                        System.out.println("Digite um número maior que zero.");
                    }
                } while (quantidade <= 0);

                subtotal += preco * quantidade;
                qtdItens += quantidade;
                System.out.printf("Subtotal: R$ %.2f%n", subtotal);
            }
        } while (opcao != 0);

        if (qtdItens == 0) {
            System.out.println("\nPedido vazio. Volte sempre!");
        } else {
            double total = subtotal;

            // 10% de desconto em pedidos a partir de R$ 50
            if (subtotal >= 50) {
                total = subtotal * 90 / 100;
            }

            System.out.println("\n=== COMANDA ===");
            System.out.println("Itens: " + qtdItens);
            System.out.printf("Subtotal: R$ %.2f%n", subtotal);
            System.out.printf("Desconto: R$ %.2f%n", subtotal - total);
            System.out.printf("Total: R$ %.2f%n", total);

            System.out.print("\nPagamento [P] Pix [C] Cartão [D] Dinheiro: ");
            String pagamento = sc.next();

            while (!pagamento.equalsIgnoreCase("P")
                    && !pagamento.equalsIgnoreCase("C")
                    && !pagamento.equalsIgnoreCase("D")) {
                System.out.print("Opção inválida. Digite P, C ou D: ");
                pagamento = sc.next();
            }

            if (pagamento.equalsIgnoreCase("D")) {
                double recebido;
                do {
                    System.out.print("Valor recebido: ");
                    recebido = sc.nextDouble();
                    if (recebido < total) {
                        System.out.println("Valor menor que o total.");
                    }
                } while (recebido < total);

                System.out.printf("Troco: R$ %.2f%n", recebido - total);
            }

            System.out.println("Pedido fechado. Bom apetite!");
        }

        sc.close();
    }
}
