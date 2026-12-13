import Character from "./character.js";
import Platform from "./platform.js";
import Button from "./button.js";

let player;
let platforms = [];
let startButton;
let restartButton;

let gameState = "start";
let score = 0;

function setup() {
    createCanvas(500, 600);

    startButton = new Button(175, 300, 150, 50, "START");
    restartButton = new Button(150, 350, 200, 50, "PLAY AGAIN");

    resetGame();
}

function resetGame() {
    score = 0;

    player = new Character(230, 450, 35, 35);

    platforms = [
        new Platform(180, 520, 100, 15, "normal"),
        new Platform(100, 420, 100, 15, "normal"),
        new Platform(250, 320, 100, 15, "moving")
    ];

    while (platforms.length < 9) {
        addRandomPlatform();
    }
}

function addRandomPlatform() {
    let highestPlatform = platforms.reduce(
        (highest, platform) =>
            platform.yPos < highest.yPos ? platform : highest
    );

    let x = constrain(
        highestPlatform.xPos + random(-110, 110),
        0,
        width - 100
    );

    let y = highestPlatform.yPos - random(75, 95);

    let types = ["normal", "normal", "moving", "breaking"];
    let type = random(types);

    platforms.push(
        new Platform(x, y, 100, 15, type)
    );
}

function draw() {
    background(135, 206, 235);

    if (gameState === "start") {
        drawStartScreen();
    } else if (gameState === "playing") {
        playGame();
    } else {
        drawGameOver();
    }
}

function drawStartScreen() {
    fill(255);
    textAlign(CENTER);
    textSize(40);
    text("SKY JUMP", width / 2, 200);

    startButton.draw();
}

function playGame() {
    player.move();
    player.update(platforms);

    if (player.yPos < 250 && player.velocityY < 0) {
        let difference = 250 - player.yPos;

        player.yPos = 250;

        for (let platform of platforms) {
            platform.yPos += difference;
        }

        score += Math.floor(difference);
    }

    for (let platform of platforms) {
        platform.move();
        platform.draw();
    }

    platforms = platforms.filter(platform => {
        if (platform.isBroken) {
            return false;
        }

        if (platform.yPos > height) {
            return false;
        }

        return true;
    });

    while (platforms.length < 9) {
        addRandomPlatform();
    }

    player.draw();

    fill(255);
    textSize(20);
    textAlign(LEFT);
    text("Score: " + score, 15, 30);

    if (player.yPos > height) {
        gameState = "gameOver";
    }
}

function drawGameOver() {
    fill(255);
    textAlign(CENTER);
    textSize(40);
    text("GAME OVER", width / 2, 220);

    textSize(25);
    text("Score: " + score, width / 2, 280);

    restartButton.draw();
}

function mousePressed() {
    if (gameState === "start" && startButton.isHovered()) {
        gameState = "playing";
    } else if (gameState === "gameOver" && restartButton.isHovered()) {
        resetGame();
        gameState = "playing";
    }
}

function keyPressed() {
    if (gameState !== "playing") return;

    if (keyCode === LEFT_ARROW || key === "a" || key === "A") {
        player.direction = -1;
    }

    if (keyCode === RIGHT_ARROW || key === "d" || key === "D") {
        player.direction = 1;
    }
}

function keyReleased() {
    if (gameState === "playing") {
        player.direction = 0;
    }
}