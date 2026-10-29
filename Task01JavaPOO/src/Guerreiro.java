public class Guerreiro extends Personagem {
    private int armadura;

    public Guerreiro(String nome, int vida, int nivel, int armadura) {
        super(nome, vida, nivel);
        this.armadura = armadura;
    }

    public int getArmadura() {
        return armadura;
    }

    @Override
    public void receberDano(int dano) {
        int danoFinal = dano - armadura;

        if (danoFinal < 0) {
            danoFinal = 0;
        }

        System.out.println("A armadura absorveu parte do dano!");
        super.receberDano(danoFinal);
    }
}

