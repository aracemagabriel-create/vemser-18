public class Main3 {
    public static void main(String[] args) {

        Guerreiro guerreiro = new Guerreiro("Arthur", 100, 5, 5);
        Mago mago = new Mago("Merlin", 80, 5, 30);
        Arqueiro arqueiro = new Arqueiro("Legolas", 90, 5);

        System.out.println("=== GUERREIRO ===");
        guerreiro.atacar();
        guerreiro.receberDano(12);

        System.out.println();

        System.out.println("=== MAGO ===");
        mago.atacar();
        mago.ataqueEspecial();

        System.out.println();

        System.out.println("=== ARQUEIRO ===");
        arqueiro.atacar();
    }
}

