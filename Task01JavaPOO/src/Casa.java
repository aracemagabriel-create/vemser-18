
public class Casa extends Imovel {
    private double tamanhoQuintal;
    private boolean possuiPiscina;

    public Casa(String endereco, double areaTotal,
                double valorBaseAluguel, double tamanhoQuintal,
                boolean possuiPiscina) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

    public boolean isPossuiPiscina() {
        return possuiPiscina;
    }

    @Override
    public double calcularValorTotalLocacao() {
        double valorTotal = getValorBaseAluguel();

        if (possuiPiscina) {
            valorTotal += 300.0;
        }

        return valorTotal;
    }
}

