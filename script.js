// Game Constants
const CELL_SIZE = 16;
// Standard Pacman tile-based resolution usually 28x31 tiles. 
// 28 * 16 = 448
// 31 * 16 = 496
const COLS = 28;
const ROWS = 29;
const PACMAN_SPEED = 2; // Pixels per frame
const GHOST_SPEED = 1.5;

// Colors
const WALL_COLOR = '#1919A6';
const PELLET_COLOR = '#FFB8AE';
const PACMAN_COLOR = '#FFFF00';

// Entities
const ENTITY_PACMAN = 'semicircle'; // Draw shape
const DIRECTION = {
    STOP: 0,
    UP: 1,
    DOWN: 2,
    LEFT: 3,
    RIGHT: 4
};

// Vocabulary List
const VOCABULARY = [
    { eng: "Cat", ita: "Gatto" },
    { eng: "Dog", ita: "Cane" },
    { eng: "Hello", ita: "Ciao" },
    { eng: "Thank you", ita: "Grazie" },
    { eng: "Friend", ita: "Amico" },
    { eng: "Water", ita: "Acqua" },
    { eng: "Food", ita: "Cibo" },
    { eng: "Book", ita: "Libro" },
    { eng: "House", ita: "Casa" },
    { eng: "Sun", ita: "Sole" },
    { eng: "Why", ita: "Perché" },
    { eng: "Where", ita: "Dove" },
    { eng: "Yes", ita: "Sì" },
    { eng: "No", ita: "No" },
    { eng: "Please", ita: "Per favore" }
];

// Map 0 = Wall, 1 = Pellet, 2 = Empty/Path, 3 = PowerPellet/Word Placeholder, 4 = Ghost House (Inaccessible)
// Simplified map layout
const MAP_LAYOUT = [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0],
    [0,1,0,0,0,0,1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1,0,0,0,0,1,0],
    [0,3,0,0,0,0,1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1,0,0,0,0,3,0], // Corner 3s 
    [0,1,0,0,0,0,1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1,0,0,0,0,1,0],
    [0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
    [0,1,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,1,0],
    [0,1,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,1,0],
    [0,1,1,1,1,1,1,0,0,1,1,1,1,0,0,1,1,1,1,0,0,1,1,1,1,1,1,0],
    [0,0,0,0,0,0,1,0,0,0,0,0,2,0,0,2,0,0,0,0,0,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,0,0,2,2,2,2,2,2,2,2,2,2,0,0,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,0,0,2,0,0,0,4,4,0,0,0,2,0,0,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,0,0,2,0,4,4,4,4,4,4,0,2,0,0,1,0,0,0,0,0,0],
    [2,2,2,2,2,2,1,2,2,2,0,4,4,4,4,4,4,0,2,2,2,1,2,2,2,2,2,2], // Tunnel
    [0,0,0,0,0,0,1,0,0,2,0,4,4,4,4,4,4,0,2,0,0,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,0,0,2,0,0,0,0,0,0,0,0,2,0,0,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,0,0,2,2,2,2,2,2,2,2,2,2,0,0,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,0,0,2,0,0,0,0,0,0,0,0,2,0,0,1,0,0,0,0,0,0],
    [0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0],
    [0,1,0,0,0,0,1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1,0,0,0,0,1,0],
    [0,1,0,0,0,0,1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1,0,0,0,0,1,0],
    [0,3,1,1,0,0,1,1,1,1,1,1,1,2,2,1,1,1,1,1,1,1,0,0,1,1,3,0], // Corner 3s
    [0,0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,1,0,0,1,0,0,1,0,0,0],
    [0,0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,1,0,0,1,0,0,1,0,0,0],
    [0,1,1,1,1,1,1,0,0,1,1,1,1,0,0,1,1,1,1,0,0,1,1,1,1,1,1,0],
    [0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0],
    [0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0],
    [0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
];

// Game State
let canvas, ctx;
let pacman = { x: 0, y: 0, dir: DIRECTION.STOP, nextDir: DIRECTION.STOP };
let ghosts = [];
let map = [];
let score = 0;
let lives = 3;
let gameState = 'START'; // START, PLAYING, GAMEOVER, PAUSED
let currentWord = null;
let currentOptions = []; // Array of { word: "Gatto", x, y, isCorrect: true/false }
let animationId;

// Ghost Colors
const GHOST_COLORS = ['#FF0000', '#FFB8FF', '#00FFFF', '#FFB852'];

// Initialize
window.onload = function() {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    
    // Attach event listeners
    document.addEventListener('keydown', handleInput);
    document.getElementById('start-btn').addEventListener('click', resetGame);
    document.getElementById('pause-btn').addEventListener('click', togglePause);
    
    // Initial Render
    resetGame();
};

function togglePause() {
    if (gameState === 'PLAYING') {
        gameState = 'PAUSED';
        document.getElementById('pause-overlay').classList.remove('hidden');
    } else if (gameState === 'PAUSED') {
        gameState = 'PLAYING';
        document.getElementById('pause-overlay').classList.add('hidden');
        gameLoop();
    }
}

function resetGame() {
    // Reset Variables
    score = 0;
    lives = 3;
    gameState = 'PLAYING';
    
    // Reset Map
    map = JSON.parse(JSON.stringify(MAP_LAYOUT)); // Deep copy
    
    // Initialize Pacman Position (Find a generic start spot or hardcode)
    // Using grid coordinates (13, 21) -> Empty Path in map logic
    pacman = { 
        x: 13 * CELL_SIZE, 
        y: 21 * CELL_SIZE, 
        dir: DIRECTION.LEFT, 
        nextDir: DIRECTION.LEFT
    };

    // Initialize Ghosts
    // Start them exactly on grid to avoid alignment issues
    // Using UP direction to ensure they exit the house immediately
    ghosts = [
        { x: 13 * CELL_SIZE, y: 11 * CELL_SIZE, color: GHOST_COLORS[0], dir: DIRECTION.UP, speed: GHOST_SPEED },
        { x: 14 * CELL_SIZE, y: 11 * CELL_SIZE, color: GHOST_COLORS[1], dir: DIRECTION.UP, speed: GHOST_SPEED },
        { x: 13 * CELL_SIZE, y: 12 * CELL_SIZE, color: GHOST_COLORS[2], dir: DIRECTION.UP, speed: GHOST_SPEED },
        { x: 14 * CELL_SIZE, y: 12 * CELL_SIZE, color: GHOST_COLORS[3], dir: DIRECTION.UP, speed: GHOST_SPEED }
    ];

    document.getElementById('game-overlay').classList.add('hidden');
    document.getElementById('score').innerText = score;
    document.getElementById('lives').innerText = lives;

    setupNewWordChallenge();
    
    if (animationId) cancelAnimationFrame(animationId);
    gameLoop();
}

function handleInput(e) {
    if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        togglePause();
        return;
    }

    if (gameState !== 'PLAYING') return;
    
    // Prevent scrolling for arrow keys
    if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight", "Space"].indexOf(e.code) > -1) {
        e.preventDefault();
    }
    
    let newDir = null;
    switch(e.key) {
        case 'ArrowUp': case 'w': case 'W': newDir = DIRECTION.UP; break;
        case 'ArrowDown': case 's': case 'S': newDir = DIRECTION.DOWN; break;
        case 'ArrowLeft': case 'a': case 'A': newDir = DIRECTION.LEFT; break;
        case 'ArrowRight': case 'd': case 'D': newDir = DIRECTION.RIGHT; break;
    }

    if (newDir) {
        // Allow immediate reversal (e.g. Left -> Right) without waiting for grid
        if (isOppositeDir(pacman.dir, newDir)) {
            pacman.dir = newDir;
            pacman.nextDir = DIRECTION.STOP; // Clear queued
        } else {
            pacman.nextDir = newDir;
        }
    }
}

function isOppositeDir(dir1, dir2) {
    if (dir1 === DIRECTION.UP && dir2 === DIRECTION.DOWN) return true;
    if (dir1 === DIRECTION.DOWN && dir2 === DIRECTION.UP) return true;
    if (dir1 === DIRECTION.LEFT && dir2 === DIRECTION.RIGHT) return true;
    if (dir1 === DIRECTION.RIGHT && dir2 === DIRECTION.LEFT) return true;
    return false;
}

function setupNewWordChallenge() {
    // 1. Pick a random word pair
    const target = VOCABULARY[Math.floor(Math.random() * VOCABULARY.length)];
    currentWord = target;
    document.getElementById('current-word').innerText = target.eng.toUpperCase();

    // 2. Pick 3 distinct wrong answers
    let wrongOptions = [];
    while (wrongOptions.length < 3) {
        let r = VOCABULARY[Math.floor(Math.random() * VOCABULARY.length)];
        if (r.ita !== target.ita && !wrongOptions.includes(r.ita)) {
            wrongOptions.push(r.ita);
        }
    }

    // 3. Find safe locations
    // We hardcode some safe 'open' spots to ensure text isn't stuck in walls
    // Top-Left, Top-Right, Bottom-Left, Bottom-Right areas
    let potentialSpots = [
        { c: 1, r: 1 }, 
        { c: 26, r: 1 },
        { c: 1, r: 26 },
        { c: 26, r: 26 }
    ];

    // Shuffle spots
    potentialSpots.sort(() => Math.random() - 0.5);
    
    currentOptions = [];
    
    // Assign Correct Answer
    let spot = potentialSpots[0];
    currentOptions.push({ word: target.ita, c: spot.c, r: spot.r, isCorrect: true, eaten: false });
    
    // Assign Wrong Answers
    for (let i = 0; i < 3; i++) {
        spot = potentialSpots[i+1];
        if (spot) {
            currentOptions.push({ word: wrongOptions[i], c: spot.c, r: spot.r, isCorrect: false, eaten: false });
        }
    }
}

function gameLoop() {
    if (gameState === 'PLAYING') {
        update();
        draw();
        animationId = requestAnimationFrame(gameLoop);
    }
}

function update() {
    movePacman();
    moveGhosts();
    checkCollisions();
}

function canMove(x, y, dir) {
    // Check next tile center based on direction
    
    // Perpendicular alignment check
    // If moving LEFT/RIGHT, y must be grid aligned
    // If moving UP/DOWN, x must be grid aligned
    
    // Tolerance for alignment (fuzzy)
    const TOLERANCE = 4;
    
    let isAlignedX = Math.abs(x % CELL_SIZE) < TOLERANCE || Math.abs(x % CELL_SIZE) > (CELL_SIZE - TOLERANCE);
    let isAlignedY = Math.abs(y % CELL_SIZE) < TOLERANCE || Math.abs(y % CELL_SIZE) > (CELL_SIZE - TOLERANCE);
    
    if ((dir === DIRECTION.LEFT || dir === DIRECTION.RIGHT) && !isAlignedY) return false;
    if ((dir === DIRECTION.UP || dir === DIRECTION.DOWN) && !isAlignedX) return false;

    // Look ahead
    let nextX = x;
    let nextY = y;
    let speed = PACMAN_SPEED; // Use standard speed for prediction check

    if (dir === DIRECTION.RIGHT) nextX += speed;
    if (dir === DIRECTION.LEFT) nextX -= speed;
    if (dir === DIRECTION.UP) nextY -= speed;
    if (dir === DIRECTION.DOWN) nextY += speed;

    // Get corners of the square at next position
    // We shrink the collider box slightly to avoid getting stuck on strict wall edges
    const offset = 2; // Increased offset safety? Keep 2.
    
    // Check all 4 corners of the character box collision
    // Collisions are detected if any corner enters a wall (0)
    
    // Top-Left
    let c1 = Math.floor((nextX + offset) / CELL_SIZE);
    let r1 = Math.floor((nextY + offset) / CELL_SIZE);
    
    // Top-Right
    let c2 = Math.floor((nextX + CELL_SIZE - offset) / CELL_SIZE);
    let r2 = Math.floor((nextY + offset) / CELL_SIZE);
    
    // Bottom-Left
    let c3 = Math.floor((nextX + offset) / CELL_SIZE);
    let r3 = Math.floor((nextY + CELL_SIZE - offset) / CELL_SIZE);

    // Bottom-Right
    let c4 = Math.floor((nextX + CELL_SIZE - offset) / CELL_SIZE);
    let r4 = Math.floor((nextY + CELL_SIZE - offset) / CELL_SIZE);

    // Array Bounds Check
    if (r1 < 0 || r4 >= ROWS || c1 < 0 || c4 >= COLS) return false;

    if (map[r1][c1] === 0 || map[r2][c2] === 0 || 
        map[r3][c3] === 0 || map[r4][c4] === 0) {
        return false;
    }
    
    return true;
}

function movePacman() {
    // Attempt turn
    let centerX = pacman.x + CELL_SIZE / 2;
    let centerY = pacman.y + CELL_SIZE / 2;
    let gridX = Math.round(pacman.x / CELL_SIZE) * CELL_SIZE;
    let gridY = Math.round(pacman.y / CELL_SIZE) * CELL_SIZE;
    
    let distToGrid = Math.abs(pacman.x - gridX) + Math.abs(pacman.y - gridY);

    // Try to turn if queued
    if (pacman.nextDir !== DIRECTION.STOP && pacman.nextDir !== pacman.dir) {
        // If we are close to grid, try to turn perpendicular
        if (distToGrid <= PACMAN_SPEED) {
             if (canMove(gridX, gridY, pacman.nextDir)) {
                pacman.x = gridX;
                pacman.y = gridY;
                pacman.dir = pacman.nextDir;
                pacman.nextDir = DIRECTION.STOP; // Consumed
             }
        }
    }

    if (canMove(pacman.x, pacman.y, pacman.dir)) {
        if (pacman.dir === DIRECTION.RIGHT) pacman.x += PACMAN_SPEED;
        if (pacman.dir === DIRECTION.LEFT) pacman.x -= PACMAN_SPEED;
        if (pacman.dir === DIRECTION.UP) pacman.y -= PACMAN_SPEED;
        if (pacman.dir === DIRECTION.DOWN) pacman.y += PACMAN_SPEED;
    } else {
        // Hit wall, stop
        // pacman.dir = DIRECTION.STOP; 
        // We generally don't stop direction so you can "slide" if you push against wall
        // But for visual polish, maybe? No, classic Pacman humping the wall is standard.
    }

    // Teleport Tunnel (left/right)
    if (pacman.x < -CELL_SIZE) pacman.x = canvas.width;
    if (pacman.x > canvas.width) pacman.x = -CELL_SIZE;

    // Eat mechanism
    let centerCol = Math.floor((pacman.x + CELL_SIZE/2) / CELL_SIZE);
    let centerRow = Math.floor((pacman.y + CELL_SIZE/2) / CELL_SIZE);

    // Bounds check for array
    if (centerRow >= 0 && centerRow < ROWS && centerCol >= 0 && centerCol < COLS) {
        let cell = map[centerRow][centerCol];
        
        // Eat Pellet
        if (cell === 1) {
            map[centerRow][centerCol] = 2; // Empty
            score += 10;
            document.getElementById('score').innerText = score;
        }

        // Eat Word / Option (Locations marked 3 in map, but we check coords)
        // Check collision with words
        for (let opt of currentOptions) {
            if (!opt.eaten && opt.c === centerCol && opt.r === centerRow) {
                // Eaten!
                opt.eaten = true;
                if (opt.isCorrect) {
                     score += 500;
                     // Trigger new word
                     setTimeout(setupNewWordChallenge, 500);
                } else {
                     score -= 200;
                     // Maybe temporary ghost scare or speed up?
                }
                document.getElementById('score').innerText = score;
            }
        }
    }
}

function moveGhosts() {
    ghosts.forEach(ghost => {
        // Simple random movement at intersections
        let centerX = ghost.x + CELL_SIZE / 2;
        let centerY = ghost.y + CELL_SIZE / 2;
        let gridX = Math.round(ghost.x / CELL_SIZE) * CELL_SIZE;
        let gridY = Math.round(ghost.y / CELL_SIZE) * CELL_SIZE;
        
        let dist = Math.abs(ghost.x - gridX) + Math.abs(ghost.y - gridY);

        // Only decide direction when VERY close to center to prevent jitter (was < 3)
        // With speed 1.5, we hit 0 often. But < 1.0 is safer.
        if (dist < 1.0) {
             // Snap to grid for clean turning
             ghost.x = gridX;
             ghost.y = gridY;

             // We are at an intersection/cell center, decide new direction
             let possibleDirs = [];
             if (canMove(gridX, gridY, DIRECTION.UP) && ghost.dir !== DIRECTION.DOWN) possibleDirs.push(DIRECTION.UP);
             if (canMove(gridX, gridY, DIRECTION.DOWN) && ghost.dir !== DIRECTION.UP) possibleDirs.push(DIRECTION.DOWN);
             if (canMove(gridX, gridY, DIRECTION.LEFT) && ghost.dir !== DIRECTION.RIGHT) possibleDirs.push(DIRECTION.LEFT);
             if (canMove(gridX, gridY, DIRECTION.RIGHT) && ghost.dir !== DIRECTION.LEFT) possibleDirs.push(DIRECTION.RIGHT);

             // AI Improvement: If inside Ghost House (Row 11-14, Cols 13-14 approx), bias UP to exit
             let gridCol = Math.round(gridX / CELL_SIZE);
             let gridRow = Math.round(gridY / CELL_SIZE);
             // Check if we are in the "box" area (Rows 11-13)
             if (gridRow >= 11 && gridRow <= 13 && map[gridRow][gridCol] === 4) {
                 // Force UP if possible to exit house
                 if (possibleDirs.includes(DIRECTION.UP)) {
                     // 100% chance to exit if possible
                     possibleDirs = [DIRECTION.UP];
                 }
             }

             if (possibleDirs.length > 0) {
                 ghost.dir = possibleDirs[Math.floor(Math.random() * possibleDirs.length)];
             } else {
                 // Dead end, reverse
                 if (ghost.dir === DIRECTION.UP) ghost.dir = DIRECTION.DOWN;
                 else if (ghost.dir === DIRECTION.DOWN) ghost.dir = DIRECTION.UP;
                 else if (ghost.dir === DIRECTION.LEFT) ghost.dir = DIRECTION.RIGHT;
                 else if (ghost.dir === DIRECTION.RIGHT) ghost.dir = DIRECTION.LEFT;
             }
        }
        
        // Apply movement
        if (ghost.dir === DIRECTION.RIGHT) ghost.x += ghost.speed;
        if (ghost.dir === DIRECTION.LEFT) ghost.x -= ghost.speed;
        if (ghost.dir === DIRECTION.UP) ghost.y -= ghost.speed;
        if (ghost.dir === DIRECTION.DOWN) ghost.y += ghost.speed;
        
        // Wrap
        if (ghost.x < -CELL_SIZE) ghost.x = canvas.width;
        if (ghost.x > canvas.width) ghost.x = -CELL_SIZE;
    });
}

function checkCollisions() {
    // Simple box proximity check
    ghosts.forEach(ghost => {
        let dist = Math.hypot(pacman.x - ghost.x, pacman.y - ghost.y);
        if (dist < CELL_SIZE) {
            handleDeath();
        }
    });
}

function handleDeath() {
    lives--;
    document.getElementById('lives').innerText = lives;
    if (lives <= 0) {
        gameOver();
    } else {
        // Reset positions
        // Use grid coordinates (13, 21) -> Empty Path in map logic
        pacman.x = 13 * CELL_SIZE;
        pacman.y = 21 * CELL_SIZE;
        pacman.dir = DIRECTION.LEFT;
        pacman.nextDir = DIRECTION.LEFT;
        
        // Reset ghosts
        ghosts[0].x = 13 * CELL_SIZE; ghosts[0].y = 11 * CELL_SIZE; ghosts[0].dir = DIRECTION.LEFT;
        ghosts[1].x = 14 * CELL_SIZE; ghosts[1].y = 11 * CELL_SIZE; ghosts[1].dir = DIRECTION.RIGHT;
        ghosts[2].x = 13 * CELL_SIZE; ghosts[2].y = 12 * CELL_SIZE; ghosts[2].dir = DIRECTION.UP;
        ghosts[3].x = 14 * CELL_SIZE; ghosts[3].y = 12 * CELL_SIZE; ghosts[3].dir = DIRECTION.DOWN;
    }
}

function gameOver() {
    gameState = 'GAMEOVER';
    document.getElementById('overlay-title').innerText = "Game Over!";
    document.getElementById('overlay-subtitle').innerText = "Final Score: " + score;
    document.getElementById('start-btn').innerText = "Try Again";
    document.getElementById('game-overlay').classList.remove('hidden');
}

function draw() {
    // Clear
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Map
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            let val = map[r][c];
            let x = c * CELL_SIZE;
            let y = r * CELL_SIZE;
            
            if (val === 0) {
                // Wall
                ctx.fillStyle = WALL_COLOR;
                ctx.fillRect(x, y, CELL_SIZE, CELL_SIZE);
                // Optional: Inner black square to make it look like lines
                ctx.fillStyle = "#000";
                ctx.fillRect(x + 2, y + 2, CELL_SIZE - 4, CELL_SIZE - 4);
                // Inner blue line
                ctx.strokeStyle = WALL_COLOR;
                ctx.strokeRect(x + 4, y + 4, CELL_SIZE - 8, CELL_SIZE - 8);
            } else if (val === 1) {
                // Pellet
                ctx.fillStyle = PELLET_COLOR;
                ctx.beginPath();
                ctx.arc(x + CELL_SIZE/2, y + CELL_SIZE/2, 2, 0, Math.PI * 2);
                ctx.fill();
            }
            // 2 is empty
            // 3 is power pellet holder (drawn separately via currentOptions)
        }
    }

    // Draw Options (Words)
    ctx.font = "bold 12px 'Roboto', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    currentOptions.forEach(opt => {
        if (!opt.eaten) {
            let cx = opt.c * CELL_SIZE + CELL_SIZE/2;
            let cy = opt.r * CELL_SIZE + CELL_SIZE/2;
            let textWidth = ctx.measureText(opt.word).width;
            let padding = 4;
            
            // Draw background pill
            ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
            ctx.fillRect(cx - textWidth/2 - padding, cy - 8, textWidth + padding*2, 16);
            
            // Draw Border
            ctx.strokeStyle = opt.isCorrect && false ? "#4CAF50" : "#FFF"; // Reveal cheat debug? No.
            ctx.lineWidth = 1;
            ctx.strokeRect(cx - textWidth/2 - padding, cy - 8, textWidth + padding*2, 16);
            
            // Draw text
            ctx.fillStyle = "#FFF";
            ctx.fillText(opt.word, cx, cy);
        }
    });

    // Draw Pacman
    ctx.fillStyle = PACMAN_COLOR;
    ctx.beginPath();
    let cx = pacman.x + CELL_SIZE/2;
    let cy = pacman.y + CELL_SIZE/2;
    
    // Simple mouth animation based on time?
    let mouth = 0.2 * Math.PI; // Open
    if (Date.now() % 200 < 100) mouth = 0.02; // Closed-ish
    
    let angle = 0;
    if (pacman.dir === DIRECTION.RIGHT) angle = 0;
    if (pacman.dir === DIRECTION.DOWN) angle = 0.5 * Math.PI;
    if (pacman.dir === DIRECTION.LEFT) angle = 1.0 * Math.PI;
    if (pacman.dir === DIRECTION.UP) angle = 1.5 * Math.PI;
    
    ctx.arc(cx, cy, CELL_SIZE/2 - 1, angle + mouth, angle + (2 * Math.PI) - mouth);
    ctx.lineTo(cx, cy);
    ctx.fill();

    // Draw Ghosts
    ghosts.forEach(ghost => {
        ctx.fillStyle = ghost.color;
        let gx = ghost.x;
        let gy = ghost.y;
        
        ctx.beginPath();
        ctx.arc(gx + CELL_SIZE/2, gy + CELL_SIZE/2 - 2, CELL_SIZE/2, Math.PI, 0); // Head
        ctx.lineTo(gx + CELL_SIZE, gy + CELL_SIZE);
        ctx.lineTo(gx, gy + CELL_SIZE);
        ctx.fill();
        
        // Eyes
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(gx + 4, gy + 6, 3, 0, Math.PI*2);
        ctx.arc(gx + 12, gy + 6, 3, 0, Math.PI*2);
        ctx.fill();
        ctx.fillStyle = "blue";
        ctx.beginPath();
        ctx.arc(gx + 5, gy + 6, 1.5, 0, Math.PI*2);
        ctx.arc(gx + 13, gy + 6, 1.5, 0, Math.PI*2);
        ctx.fill();
    });
}
