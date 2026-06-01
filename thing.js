export class Thing {
    constructor(x, y, size) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.velocity = {
            x: (Math.random() - 0.5) * 10, 
            y: (Math.random() - 0.5) * 10
        }
        this.acceleration = {
            x: 0,
            y: 0.1
        }
        this.color = `hsl(${Math.random() * 360}, 50%, 50%)`;
        this.angle = Math.PI * 2 * Math.random();
        this.rotation = (Math.random() - 0.5) * Math.PI;
    }

    draw(ctx) {
        ctx.save();
        ctx.fillStyle = this.color;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }

    update(canvas) {
        this.angle += this.rotation;
        this.velocity.x += this.acceleration.x;
        this.velocity.y += this.acceleration.y;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        if(this.y > canvas.height) this.velocity.y *= - 0.99;
    }
}