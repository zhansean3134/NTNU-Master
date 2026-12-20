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

let collisionSoundPlaying = false;


// =========================
// 大地圖碰撞邊界
// 座標使用百分比
// =========================

const worldWalls = [

    // 左右校區之間的垂直道路：左側邊界
    [45.5, 0, 45.5, 45.5],
    [45.5, 56.2, 45.5, 100],

    // 左右校區之間的垂直道路：右側邊界
    [51.4, 0, 51.4, 45.5],
    [51.4, 56.2, 51.4, 100],

    // 上方道路：圖書館校區下方
    [0, 45.5, 19.8, 45.5],
    [27.7, 45.5, 45.5, 45.5],

    // 上方道路：公館校區下方
    [51.4, 45.5, 71.0, 45.5],
    [79.3, 45.5, 100, 45.5],

    // 下方道路：本部上方
    [0, 56.2, 19.1, 56.2],
    [28.9, 56.2, 45.5, 56.2],

    // 右下角：開發中區域
    [51.4, 56.2, 100, 56.2]

];


// =========================
// 初始化大世界
// =========================

function initWorld() {

    console.log("大世界地圖初始化成功!");

    const container = document.getElementById("world-map-container");

    player = document.getElementById("world-player");

    if (!container || !player) return;

    playerX = container.clientWidth / 2;
    playerY = container.clientHeight / 2;

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

    pressedKeys = {};

    collisionSoundPlaying = false;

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

    const worldScreen = document.getElementById("world-screen");

    if (!worldScreen || worldScreen.hidden) return;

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


// 避免切換視窗後角色持續移動
window.addEventListener("blur", function() {

    pressedKeys = {};

});


// =========================
// 碰撞判斷
// =========================

function checkCollision(oldX, oldY, newX, newY, width, height) {

    // 角色腳底位置
    const footY = newY + height * 0.35;

    // 碰撞範圍
    const radius = 10;

    for (const wall of worldWalls) {

        const x1 = width * wall[0] / 100;
        const y1 = height * wall[1] / 100;

        const x2 = width * wall[2] / 100;
        const y2 = height * wall[3] / 100;

        // 垂直邊界
        if (x1 === x2) {

            if (
                footY >= y1 - radius &&
                footY <= y2 + radius
            ) {

                // 向右碰撞
                if (
                    oldX <= x1 - radius &&
                    newX > x1 - radius
                ) {
                    return true;
                }

                // 向左碰撞
                if (
                    oldX >= x1 + radius &&
                    newX < x1 + radius
                ) {
                    return true;
                }

            }

        }

        // 水平邊界
        if (y1 === y2) {

            const footX = newX;

            if (
                footX >= x1 - radius &&
                footX <= x2 + radius
            ) {

                // 向下碰撞
                if (
                    oldY + height * 0.35 <= y1 - radius &&
                    newY + height * 0.35 > y1 - radius
                ) {
                    return true;
                }

                // 向上碰撞
                if (
                    oldY + height * 0.35 >= y1 + radius &&
                    newY + height * 0.35 < y1 + radius
                ) {
                    return true;
                }

            }

        }

    }

    return false;

}


// =========================
// 碰撞音效
// =========================

function playCollisionSound() {

    const sound = document.getElementById("click-sound");

    if (!sound) return;

    // 每次接觸只播放一次
    if (collisionSoundPlaying) return;

    collisionSoundPlaying = true;

    sound.currentTime = 0;

    sound.play().catch(error => {
        console.log("碰撞音效播放失敗：", error);
    });

}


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

    const speed = 220;

    let moveX = 0;
    let moveY = 0;

    if (pressedKeys["ArrowLeft"]) moveX -= 1;
    if (pressedKeys["ArrowRight"]) moveX += 1;
    if (pressedKeys["ArrowUp"]) moveY -= 1;
    if (pressedKeys["ArrowDown"]) moveY += 1;

    playerMoving = moveX !== 0 || moveY !== 0;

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

        const length = Math.hypot(moveX, moveY);

        moveX /= length;
        moveY /= length;

        const playerWidth = player.offsetWidth;
        const playerHeight = player.offsetHeight;

        let collided = false;

        // 先計算水平移動
        const nextX = playerX + moveX * speed * deltaTime;

        if (
            !checkCollision(
                playerX,
                playerY,
                nextX,
                playerY,
                width,
                height
            )
        ) {

            playerX = nextX;

        } else {

            collided = true;

        }

        // 再計算垂直移動
        const nextY = playerY + moveY * speed * deltaTime;

        if (
            !checkCollision(
                playerX,
                playerY,
                playerX,
                nextY,
                width,
                height
            )
        ) {

            playerY = nextY;

        } else {

            collided = true;

        }

        if (collided) {

            playCollisionSound();

        } else {

            collisionSoundPlaying = false;

        }

        // 地圖外圍限制
        playerX = Math.max(
            playerWidth / 2,
            Math.min(width - playerWidth / 2, playerX)
        );

        playerY = Math.max(
            playerHeight / 2,
            Math.min(height - playerHeight / 2, playerY)
        );

    } else {

        collisionSoundPlaying = false;

    }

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

    animationTime += deltaTime;

    const frameSpeed = playerMoving ? 0.13 : 0.2;

    const frame = Math.floor(animationTime / frameSpeed) % 4;

    player.style.backgroundPosition =
        `${frame * 100 / 3}% ${row * 100 / 4}%`;

    worldAnimationId = requestAnimationFrame(updatePlayer);

}