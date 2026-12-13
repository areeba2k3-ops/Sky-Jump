export default class Character {

    constructor(x, y, width, height) {
        this.xPos = x;
        this.yPos = y;
        this.width = width;
        this.height = height;

        this.direction = 0;
        this.velocityY = 0;
        this.gravity = 0.4;
        this.jumpPower = -10;
    }

    draw() {
        fill(255, 180, 50);
        rect(this.xPos, this.yPos, this.width, this.height, 8);
    }

    move() {
        this.xPos += this.direction * 5;

        if (this.xPos > width) {
            this.xPos = -this.width;
        }

        if (this.xPos + this.width < 0) {
            this.xPos = width;
        }
    }

    update(platforms) {
        let oldY = this.yPos;

        this.velocityY += this.gravity;
        this.yPos += this.velocityY;

        if (this.velocityY > 0) {
            for (let platform of platforms) {
                if (
                    !platform.isBroken &&
                    oldY + this.height <= platform.yPos &&
                    this.yPos + this.height >= platform.yPos &&
                    this.xPos + this.width > platform.xPos &&
                    this.xPos < platform.xPos + platform.width
                ) {
                    this.yPos = platform.yPos - this.height;

                    if (platform.type === "breaking") {
                        platform.breakPlatform();
                    }

                    this.velocityY = this.jumpPower;
                    break;
                }
            }
        }
    }
}