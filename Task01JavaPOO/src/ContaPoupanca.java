
public class ContaPoupanca extends ContaBancaria {

    public ContaPoupanca(String titular, int numeroConta, double saldo) {
        super(titular, numeroConta, saldo);
    }

    @Override
    public void sacar(double valor) {
        if (valor > 0 && valor <= getSaldo()) {
            super.sacar(valor);
        } else {
            System.out.println("Saldo insuficiente ou valor inválido!");
        }
    }

    public void renderRendimento(double taxa) {
        if (taxa > 0) {
            double rendimento = getSaldo() * taxa / 100;
            atualizarSaldo(getSaldo() + rendimento);

            System.out.println("Rendimento: R$ " + rendimento);
            System.out.println("Saldo atualizado: R$ " + getSaldo());
        } else {
            System.out.println("Taxa de rendimento inválida!");
        }
    }
}

