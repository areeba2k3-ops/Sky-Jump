export default class Platform {

    constructor(x, y, width, height, type = "normal") {
        this.xPos = x;
        this.yPos = y;
        this.width = width;
        this.height = height;
        this.type = type;

        this.direction = 1;
        this.isBroken = false;

        this.pieces = [];
    }

    draw() {
        if (this.isBroken) {
            this.drawPieces();
            return;
        }

        if (this.type === "normal") {
            fill(50, 180, 90);
        } else if (this.type === "moving") {
            fill(255, 170, 40);
        } else if (this.type === "breaking") {
            fill(220, 60, 60);
        }

        rect(this.xPos, this.yPos, this.width, this.height, 5);
    }

    move() {
        if (this.type === "moving" && !this.isBroken) {
            this.xPos += this.direction * 2;

            if (
                this.xPos <= 0 ||
                this.xPos + this.width >= 500
            ) {
                this.direction *= -1;
            }
        }

        if (this.isBroken) {
            for (let piece of this.pieces) {
                piece.x += piece.vx;
                piece.y += piece.vy;
                piece.vy += 0.35;
                piece.rotation += piece.rotationSpeed;
            }
        }
    }

    breakPlatform() {
        if (this.type !== "breaking" || this.isBroken) {
            return;
        }

        this.isBroken = true;

        let pieceWidth = this.width / 2;
        let pieceHeight = this.height / 2;

        this.pieces = [
            {
                x: this.xPos,
                y: this.yPos,
                vx: -2,
                vy: -3,
                rotation: 0,
                rotationSpeed: -0.08
            },
            {
                x: this.xPos + pieceWidth,
                y: this.yPos,
                vx: 2,
                vy: -3,
                rotation: 0,
                rotationSpeed: 0.08
            },
            {
                x: this.xPos,
                y: this.yPos + pieceHeight,
                vx: -2,
                vy: -1,
                rotation: 0,
                rotationSpeed: -0.06
            },
            {
                x: this.xPos + pieceWidth,
                y: this.yPos + pieceHeight,
                vx: 2,
                vy: -1,
                rotation: 0,
                rotationSpeed: 0.06
            }
        ];
    }

    drawPieces() {
        fill(220, 60, 60);
        noStroke();

        for (let piece of this.pieces) {
            push();

            translate(
                piece.x + this.width / 4,
                piece.y + this.height / 4
            );

            rotate(piece.rotation);

            rect(
                -this.width / 4,
                -this.height / 4,
                this.width / 2,
                this.height / 2
            );

            pop();
        }
    }
}