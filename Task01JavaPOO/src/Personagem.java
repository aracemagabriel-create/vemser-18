
public class Personagem {
    private String nome;
    private int vida;
    private int nivel;

    public Personagem(String nome, int vida, int nivel) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
    }

    public String getNome() {
        return nome;
    }

    public int getVida() {
        return vida;
    }

    public int getNivel() {
        return nivel;
    }

    public void receberDano(int dano) {
        if (dano > 0) {
            vida = vida - dano;

            if (vida < 0) {
                vida = 0;
            }
        }

        System.out.println(nome + " recebeu " + dano + " de dano.");
        System.out.println("Vida atual: " + vida);
    }

    public void atacar() {
        System.out.println(nome + " realizou um ataque!");
    }
}

