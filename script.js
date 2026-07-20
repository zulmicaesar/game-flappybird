const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let birdY = 200;
let birdVelocity = 0;
let gravity = 0.5;
let jump = -10;
let score = 0;
let gameOver = false;
let pipes = [];
let frame = 0;

const bird = { x: 60, width: 34, height: 24 };
const pipeWidth = 52;
const pipeGap = 130;

// Kontrol (klik / tap HP / spasi)
document.addEventListener('click', flap);
document.addEventListener('touchstart', (e) => {
  e.preventDefault();
  flap();
});
document.addEventListener('keydown', (e) => {
  if (e.key === ' ' || e.key === 'Spacebar') flap();
});

function flap() {
  if (!gameOver) birdVelocity = jump;
  else resetGame(); // klik lagi setelah game over
}

function resetGame() {
  birdY = 200;
  birdVelocity = 0;
  pipes = [];
  score = 0;
  frame = 0;
  gameOver = false;
}

function update() {
  if (gameOver) return;

  birdVelocity += gravity;
  birdY += birdVelocity;

  // Buat pipa baru
  frame++;
  if (frame % 90 === 0) {
    const topHeight = Math.random() * (canvas.height - pipeGap - 100) + 50;
    pipes.push({
      x: canvas.width,
      top: topHeight,
      passed: false
    });
  }

  // Gerakkan pipa
  for (let i = 0; i < pipes.length; i++) {
    pipes[i].x -= 2;

    // Cek score
    if (!pipes[i].passed && pipes[i].x + pipeWidth < bird.x) {
      pipes[i].passed = true;
      score++;
    }

    // Tabrakan
    if (
      bird.x + bird.width > pipes[i].x &&
      bird.x < pipes[i].x + pipeWidth &&
      (birdY < pipes[i].top || birdY + bird.height > pipes[i].top + pipeGap)
    ) {
      gameOver = true;
    }
  }

  // Hapus pipa yang keluar layar
  if (pipes.length && pipes[0].x < -pipeWidth) pipes.shift();

  // Tabrakan lantai & langit
  if (birdY + bird.height > canvas.height || birdY < 0) gameOver = true;
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Burung (kita gambar kotak kuning dulu, nanti bisa diganti gambar)
  ctx.fillStyle = '#f7d51d';
  ctx.fillRect(bird.x, birdY, bird.width, bird.height);

  // Pipa
  ctx.fillStyle = '#5cb85c';
  for (let pipe of pipes) {
    ctx.fillRect(pipe.x, 0, pipeWidth, pipe.top);                    // pipa atas
    ctx.fillRect(pipe.x, pipe.top + pipeGap, pipeWidth, canvas.height); // pipa bawah
  }

  // Score
  ctx.fillStyle = 'white';
  ctx.font = 'bold 36px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(score, canvas.width/2, 60);

  if (gameOver) {
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'white';
    ctx.font = 'bold 28px Arial';
    ctx.fillText('GAME OVER', canvas.width/2, canvas.height/2 - 20);
    ctx.font = '18px Arial';
    ctx.fillText('Klik / Tap untuk main lagi', canvas.width/2, canvas.height/2 + 30);
  }
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

resetGame();
gameLoop();
