
import java.util.Random;

public class Arqueiro extends Personagem {

    public Arqueiro(String nome, int vida, int nivel) {
        super(nome, vida, nivel);
    }

    @Override
    public void atacar() {
        Random random = new Random();

        int chance = random.nextInt(100);

        if (chance < 25) {
            System.out.println(getNome() + " acertou um ATAQUE CRÍTICO!");
        } else {
            System.out.println(getNome() + " realizou um ataque normal!");
        }
    }
}
