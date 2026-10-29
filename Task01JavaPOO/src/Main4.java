
public class Main4 {
    public static void main(String[] args) {

        ContaCorrente corrente = new ContaCorrente(
                "Gabriel", 101, 100.0, 200.0
        );

        ContaPoupanca poupanca = new ContaPoupanca(
                "Maria", 202, 1000.0
        );

        System.out.println("=== CONTA CORRENTE ===");
        System.out.println("Titular: " + corrente.getTitular());
        System.out.println("Saldo inicial: R$ " + corrente.getSaldo());

        corrente.sacar(150.0);

        System.out.println("Saldo final: R$ " + corrente.getSaldo());

        System.out.println();

        System.out.println("=== CONTA POUPANÇA ===");
        System.out.println("Titular: " + poupanca.getTitular());
        System.out.println("Saldo inicial: R$ " + poupanca.getSaldo());

        poupanca.depositar(200.0);
        poupanca.sacar(100.0);
        poupanca.renderRendimento(5.0);

        System.out.println("Saldo final: R$ " + poupanca.getSaldo());
    }
}
