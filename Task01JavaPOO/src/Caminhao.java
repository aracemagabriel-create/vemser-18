
public class Caminhao extends Veiculo {

    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao,
                    double precoBase, double capacidadeCargaToneladas,
                    int quantidadeEixos) {

        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;
    }

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }

    @Override
    public double calcularImposto() {
        return getPrecoBase() * 0.05
                + (capacidadeCargaToneladas * 100)
                + (quantidadeEixos * 50);
    }
}
