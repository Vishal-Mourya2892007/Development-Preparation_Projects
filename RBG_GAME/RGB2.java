package RGB_GAME;

import java.util.*;

public class RGB2 extends Hero {
    int critRate = 10;   
    int dodgeRate = 15; 
    Random random = new Random();

    public RGB2(String name, int health, int power, int money) {
        super(name, health, power, money);
    }

    public void fight(Fight target){
        int damage = this.power + random.nextInt(20);
        if(random.nextInt(100) < critRate){
            damage *= 2;
            System.out.println("CRITICAL HIT! Damage doubled!");
        }
        int enemyDodge = (target instanceof Enemys)?((Enemys)target).dodgeRate:10;
        if(random.nextInt(100) < enemyDodge){
            System.out.println(target.name + " dodged the attack!");
        } else {
            target.health -= damage;
            target.health = Math.max(0, target.health);
            System.out.println(name + " attacks " + target.name + " for " + damage + " damage!");
        }
    }

    public boolean dodgeCheck(){
        return random.nextInt(100) < dodgeRate;
    }
    public void usePower(Scanner sc, Fight enemy){
        if(inventory.isEmpty()){
            System.out.println("No items available!");
        }else{
            System.out.println("=== Inventory ===");
            int i = 1;
            ArrayList<String> keys = new ArrayList<>(inventory.keySet());
            for(String item : keys){
                System.out.println(i + ". " + item + " (" + inventory.get(item) + ")");
                i++;
            }
            System.out.print("--> ");
            int choice = sc.nextInt();
            if(choice < 1 || choice > keys.size()){
                System.out.println("Invalid!");
                return;
            }
            String item = keys.get(choice - 1);
            if(!useItem(item)){
                System.out.println("No item!");
                return;
            }
            switch(item){
                case "Snake Potion":
                    System.out.println("Snake Poison Attack!");
                    enemy.health -= 25;
                    System.out.println("Enemy HP "+ enemy.health);
                    break;
                case "Lava Potion":
                    System.out.println("Lava Burn!");
                    enemy.health -= 30;
                    System.out.println("Enemy HP "+ enemy.health);
                    break;
                case "Radiation Potion":
                    System.out.println("Radiation Effect!");
                    enemy.health -= 40;
                    this.health -= 10;
                    System.out.println("Enemy HP "+ enemy.health);
                    break;
                case "One Punch":
                    System.out.println("ONE PUNCH! SMASHED");
                    enemy.health -= 50;
                    System.out.println("Enemy HP "+ enemy.health);
                    break;
                case "Ultra Instinct":
                    System.out.println("ULTRA INSTINCT! SMASHED");
                    enemy.health -= 40;
                    System.out.println(name+" HP: " + health);
                    System.out.println(enemy.name + " HP: " + enemy.health);
                    if(cooldowns.getOrDefault("Ultra Instinct",0) > 0){
                        System.out.println("On Cooldown!");
                        return;
                    }
                    this.power += 10;
                    cooldowns.put("Ultra Instinct", 3);
                    break;
                case "Titan Form":
                    System.out.println("TITAN FORM! SMASHED");
                    enemy.health -= 35;
                    System.out.println("Enemy HP "+ enemy.health);
                    break;
            }
            if(enemy.health < 0) enemy.health = 0;
            if(this.health < 0) this.health = 0;
            System.out.println(enemy.name + " HP: " + enemy.health);
            System.out.println(name + " HP: " + this.health);
        }
    }
    public void Buy(Scanner sc){
        System.out.println("========SHOPPING========");
        System.out.println("1.Add health(20Rs for 50 HP)");
        System.out.println("2.Buy dangerous potion");
        System.out.println("3.Buy Super Power attack");
        System.out.print("--> ");
        int choice1 = sc.nextInt();
        switch(choice1){
            case 1:
                if(Money >= 20){
                    Money -= 20;
                    heal(50);
                    System.out.println("50 HP added!");
                }else{
                    System.out.println("Not enough money!");
                }
                break;

            case 2:
                System.out.println("1.Snake potion(10Rs)");
                System.out.println("2.Lava potion(10Rs)");
                System.out.println("3.Radiation potion(20Rs)");
                System.out.print("--> ");
                int ch2 = sc.nextInt();
                if(ch2 == 1 && Money >= 10){
                    Money -= 10;
                    addItem("Snake Potion");
                }
                else if(ch2 == 2 && Money >= 10){
                    Money -= 10;
                    addItem("Lava Potion");
                }
                else if(ch2 == 3 && Money >= 20){
                    Money -= 20;
                    addItem("Radiation Potion");
                }
                else{
                    System.out.println("Purchase Failed!");
                }
                break;

            case 3:
                System.out.println("1.One Punch (40Rs)");
                System.out.println("2.Ultra Instinct (35Rs)");
                System.out.println("3.Titan Form (30Rs)");
                System.out.print("--> ");
                int ch3 = sc.nextInt();
                if(ch3 == 1 && Money >= 40){
                    Money -= 40;
                    heal(100);
                    addItem("One Punch");
                }
                else if(ch3 == 2 && Money >= 35){
                    Money -= 35;
                    heal(100);
                    addItem("Ultra Instinct");
                }
                else if(ch3 == 3 && Money >= 30){
                    Money -= 30;
                    heal(80);
                    addItem("Titan Form");
                }
                else{
                    System.out.println("Purchase Failed!");
                }
                break;
        }
    }
}