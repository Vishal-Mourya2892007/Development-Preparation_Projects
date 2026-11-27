package RGB_GAME;
import java.util.*;
class Fight{
    String name;
    int power;
    int health;
    int maxHealth;
    public Fight(String name, int health, int power){
        this.name = name;
        this.health = health;
        this.maxHealth = health;
        this.power = power;
    }
    public void heal(int amount){
        health = Math.min(health + amount, maxHealth);
        System.out.println(name + " healed " + amount + " HP. Current HP: " + health);
    }
}
class Enemys extends Fight{
    int critRate;
    int dodgeRate;
    Random random=  new Random();
    public Enemys(String name,int health , int power,int critRate,int dodgeRate){
        super(name,health,power);
        this.critRate =  critRate;
        this.dodgeRate = dodgeRate;
    }
    void fight(RGB2 hero){
        int damage = this.power + random.nextInt(10);
        boolean isCrit = random.nextInt(100) < critRate;
        if(isCrit){
            damage *= 2;
            System.out.println(name + " lands a CRITICAL HIT!");
        }
        if(hero.dodgeCheck()){
            System.out.println(hero.name + " dodged the attack!");
        }else {
            hero.health -= damage;
            hero.health = Math.max(0, hero.health);

            System.out.println(name + " attacks " + hero.name + " for " + damage + " damage!");
        }
    }
    void superAttack(RGB2 hero){
        System.out.print(name + " preparing Super Attack");
        for(int i = 0; i < 3; i++){
            System.out.print(".");
            try { Thread.sleep(400); } catch(InterruptedException e) {}
        }
        System.out.println("\nBOOM! Super Attack!");
        hero.health -= (30+random.nextInt(21));
        hero.health = Math.max(0, hero.health);
    }
    
}

class Hero extends Fight{
    int Money;
    int xp;
    int level;
    HashMap<String, Integer> inventory = new HashMap<>();
    HashMap<String, Integer> cooldowns = new HashMap<>();

    public Hero(String name ,int health,int power,int money){
        super(name,health,power);
        this.Money = money;
        this.level = 1;
        this.xp = 0;
    }
    public void gainXP(int amount){
        xp += amount;
        System.out.println(name + " gained " + amount + " XP!");
        while (xp >= level * 100) {
            xp -= level * 100;
            levelUP();
        }
    }
    public void levelUP(){
        level++;
        maxHealth += 20;
        health = maxHealth;
        power += 5;
        System.out.println("LEVEL UP! " + name + " is now level " + level + "!");
        System.out.println("Health: " + maxHealth + ", Power: " + power);
        
    }
    
    public void addItem(String item){
        inventory.put(item, inventory.getOrDefault(item, 0) + 1);
    }
    public boolean useItem(String item){
        if(inventory.getOrDefault(item,0) > 0){
            inventory.put(item, inventory.get(item) - 1);

            if(inventory.get(item) == 0){
                inventory.remove(item);
            }
            return true;
        }
        return false;
    }
    public void view(){
        System.out.println("=====INVENTORY=====");
        if(inventory.isEmpty()){
            System.out.println("Inventory Empty!");
        }else{
            for(Map.Entry<String, Integer> e : inventory.entrySet()){
                System.out.println(e.getKey() + " x" + e.getValue());
            }
        }
    }
}
