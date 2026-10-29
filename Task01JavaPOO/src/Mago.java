public class Mago extends Personagem {
    private int mana;

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    public void ataqueEspecial() {
        if (mana >= 10) {
            mana -= 10;

            System.out.println(getNome() + " lançou um ataque mágico!");
            System.out.println("Mana restante: " + mana);
        } else {
            System.out.println(getNome() + " não tem mana suficiente!");
        }
    }
}
