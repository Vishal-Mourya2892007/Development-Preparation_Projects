package SNAKE_GAMEE;
import javax.swing.*;
import java.awt.*;
import java.awt.event.*;
import java.util.Random;

public class SNAKE_GAME extends JPanel implements ActionListener{
    
    static final int WIDTH = 600;
    static final int HEIGHT = 600;
    static final int UNIT_SIZE = 25;
    static final int GAME_UNITS = (WIDTH * HEIGHT) / (UNIT_SIZE * UNIT_SIZE);
    static final int delay = 150;
    
    final int x[] = new int[GAME_UNITS];
    final int y[] = new int[GAME_UNITS];
    
    int bodyparts = 2;
    int applesEaten;
    int appleX;
    int appleY;
    char direction = 'R';
    boolean running = false;
    Timer timer;
    Random random;
    
    SNAKE_GAME(){
        random = new Random();
        this.setPreferredSize(new Dimension(WIDTH, HEIGHT));
        this.setBackground(Color.black);
        this.setFocusable(true);
        this.addKeyListener(new MyKeyAdapter());
        startgame();
    }
    public void startgame(){
        newApple();
        running = true;
        timer = new Timer(delay,this);
        timer.start();
    }
    public void paintComponent(Graphics g){
        super.paintComponent(g);
        draw(g);
    }
    public void draw(Graphics g){
        if(running){
            g.setColor(Color.red);
            g.fillOval(appleX,appleY,UNIT_SIZE,UNIT_SIZE);
            for(int i=0; i<bodyparts; i++){
                if(i ==0 ){
                    g.setColor(Color.GREEN);
                }else{
                    g.setColor(new Color(45,180,0));
                    
                }
                g.fillRect(x[i], y[i], UNIT_SIZE, UNIT_SIZE);
            }
        }else{
            gameOver(g);
        }
    }
    public void newApple(){
        appleX = random.nextInt((int)(WIDTH/UNIT_SIZE))*UNIT_SIZE;
        appleY = random.nextInt((int)(HEIGHT/UNIT_SIZE)) * UNIT_SIZE;
    }
    public void move(){
        for(int i=bodyparts;i>0; i--){
            x[i] = x[i-1];
            y[i] = y[i-1];
        }
        switch(direction){
            case 'U': y[0] -= UNIT_SIZE; break;
            case 'D': y[0] += UNIT_SIZE; break;
            case 'L': x[0] -= UNIT_SIZE; break;
            case 'R': x[0] += UNIT_SIZE; break;
        }
    }
    
    public void checkApple(){
        if((x[0]  == appleX) && (y[0]==appleY)){
            bodyparts++;
            applesEaten++;
            newApple();
        }
    }
    public void checkCollisions(){
        for(int i=bodyparts;i>0;i--){
            if ((x[0] == x[i]) && (y[0] == y[i])) {
                running = false;
            }
        }
        if (x[0] < 0 || x[0] >= WIDTH || y[0] < 0 || y[0] >= HEIGHT) {
            running = false;
        }

        if (!running) {
            timer.stop();
        }
    }
    public void gameOver(Graphics g){
        g.setColor(Color.red);
        g.setFont(new Font("Ink Free", Font.BOLD, 40));
        g.drawString("Game Over",200,300);
        
        SwingUtilities.invokeLater(()-> showGameOverOptions());
        
    }
    public void showGameOverOptions() {
    String[] options = {"Restart", "Exit"};
    int choice = JOptionPane.showOptionDialog(this,
            "Game Over!\nYour Score: " + applesEaten,
            "Snake Game",
            JOptionPane.DEFAULT_OPTION,
            JOptionPane.INFORMATION_MESSAGE,
            null,
            options,
            options[0]);

    if (choice == 0) {
        // Restart game
        restartGame();
    } else {
        // Exit game
        System.exit(0);
    }
}
    public void restartGame() {
    // Snake reset
    bodyparts = 2;
    applesEaten = 0;
    direction = 'R';
    for (int i = 0; i < x.length; i++) {
        x[i] = 0;
        y[i] = 0;
    }
    startgame();  
}
    @Override
    public void actionPerformed(ActionEvent e) {
        if (running) {
            move();
            checkApple();
            checkCollisions();
        }
        repaint();
    }
    public class MyKeyAdapter extends KeyAdapter{
        @Override
        public void keyPressed(KeyEvent e) {
            switch(e.getKeyCode()){
                case KeyEvent.VK_LEFT:
                    if (direction != 'R') direction = 'L';
                    break;
                case KeyEvent.VK_RIGHT:
                    if (direction != 'L') direction = 'R';
                    break;
                case KeyEvent.VK_UP:
                    if (direction != 'D') direction = 'U';
                    break;
                case KeyEvent.VK_DOWN:
                    if (direction != 'U') direction = 'D';
                    break;
            }
        }
    }
    public static void main(String[] args) {
        JFrame frame = new JFrame();
        SNAKE_GAME gamePanel = new SNAKE_GAME();

        frame.add(gamePanel);
        frame.setTitle("SNAKE GAME");
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setResizable(false);
        frame.pack();
        frame.setVisible(true);
        frame.setLocationRelativeTo(null);
    }
    
}
