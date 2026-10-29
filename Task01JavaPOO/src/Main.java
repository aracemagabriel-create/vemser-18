
public class Main {
    public static void main(String[] args) {

        ProdutoFisico fisico = new ProdutoFisico("Teclado", 100.0, 3.0, 5.0);
        ProdutoDigital digital = new ProdutoDigital("E-book", 50.0, 20.0);
        ProdutoPromocional promocional = new ProdutoPromocional("Fone", 200.0, 15.0);

        System.out.println("Produto fisico: R$ " + fisico.calcularPrecoFinal());
        System.out.println("Produto digital: R$ " + digital.calcularPrecoFinal());
        System.out.println("Produto promocional: R$ " + promocional.calcularPrecoFinal());
    }
}
