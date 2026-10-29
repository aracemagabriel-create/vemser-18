
public class ContaCorrente extends ContaBancaria {
    private double limiteChequeEspecial;

    public ContaCorrente(String titular, int numeroConta, double saldo,
                         double limiteChequeEspecial) {
        super(titular, numeroConta, saldo);
        this.limiteChequeEspecial = limiteChequeEspecial;
    }

    public double getLimiteChequeEspecial() {
        return limiteChequeEspecial;
    }

    @Override
    public void sacar(double valor) {
        if (valor > 0 && valor <= getSaldo() + limiteChequeEspecial) {
            atualizarSaldo(getSaldo() - valor);
            System.out.println("Saque realizado com sucesso!");
            System.out.println("Saldo atual: R$ " + getSaldo());
        } else {
            System.out.println("Limite excedido ou valor inválido!");
        }
    }
}

