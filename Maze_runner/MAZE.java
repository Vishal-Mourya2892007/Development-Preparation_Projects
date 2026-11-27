package MAZE_GAME;
import java.util.*;
class MAZE {
    protected int row;
    protected int col;
    MAZE(int row,int col){
        this.row = row;
        this.col = col;
    }
    public void set(int r, int c) {
        this.row = r;
        this.col = c;
    }
}
class ENEMY {
    MAZE pos;
    ENEMY(int r, int c) {
        pos = new MAZE(r, c);
    }
    public MAZE getPosition() {
        return pos;
    }
        
}
class Structure{
    private char grid[][];
    private int size;
    private ENEMY enemy;
    private MAZE start;
    private MAZE end;
    public int getsize(){
        return size;
    }
    public Structure(int size, Random rand) {
        maze(size, rand);
        int r, c;
        do {
            r = rand.nextInt(size);
            c = rand.nextInt(size);
        } while(grid[r][c] == '|' || (r == 0 && c == 0) || (r == size-1 && c == size-1));

        enemy = new ENEMY(r, c);
    }
    public ENEMY getEnemy() {
        return enemy;
    }
    private boolean hasPath() {
    boolean[][] visited = new boolean[size][size];
    return dfs(0, 0, visited);
    }

    private boolean dfs(int r, int c, boolean[][] visited) {
        if (r < 0 || c < 0 || r >= size || c >= size)
            return false;

        if (grid[r][c] == '|' || visited[r][c])
            return false;

        if (r == size - 1 && c == size - 1)
            return true;

        visited[r][c] = true;

        return dfs(r - 1, c, visited) ||
               dfs(r + 1, c, visited) ||
               dfs(r, c - 1, visited) ||
               dfs(r, c + 1, visited);
    }
    
    private void maze(int size,Random rand){
        this.size = size;
        grid = new char[size][size];
        generateMaze(rand);
    }
    private void generateMaze(Random rand){
    do {
        for(int i=0;i<size;i++ ){
            Arrays.fill(grid[i],'.');
        }

        for(int i=0;i<size * size / 3; i++){
            int r = rand.nextInt(size);
            int c = rand.nextInt(size);

            if((r == 0 && c == 0) || (r == size-1 && c == size-1))
                continue;

            grid[r][c] = '|';
        }

        start = new MAZE(0,0);
        end = new MAZE(size - 1, size - 1);
        grid[start.row][start.col] = 's';
        grid[end.row][end.col] = 'E';

    } while (!hasPath());
}
    public void display(MAZE playerPos){
        for(int i=0;i<size;i++){    
            for(int j=0;j<size;j++){
                if(i == playerPos.row && j == playerPos.col){
                    System.out.print("P ");
                }
                else if(i == enemy.getPosition().row && j == enemy.getPosition().col){
                    System.out.print("X ");
                }
                else{
                    System.out.print(grid[i][j] + " ");
                }
            }
            System.out.println();
        }
    }
    public void moveEnemy(Random rand) {
        for(int i=0; i<5; i++) {

            MAZE e = enemy.getPosition();
            int r = e.row;
            int c = e.col;

            int dir = rand.nextInt(4);

            int newR = r;
            int newC = c;

            switch(dir) {
                case 0: newR--; break;
                case 1: newR++; break;
                case 2: newC--; break;
                case 3: newC++; break;
            }

            if(isvalid(newR, newC) && !(newR == size-1 && newC == size-1)) {
                e.set(newR, newC);
                return;
            }
        }
    }
    public boolean isvalid(int r, int c){
        if (r < 0 || c < 0 || r >= size || c >= size)
            return false;
        return grid[r][c] != '|';
    }
     public MAZE getStart() {
        return start;
    }

    public MAZE getEnd() {
        return end;
    }   
}
class MAZE_1 {
    private MAZE pos;
    private int lives = 3;
    public MAZE_1(MAZE start) {
        pos = new MAZE(start.row, start.col);
    }

    public MAZE getPosition() {
        return pos;
    }
    public boolean move(char direction, Structure maze) {
        int newRow = pos.row;
        int newCol = pos.col;
        
        switch (direction) {
            case 'W': newRow--; break;
            case 'S': newRow++; break;
            case 'A': newCol--; break;
            case 'D': newCol++; break;
            default:
                System.out.println("Invalid key!");
                return false;
        }
         if (maze.isvalid(newRow, newCol)) {
            pos.row = newRow;
            pos.col = newCol;
            return true;
        } else {
            System.out.println("Blocked! Wall or boundary.");
            lives--; 
            System.out.println("Lives left: " + lives);

            if(lives == 0){
                System.out.println("Game Over!");
                System.exit(0);
            }
            return false;
        }
    }
}


