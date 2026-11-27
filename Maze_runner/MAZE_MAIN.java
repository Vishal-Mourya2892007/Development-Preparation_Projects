package MAZE_GAME;
import java.util.*;
public class MAZE_MAIN {
    public static void main(String[] args) {
        int score = 0;
        
        Scanner sc = new Scanner(System.in);
        
        Random rand = new Random();
        
        System.out.println("Enter the size of maze: ");
        
        int size= sc.nextInt();
        
        Structure obj = new Structure(size,rand);
        
        MAZE_1 player = new MAZE_1(obj.getStart());
        
        long startTime = System.currentTimeMillis();
        
        System.out.println("=== MAZE SOLVER GAME ===");
        
        System.out.println("Controls: W (up), S (down), A (left), D (right)");
        while(true){
            
            obj.display(player.getPosition());
            
            System.out.print("Move: ");
            
            char move = sc.next().toUpperCase().charAt(0);
            
            boolean moved = player.move(move, obj);
            obj.moveEnemy(rand);
            MAZE p = player.getPosition();
            MAZE e = obj.getEnemy().getPosition();

            if(p.row == e.row && p.col == e.col){
                System.out.println("Enemy caught you! Game Over!");
                break;
            }
            if(moved){
                score++;
            }
            MAZE end = obj.getEnd();
            
            if (p.row == end.row && p.col == end.col) {

                long endTime = System.currentTimeMillis(); 

                long totalTime = (endTime - startTime) / 1000;

                System.out.println("You reached the END! You WIN!");
                System.out.println("Score: " + score);
                System.out.println("Time Taken: " + totalTime + " seconds");

                break;
            }
        }
        sc.close();
        }
    }

