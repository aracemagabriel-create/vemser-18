
public class IngressoVIP extends Ingresso {
    private double valorCamarote;
    private boolean temOpenBar;

    public IngressoVIP(String nomeEvento, double precoBase,
                       double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    public double getValorCamarote() {
        return valorCamarote;
    }

    public boolean isTemOpenBar() {
        return temOpenBar;
    }

    @Override
    public double calcularPrecoFinal() {
        double precoFinal = getPrecoBase() + valorCamarote;

        if (temOpenBar) {
            precoFinal += 100.0;
        }

        return precoFinal;
    }
}
