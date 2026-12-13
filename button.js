export default class Button {
    xPos;
    yPos;
    width;
    height;
    text;

    constructor(x, y, width, height, text) {
        this.xPos = x;
        this.yPos = y;
        this.width = width;
        this.height = height;
        this.text = text;
    }

    draw() {
        push();

        fill(50, 150, 70);
        stroke(255);
        strokeWeight(2);

        rect(
            this.xPos,
            this.yPos,
            this.width,
            this.height,
            10
        );

        fill(255);
        noStroke();
        textSize(20);
        textAlign(CENTER, CENTER);

        text(
            this.text,
            this.xPos + this.width / 2,
            this.yPos + this.height / 2
        );

        pop();
    }

    isHovered() {
        return (
            mouseX > this.xPos &&
            mouseX < this.xPos + this.width &&
            mouseY > this.yPos &&
            mouseY < this.yPos + this.height
        );
    }
}