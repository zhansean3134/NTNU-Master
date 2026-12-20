// =========================
// 大世界地圖與玩家系統
// =========================

let player = null;

let playerX = 0;
let playerY = 0;

let playerDirection = "down";

let playerMoving = false;

let pressedKeys = {};

let lastFrameTime = 0;
let animationTime = 0;

let worldAnimationId = null;


// 初始化大世界
function initWorld() {

    console.log("大世界地圖初始化成功!");

    const container = document.getElementById("world-map-container");

    player = document.getElementById("world-player");

    if (!container || !player) return;

    // 玩家初始位置：地圖中央
    playerX = container.clientWidth / 2;
    playerY = container.clientHeight / 2;

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

    pressedKeys = {};

    // 避免重複啟動動畫
    if (worldAnimationId !== null) {
        cancelAnimationFrame(worldAnimationId);
    }

    lastFrameTime = 0;
    animationTime = 0;

    worldAnimationId = requestAnimationFrame(updatePlayer);
}


// =========================
// 鍵盤控制
// =========================

document.addEventListener("keydown", function(event) {

    if (document.getElementById("world-screen").hidden) return;

    const keys = [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight"
    ];

    if (!keys.includes(event.key)) return;

    event.preventDefault();

    pressedKeys[event.key] = true;

});


document.addEventListener("keyup", function(event) {

    pressedKeys[event.key] = false;

});


// =========================
// 玩家移動與動畫
// =========================

function updatePlayer(timestamp) {

    if (!player) return;

    const container = document.getElementById("world-map-container");

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (lastFrameTime === 0) {
        lastFrameTime = timestamp;
    }

    const deltaTime = Math.min((timestamp - lastFrameTime) / 1000, 0.05);

    lastFrameTime = timestamp;

    // 移動速度
    const speed = 220;

    let moveX = 0;
    let moveY = 0;

    if (pressedKeys["ArrowLeft"]) {
        moveX -= 1;
    }

    if (pressedKeys["ArrowRight"]) {
        moveX += 1;
    }

    if (pressedKeys["ArrowUp"]) {
        moveY -= 1;
    }

    if (pressedKeys["ArrowDown"]) {
        moveY += 1;
    }

    playerMoving = moveX !== 0 || moveY !== 0;

    // 判斷角色方向
    if (playerMoving) {

        if (moveX < 0) {
            playerDirection = "left";
        } else if (moveX > 0) {
            playerDirection = "right";
        } else if (moveY < 0) {
            playerDirection = "up";
        } else if (moveY > 0) {
            playerDirection = "down";
        }

        // 避免斜向移動速度比較快
        const length = Math.hypot(moveX, moveY);

        moveX /= length;
        moveY /= length;

        playerX += moveX * speed * deltaTime;
        playerY += moveY * speed * deltaTime;

    }

    // 地圖邊界
    const playerWidth = player.offsetWidth;
    const playerHeight = player.offsetHeight;

    playerX = Math.max(playerWidth / 2, Math.min(width - playerWidth / 2, playerX));

    playerY = Math.max(playerHeight / 2, Math.min(height - playerHeight / 2, playerY));

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";


    // =========================
    // 精靈圖動畫
    // =========================

    const directionRows = {
        idle: 0,
        left: 1,
        right: 2,
        up: 3,
        down: 4
    };

    const row = playerMoving
        ? directionRows[playerDirection]
        : directionRows.idle;

    // 動畫速度
    animationTime += deltaTime;

    const frameSpeed = playerMoving ? 0.13 : 0.2;

    const frame = Math.floor(animationTime / frameSpeed) % 4;

    // 設定精靈圖影格
    player.style.backgroundPosition =
        `${frame * 100 / 3}% ${row * 100 / 4}%`;


    worldAnimationId = requestAnimationFrame(updatePlayer);

}