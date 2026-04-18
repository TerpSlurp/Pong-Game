// Game Constants - Base values for desktop
let CANVAS_WIDTH = 800;
let CANVAS_HEIGHT = 400;
let PADDLE_WIDTH = 10;
let PADDLE_HEIGHT = 80;
let BALL_SIZE = 8;
let PADDLE_SPEED = 6;
let BALL_SPEED = 5;
let MAX_BALL_SPEED = 8;

// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Function to set canvas size based on screen size
function setCanvasSize() {
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const containerWidth = canvas.parentElement.clientWidth;

    if (screenWidth <= 320) {
        // Very small phone
        CANVAS_WIDTH = 280;
        CANVAS_HEIGHT = 200;
        PADDLE_WIDTH = 6;
        PADDLE_HEIGHT = 50;
        BALL_SIZE = 6;
        PADDLE_SPEED = 5;
        BALL_SPEED = 3;
        MAX_BALL_SPEED = 5;
    } else if (screenWidth <= 400) {
        // Mobile phone
        CANVAS_WIDTH = 320;
        CANVAS_HEIGHT = 220;
        PADDLE_WIDTH = 7;
        PADDLE_HEIGHT = 55;
        BALL_SIZE = 6;
        PADDLE_SPEED = 5;
        BALL_SPEED = 3.5;
        MAX_BALL_SPEED = 6;
    } else if (screenWidth <= 600) {
        // Small tablet/large phone
        CANVAS_WIDTH = 500;
        CANVAS_HEIGHT = 300;
        PADDLE_WIDTH = 8;
        PADDLE_HEIGHT = 65;
        BALL_SIZE = 7;
        PADDLE_SPEED = 5.5;
        BALL_SPEED = 4;
        MAX_BALL_SPEED = 6.5;
    } else if (screenWidth <= 768) {
        // Tablet
        CANVAS_WIDTH = 600;
        CANVAS_HEIGHT = 350;
        PADDLE_WIDTH = 9;
        PADDLE_HEIGHT = 75;
        BALL_SIZE = 7;
        PADDLE_SPEED = 5.5;
        BALL_SPEED = 4.5;
        MAX_BALL_SPEED = 7;
    } else if (screenWidth <= 1024) {
        // Large tablet/small desktop
        CANVAS_WIDTH = 700;
        CANVAS_HEIGHT = 380;
        PADDLE_WIDTH = 10;
        PADDLE_HEIGHT = 78;
        BALL_SIZE = 8;
        PADDLE_SPEED = 6;
        BALL_SPEED = 4.8;
        MAX_BALL_SPEED = 7.5;
    } else {
        // Desktop
        CANVAS_WIDTH = 800;
        CANVAS_HEIGHT = 400;
        PADDLE_WIDTH = 10;
        PADDLE_HEIGHT = 80;
        BALL_SIZE = 8;
        PADDLE_SPEED = 6;
        BALL_SPEED = 5;
        MAX_BALL_SPEED = 8;
    }

    // Handle landscape mode
    if (screenHeight < 500 && window.innerWidth > screenHeight) {
        CANVAS_HEIGHT = Math.max(200, screenHeight - 100);
    }

    // Set canvas attributes
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    // Reset game objects with new dimensions
    resetGameObjects();
}

// Game objects
const player = {
    x: 10,
    y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2,
    width: PADDLE_WIDTH,
    height: PADDLE_HEIGHT,
    dy: 0,
    score: 0,
    mouseY: null,
    upPressed: false,
    downPressed: false
};

const computer = {
    x: CANVAS_WIDTH - PADDLE_WIDTH - 10,
    y: CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2,
    width: PADDLE_WIDTH,
    height: PADDLE_HEIGHT,
    dy: 0,
    score: 0,
    speed: 4
};

const ball = {
    x: CANVAS_WIDTH / 2,
    y: CANVAS_HEIGHT / 2,
    size: BALL_SIZE,
    dx: BALL_SPEED,
    dy: BALL_SPEED,
    speed: BALL_SPEED
};

// Function to reset game objects after resize
function resetGameObjects() {
    player.x = 10;
    player.y = CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2;
    player.width = PADDLE_WIDTH;
    player.height = PADDLE_HEIGHT;

    computer.x = CANVAS_WIDTH - PADDLE_WIDTH - 10;
    computer.y = CANVAS_HEIGHT / 2 - PADDLE_HEIGHT / 2;
    computer.width = PADDLE_WIDTH;
    computer.height = PADDLE_HEIGHT;

    ball.x = CANVAS_WIDTH / 2;
    ball.y = CANVAS_HEIGHT / 2;
    ball.size = BALL_SIZE;
    ball.speed = BALL_SPEED;
}

// Event listeners
window.addEventListener('keydown', handleKeyDown);
window.addEventListener('keyup', handleKeyUp);
canvas.addEventListener('mousemove', handleMouseMove);
window.addEventListener('resize', handleResize);
window.addEventListener('orientationchange', handleResize);

function handleKeyDown(e) {
    if (e.key === 'ArrowUp') player.upPressed = true;
    if (e.key === 'ArrowDown') player.downPressed = true;
}

function handleKeyUp(e) {
    if (e.key === 'ArrowUp') player.upPressed = false;
    if (e.key === 'ArrowDown') player.downPressed = false;
}

function handleMouseMove(e) {
    const rect = canvas.getBoundingClientRect();
    player.mouseY = e.clientY - rect.top;
}

function handleResize() {
    setCanvasSize();
}

// Update game state
function updateGame() {
    // Player paddle movement with mouse
    if (player.mouseY !== null) {
        player.y = player.mouseY - player.height / 2;
    }

    // Player paddle movement with keys
    if (player.upPressed) {
        player.y -= PADDLE_SPEED;
    }
    if (player.downPressed) {
        player.y += PADDLE_SPEED;
    }

    // Keep player paddle in bounds
    if (player.y < 0) player.y = 0;
    if (player.y + player.height > CANVAS_HEIGHT) {
        player.y = CANVAS_HEIGHT - player.height;
    }

    // Computer AI
    const computerCenter = computer.y + computer.height / 2;
    const ballCenter = ball.y;
    const aiLeadDistance = CANVAS_HEIGHT * 0.15; // AI leads by 15% of canvas height

    if (computerCenter < ballCenter - aiLeadDistance) {
        computer.y += computer.speed;
    } else if (computerCenter > ballCenter + aiLeadDistance) {
        computer.y -= computer.speed;
    }

    // Keep computer paddle in bounds
    if (computer.y < 0) computer.y = 0;
    if (computer.y + computer.height > CANVAS_HEIGHT) {
        computer.y = CANVAS_HEIGHT - computer.height;
    }

    // Ball movement
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Ball collision with top and bottom walls
    if (ball.y - ball.size / 2 < 0 || ball.y + ball.size / 2 > CANVAS_HEIGHT) {
        ball.dy = -ball.dy;
        // Keep ball in bounds
        if (ball.y - ball.size / 2 < 0) {
            ball.y = ball.size / 2;
        } else {
            ball.y = CANVAS_HEIGHT - ball.size / 2;
        }
    }

    // Ball collision with paddles
    if (
        ball.x - ball.size / 2 < player.x + player.width &&
        ball.y > player.y &&
        ball.y < player.y + player.height
    ) {
        ball.dx = -ball.dx;
        ball.x = player.x + player.width + ball.size / 2;

        // Add spin based on where the ball hits the paddle
        const deltaY = ball.y - (player.y + player.height / 2);
        ball.dy = deltaY * 0.1 + ball.dy;

        // Increase ball speed slightly
        ball.speed = Math.min(ball.speed + 0.3, MAX_BALL_SPEED);
        updateBallSpeed();
    }

    if (
        ball.x + ball.size / 2 > computer.x &&
        ball.y > computer.y &&
        ball.y < computer.y + computer.height
    ) {
        ball.dx = -ball.dx;
        ball.x = computer.x - ball.size / 2;

        // Add spin based on where the ball hits the paddle
        const deltaY = ball.y - (computer.y + computer.height / 2);
        ball.dy = deltaY * 0.1 + ball.dy;

        // Increase ball speed slightly
        ball.speed = Math.min(ball.speed + 0.3, MAX_BALL_SPEED);
        updateBallSpeed();
    }

    // Score points and reset ball
    if (ball.x < 0) {
        computer.score++;
        resetBall();
    }
    if (ball.x > CANVAS_WIDTH) {
        player.score++;
        resetBall();
    }

    // Update scoreboard
    document.getElementById('playerScore').textContent = player.score;
    document.getElementById('computerScore').textContent = computer.score;
}

function updateBallSpeed() {
    const speed = Math.sqrt(ball.dx * ball.dx + ball.dy * ball.dy);
    if (speed > 0) {
        ball.dx = (ball.dx / speed) * ball.speed;
        ball.dy = (ball.dy / speed) * ball.speed;
    }
}

function resetBall() {
    ball.x = CANVAS_WIDTH / 2;
    ball.y = CANVAS_HEIGHT / 2;
    ball.speed = BALL_SPEED;
    ball.dx = (Math.random() > 0.5 ? 1 : -1) * BALL_SPEED;
    ball.dy = (Math.random() - 0.5) * BALL_SPEED * 2;
}

// Draw game
function drawGame() {
    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Draw center line
    ctx.strokeStyle = '#00ff00';
    ctx.setLineDash([10, 10]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(CANVAS_WIDTH / 2, 0);
    ctx.lineTo(CANVAS_WIDTH / 2, CANVAS_HEIGHT);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw paddles
    ctx.fillStyle = '#00ff00';
    ctx.fillRect(player.x, player.y, player.width, player.height);
    ctx.fillRect(computer.x, computer.y, computer.width, computer.height);

    // Draw ball with glow effect
    ctx.fillStyle = '#ffff00';
    ctx.shadowColor = '#ffff00';
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.size / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
}

// Game loop
function gameLoop() {
    updateGame();
    drawGame();
    requestAnimationFrame(gameLoop);
}

// Initialize game
setCanvasSize();
resetBall();
gameLoop();