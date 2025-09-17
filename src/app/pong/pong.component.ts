import { Component, HostListener, OnInit } from '@angular/core';

@Component({
  selector: 'app-pong',
  templateUrl: './pong.component.html',
  styleUrls: ['./pong.component.css']
})
export class PongComponent implements OnInit {
  canvas!: HTMLCanvasElement;
  ctx!: CanvasRenderingContext2D;
  ball: any;
  paddle1: any;
  paddle2: any;
  keys: any = {};

  ngOnInit(): void {
    this.canvas = document.querySelector('canvas')!;
    this.ctx = this.canvas.getContext('2d')!;
    this.resetGame();
    requestAnimationFrame(() => this.gameLoop());
  }

  resetGame() {
    this.ball = { x: 300, y: 200, vx: 4, vy: 4, radius: 10 };
    this.paddle1 = { x: 20, y: 150, width: 10, height: 80 };
    this.paddle2 = { x: 570, y: 150, width: 10, height: 80 };
  }

  @HostListener('window:keydown', ['$event'])
  keyDown(event: KeyboardEvent) {
    this.keys[event.key] = true;
  }

  @HostListener('window:keyup', ['$event'])
  keyUp(event: KeyboardEvent) {
    this.keys[event.key] = false;
  }

  gameLoop() {
    this.update();
    this.draw();
    requestAnimationFrame(() => this.gameLoop());
  }

  update() {
    // Move paddles
    if (this.keys['w']) this.paddle1.y -= 5;
    if (this.keys['s']) this.paddle1.y += 5;
    if (this.keys['8']) this.paddle2.y -= 5;
    if (this.keys['2']) this.paddle2.y += 5;

    // Ball movement
    this.ball.x += this.ball.vx;
    this.ball.y += this.ball.vy;

    // Bounce top/bottom
    if (this.ball.y < 0 || this.ball.y > this.canvas.height) this.ball.vy *= -1;

    // Bounce paddles
    const hitPaddle1 = this.ball.x - this.ball.radius < this.paddle1.x + this.paddle1.width &&
                       this.ball.y > this.paddle1.y &&
                       this.ball.y < this.paddle1.y + this.paddle1.height;

    const hitPaddle2 = this.ball.x + this.ball.radius > this.paddle2.x &&
                       this.ball.y > this.paddle2.y &&
                       this.ball.y < this.paddle2.y + this.paddle2.height;

    if (hitPaddle1 || hitPaddle2) this.ball.vx *= -1;

    // Reset if out of bounds
    if (this.ball.x < 0 || this.ball.x > this.canvas.width) this.resetGame();
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = 'black';
    this.ctx.fillRect(this.paddle1.x, this.paddle1.y, this.paddle1.width, this.paddle1.height);
    this.ctx.fillRect(this.paddle2.x, this.paddle2.y, this.paddle2.width, this.paddle2.height);
    this.ctx.beginPath();
    this.ctx.arc(this.ball.x, this.ball.y, this.ball.radius, 0, Math.PI * 2);
    this.ctx.fill();
  }
}
