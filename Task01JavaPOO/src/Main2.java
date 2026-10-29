
import java.util.Scanner;

public class Main2 {
    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);

        Veiculo[] frota = new Veiculo[2];

        System.out.println("=== CADASTRO DE CARRO ===");

        System.out.print("Marca: ");
        String marcaCarro = scanner.nextLine();

        System.out.print("Modelo: ");
        String modeloCarro = scanner.nextLine();

        System.out.print("Ano de fabricação: ");
        int anoCarro = Integer.parseInt(scanner.nextLine());

        System.out.print("Preço base: ");
        double precoCarro = Double.parseDouble(scanner.nextLine());

        System.out.print("Quantidade de portas: ");
        int portas = Integer.parseInt(scanner.nextLine());

        System.out.print("Tem ar-condicionado? (true/false): ");
        boolean arCondicionado = Boolean.parseBoolean(scanner.nextLine());

        frota[0] = new Carro(
                marcaCarro, modeloCarro, anoCarro,
                precoCarro, portas, arCondicionado
        );

        System.out.println("\n=== CADASTRO DE CAMINHÃO ===");

        System.out.print("Marca: ");
        String marcaCaminhao = scanner.nextLine();

        System.out.print("Modelo: ");
        String modeloCaminhao = scanner.nextLine();

        System.out.print("Ano de fabricação: ");
        int anoCaminhao = Integer.parseInt(scanner.nextLine());

        System.out.print("Preço base: ");
        double precoCaminhao = Double.parseDouble(scanner.nextLine());

        System.out.print("Capacidade de carga em toneladas: ");
        double capacidade = Double.parseDouble(scanner.nextLine());

        System.out.print("Quantidade de eixos: ");
        int eixos = Integer.parseInt(scanner.nextLine());

        frota[1] = new Caminhao(
                marcaCaminhao, modeloCaminhao, anoCaminhao,
                precoCaminhao, capacidade, eixos
        );

        System.out.println("\n=== DADOS DA FROTA ===");

        for (int i = 0; i < frota.length; i++) {
            System.out.println("\nVeículo " + (i + 1));
            frota[i].exibirDados();

            if (frota[i] instanceof Carro) {
                Carro carro = (Carro) frota[i];
                System.out.println("Portas: " + carro.getQuantidadePortas());
                System.out.println("Ar-condicionado: " + carro.isTemArCondicionado());
            }

            if (frota[i] instanceof Caminhao) {
                Caminhao caminhao = (Caminhao) frota[i];
                System.out.println("Capacidade: "
                        + caminhao.getCapacidadeCargaToneladas() + " toneladas");
                System.out.println("Eixos: " + caminhao.getQuantidadeEixos());
            }
        }

        scanner.close();
    }
}

