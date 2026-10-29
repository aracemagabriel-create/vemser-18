
import java.util.Scanner;

public class Main5 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        Imovel[] portfolio = new Imovel[2];

        for (int i = 0; i < portfolio.length; i++) {
            System.out.println("\nCadastro do imóvel " + (i + 1));
            System.out.println("1 - Apartamento");
            System.out.println("2 - Casa");
            System.out.print("Escolha o tipo: ");
            int tipo = scanner.nextInt();
            scanner.nextLine();

            System.out.print("Endereço: ");
            String endereco = scanner.nextLine();

            System.out.print("Área total em m²: ");
            double area = scanner.nextDouble();

            System.out.print("Valor base do aluguel: R$ ");
            double aluguel = scanner.nextDouble();

            if (tipo == 1) {
                System.out.print("Número do andar: ");
                int andar = scanner.nextInt();

                System.out.print("Valor do condomínio: R$ ");
                double condominio = scanner.nextDouble();

                portfolio[i] = new Apartamento(
                        endereco, area, aluguel, andar, condominio
                );

            } else if (tipo == 2) {
                System.out.print("Tamanho do quintal em m²: ");
                double quintal = scanner.nextDouble();

                System.out.print("Possui piscina? (true/false): ");
                boolean piscina = scanner.nextBoolean();

                portfolio[i] = new Casa(
                        endereco, area, aluguel, quintal, piscina
                );

            } else {
                System.out.println("Tipo inválido. Cadastre novamente.");
                i--;
            }

            scanner.nextLine();
        }

        System.out.println("\n=== IMÓVEIS CADASTRADOS ===");

        for (int i = 0; i < portfolio.length; i++) {
            Imovel imovel = portfolio[i];

            System.out.println("\nEndereço: " + imovel.getEndereco());
            System.out.println("Área: " + imovel.getAreaTotal() + " m²");
            System.out.printf(
                    "Valor total da locação: R$ %.2f%n",
                    imovel.calcularValorTotalLocacao()
            );
        }

        scanner.close();
    }
}
