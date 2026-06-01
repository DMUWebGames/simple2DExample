import { Thing } from "./thing.js";

const canvas = document.getElementById("my-canvas");
canvas.width = document.body.clientWidth;
canvas.height = document.body.clientHeight;
const ctx = canvas.getContext("2d");

const things = Array.from({length: 1000}, () => new Thing(Math.random() * canvas.width, 300, 30));

function draw() {
    for(const thing of things) {
        thing.draw(ctx);
    }
}

function update() {
    for(const thing of things) {
        thing.update(canvas);
    }
}

function frame() {
    ctx.reset();
    update();
    draw();    
    requestAnimationFrame(frame);
}

frame();