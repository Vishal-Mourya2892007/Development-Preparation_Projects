package RGB_GAME;

import java.util.*;

public class RGB3 {
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        Random random = new Random();
        boolean playAgain = true;
        System.out.println("===== WELCOME TO RGB RPG =====");

        while(playAgain) { 
            System.out.print("Enter Hero Name: ");
            String name = sc.next();
            RGB2 hero = new RGB2(name,100,20,100);
            while(true){
                System.out.println("\n1.Battle");
                System.out.println("2.Shop");
                System.out.println("3.Inventory");
                System.out.println("4.Exit");
                System.out.println("Hero Level: " + hero.level + " | HP: " + hero.health + "/" + hero.maxHealth + " | Money: " + hero.Money + " | XP: " + hero.xp);
                System.out.print("--> ");
                if(!sc.hasNextInt()){
                    System.out.println("Invalid input!");
                    sc.next();
                    continue;
                }
                int choice = sc.nextInt();
                switch(choice){
                    case 1:
                        Enemys enemy = randomEnemy();
                        System.out.println("You encounter " + enemy.name + "!");
                        battleLoop(sc, hero, enemy, random);
                        if (hero.health == 0) {
                            System.out.println("GAME OVER!");
                            System.out.print("Restart? (1.Yes / 2.No): ");
                            int restart = sc.nextInt();
                            if (restart == 2) { playAgain = false; break; }
                            else break;
                        }
                        break;
                    case 2: hero.Buy(sc); break;
                    case 3: hero.view(); break;
                    case 4: System.out.println("Thanks for playing!!"); playAgain = false; break;
                }
                if(!playAgain)break;
            }
        }
        sc.close();
    }
    static Enemys randomEnemy(){
        Random rand = new Random();
        int choice = rand.nextInt(3);
        switch (choice) {
            case 0: return new Enemys("Goblin", 80 + rand.nextInt(40), 15 + rand.nextInt(10), 5, 10);
            case 1: return new Enemys("Orc", 120 + rand.nextInt(50), 20 + rand.nextInt(10), 10, 5);
            default: return new Enemys("Assassin", 70 + rand.nextInt(30), 25 + rand.nextInt(15), 15, 20);
        }
    }
    static void battleLoop(Scanner sc, RGB2 hero, Enemys enemy, Random random){
        while (hero.health > 0 && enemy.health > 0) {
            System.out.println("\n--- Your Turn ---");
            System.out.println("1. Attack  2. Use Item  3. Run");
            int act = sc.nextInt();
            if (act == 1) hero.fight(enemy);
            else if (act == 2) { hero.usePower(sc, enemy); continue; }
            else {
                if(random.nextInt(100) < 50){
                    System.out.println("You escaped!");
                    break;
                }else{
                    System.out.println("Failed to escape!");
                }
            }

            if (enemy.health > 0) {
                System.out.println("\n--- Enemy Turn ---");
                if (random.nextBoolean()) enemy.fight(hero);
                else enemy.superAttack(hero);
            }

            System.out.println("\nHero HP: " + hero.health + "/" + hero.maxHealth);
            System.out.println(enemy.name + " HP: " + enemy.health + "/" + enemy.maxHealth);
            Iterator<Map.Entry<String, Integer>> it = hero.cooldowns.entrySet().iterator();
            while(it.hasNext()){
                Map.Entry<String, Integer> entry = it.next();
                int cd = entry.getValue() - 1;
                if(cd <= 0){
                    it.remove();
                } else {
                    entry.setValue(cd);
                }
            }
            if (enemy.health == 0) {
                System.out.println("You defeated " + enemy.name + "!");
                hero.Money += 50 + random.nextInt(51);
                hero.gainXP(50 + random.nextInt(51));
            }
        }
    }
}
