
import java.util.ArrayList;
import java.util.Scanner;

public class Main6 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        ArrayList<Ingresso> ingressos = new ArrayList<>();

        System.out.print("Quantos ingressos deseja cadastrar? ");
        int quantidade = scanner.nextInt();
        scanner.nextLine();

        for (int i = 0; i < quantidade; i++) {
            System.out.println("\n=== INGRESSO " + (i + 1) + " ===");
            System.out.println("1 - Ingresso VIP");
            System.out.println("2 - Meia-entrada");
            System.out.print("Escolha o tipo: ");
            int tipo = scanner.nextInt();
            scanner.nextLine();

            System.out.print("Nome do evento: ");
            String evento = scanner.nextLine();

            System.out.print("Preço base: R$ ");
            double preco = scanner.nextDouble();
            scanner.nextLine();

            if (tipo == 1) {
                System.out.print("Valor do camarote: R$ ");
                double camarote = scanner.nextDouble();
                scanner.nextLine();

                System.out.print("Tem open bar? (true/false): ");
                boolean openBar = scanner.nextBoolean();
                scanner.nextLine();

                IngressoVIP vip = new IngressoVIP(
                        evento, preco, camarote, openBar
                );

                ingressos.add(vip);

            } else if (tipo == 2) {
                System.out.print("Documento comprobatório: ");
                String documento = scanner.nextLine();

                System.out.print("Percentual de desconto (ex.: 0.5 para 50%): ");
                double desconto = scanner.nextDouble();
                scanner.nextLine();

                IngressoMeia meia = new IngressoMeia(
                        evento, preco, documento, desconto
                );

                ingressos.add(meia);

            } else {
                System.out.println("Tipo inválido. Tente novamente.");
                i--;
            }
        }

        System.out.println("\n=== RESUMO DOS INGRESSOS ===");

        for (Ingresso ingresso : ingressos) {
            System.out.println("\nEvento: " + ingresso.getNomeEvento());

            System.out.printf(
                    "Preço final: R$ %.2f%n",
                    ingresso.calcularPrecoFinal()
            );
        }

        scanner.close();
    }
}
