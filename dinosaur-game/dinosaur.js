// =========================
// 師大大獅跑酷遊戲
// 第一階段：畫面初始化
// =========================

const dinosaurScreen = document.getElementById("dinosaur-game-screen");
const dinosaurCanvas = document.getElementById("dinosaur-game-canvas");
const dinosaurCtx = dinosaurCanvas.getContext("2d");

const dinosaurStartPanel = document.getElementById("dinosaur-start-panel");
const dinosaurStartButton = document.getElementById("dinosaur-start-button");

const dinosaurDistanceText = document.getElementById("dinosaur-distance");


// =========================
// 顯示跑酷遊戲畫面
// =========================

function openDinosaurGame() {

    dinosaurScreen.hidden = false;

    drawDinosaurScene();

}


// =========================
// 繪製初始遊戲場景
// =========================

function drawDinosaurScene() {

    // 背景
    dinosaurCtx.fillStyle = "#dce8e8";
    dinosaurCtx.fillRect(0, 0, 960, 540);

    // 地面
    dinosaurCtx.fillStyle = "#596b55";
    dinosaurCtx.fillRect(0, 440, 960, 100);

    // 地面線
    dinosaurCtx.fillStyle = "#344b3a";
    dinosaurCtx.fillRect(0, 440, 960, 5);

    // 暫時的場景文字
    dinosaurCtx.fillStyle = "#263238";
    dinosaurCtx.font = "bold 28px sans-serif";
    dinosaurCtx.textAlign = "center";

    dinosaurCtx.fillText(
        "師大大獅學分挑戰",
        480,
        200
    );

console.log("目前障礙物數量：", obstacles.length);
drawObstacles();
drawLion();
}


// =========================
// 開始按鈕
// =========================

dinosaurStartButton.addEventListener("click", function () {

    dinosaurStartPanel.style.display = "none";

    dinosaurDistanceText.textContent = "距離：0 / 4000";

    obstacles = [];



console.log("障礙物測試：", obstacles);

dinosaurGameOver = false;

obstacles = [];
obstacleSpawnTimer = 0;
obstacleNextSpawn = 2;
dinosaurLastTime = 0;

lion.y = lion.groundY;
lion.velocityY = 0;
lion.isJumping = false;
lionJumpPause = false;
lionJumpPauseTimer = 0;
lionJumpVelocityBeforePause = 0;
lion.isCrouching = false;
lionFrame = 0;
lionFrameTimer = 0;

    // 開始遊戲動畫
    if (dinosaurAnimationId !== null) {
        cancelAnimationFrame(dinosaurAnimationId);
    }

    dinosaurGameLoop();

});

// =========================
// 大獅奔跑動畫
// =========================

const lionRunImage = new Image();

lionRunImage.src = "assets/images/dinosaur-game/lion-run-sheet.png";
// 大獅跳躍圖片
const lionJumpImage = new Image();

lionJumpImage.src = "assets/images/dinosaur-game/lion-jump.png";

// 大獅蹲低圖片
const lionCrouchImage = new Image();
lionCrouchImage.src = "assets/images/dinosaur-game/lion-crouch.png";

const gameOverImage = new Image();
gameOverImage.src = "assets/images/dinosaur-game/game-over-panel.png";

let lionFrame = 0;
let lionFrameTimer = 0;

const lionFrameWidth = 1 / 4;

const lion = {
    x: 120,
    y: 340,
    width: 100,
    height: 100,

    groundY: 340,

    velocityY: 0,

    gravity: 0.35,

    jumpPower: -12,

    isJumping: false,
    isCrouching: false,
    isDownPressed: false
};

let lionJumpPause = false;
let lionJumpPauseTimer = 0;
let lionJumpVelocityBeforePause = 0;
// =========================
// 障礙物系統
// =========================

let obstacles = [];

const obstacleTypes = [
    "通識",
    "系必修",
    "系選修"
];

const obstacleSpeed =800;

let obstacleSpawnTimer = 0;

let obstacleNextSpawn = 1.5;


// 產生障礙物
function spawnObstacle() {
    const text = obstacleTypes[
        Math.floor(Math.random() * obstacleTypes.length)
    ];

    const width = 60;
    const height = 90;

    obstacles.push({
        x: 960,
        y: 440 - height,
        width: width,
        height: height,
        text: text
    });
}

// =========================
// 繪製大獅
// =========================

function drawLion() {

    // 跳躍時使用跳躍圖片
    if (lion.isJumping) {

        if (lionJumpImage.complete && lionJumpImage.naturalWidth > 0) {
            dinosaurCtx.drawImage(
                lionJumpImage,
                lion.x,
                lion.y,
                lion.width,
                lion.height
            );
        }

        return;
    }

   if (lion.isCrouching) {

    if (lionCrouchImage.complete && lionCrouchImage.naturalWidth > 0) {

        dinosaurCtx.drawImage(
            lionCrouchImage,
            lion.x + 15,
            lion.y + 46,
            70,
            54
        );

    }

    return;
}
    // 一般奔跑動畫
    if (!lionRunImage.complete || lionRunImage.naturalWidth === 0) {
        return;
    }

    const frameWidth = lionRunImage.naturalWidth / 4;

    dinosaurCtx.drawImage(
        lionRunImage,
        lionFrame * frameWidth,
        0,
        frameWidth,
        lionRunImage.naturalHeight,
        lion.x,
        lion.y,
        lion.width,
        lion.height
    );

}

// =========================
// 繪製障礙物
// =========================

function drawObstacles() {

    obstacles.forEach(obstacle => {

        // 障礙物外框
        dinosaurCtx.fillStyle = "#455a64";

        dinosaurCtx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        // 文字
        dinosaurCtx.fillStyle = "#ffffff";

        dinosaurCtx.font = "bold 24px sans-serif";

        dinosaurCtx.textAlign = "center";
        dinosaurCtx.textBaseline = "middle";

        const characters = [...obstacle.text];

        characters.forEach((character, index) => {

            dinosaurCtx.fillText(
                character,
                obstacle.x + obstacle.width / 2,
                obstacle.y + 25 + index * 28
            );

        });

    });

}


// =========================
// 更新奔跑動畫
// =========================

function updateLionAnimation() {

    lionFrameTimer++;

    if (lionFrameTimer >= 16) {

        lionFrameTimer = 0;

        lionFrame = (lionFrame + 1) % 4;

    }

}

// =========================
// 大獅跳躍更新
// =========================
function updateLionJump() {

    if (!lion.isJumping) {
        return;
    }

    // 最高點停頓
    if (lionJumpPause) {

        lionJumpPauseTimer -= 1 / 60;

        if (lionJumpPauseTimer <= 0) {
            lionJumpPause = false;

            // 恢復下落速度，並稍微加快
            lion.velocityY = lionJumpVelocityBeforePause + lion.gravity * 8;
        }

        return;
    }

    // 重力影響
    lion.velocityY += lion.gravity;

    // 按住下方向鍵時，加速下落
// 按住下方向鍵時，加速下落
if (lion.isDownPressed) {
    lion.velocityY += 0.8;
}

    // 更新垂直位置
    lion.y += lion.velocityY;

    // 抵達最高點
    if (lion.velocityY >= 0 && lion.y < lion.groundY) {

        lionJumpPause = true;
        lionJumpPauseTimer = 0.1;

        lionJumpVelocityBeforePause = lion.velocityY;

        return;
    }

    // 回到地面
    if (lion.y >= lion.groundY) {

        lion.y = lion.groundY;
        lion.velocityY = 0;
        lion.isJumping = false;

        lionJumpPause = false;
        lionJumpPauseTimer = 0;
    }
}

// =========================
// 碰撞判定
// =========================

function checkCollision() {

    // 大獅的碰撞範圍
    const lionBox = {
        x: lion.x + 20,
        y: lion.y + 15,
        width: 60,
        height: 80
    };

    // 檢查每個障礙物
    for (const obstacle of obstacles) {

        const obstacleBox = {
            x: obstacle.x,
            y: obstacle.y,
            width: obstacle.width,
            height: obstacle.height
        };

        // 矩形碰撞判定
        if (
            lionBox.x < obstacleBox.x + obstacleBox.width &&
            lionBox.x + lionBox.width > obstacleBox.x &&
            lionBox.y < obstacleBox.y + obstacleBox.height &&
            lionBox.y + lionBox.height > obstacleBox.y
        ) {
            return true;
        }
    }

    return false;
}

function endDinosaurGame() {
    dinosaurGameOver = true;

    if (dinosaurAnimationId !== null) {
        cancelAnimationFrame(dinosaurAnimationId);
        dinosaurAnimationId = null;
    }

    drawDinosaurScene();

    if (gameOverImage.complete && gameOverImage.naturalWidth > 0) {
        dinosaurCtx.drawImage(
            gameOverImage,
            0,
            0,
            960,
            540
        );
    }

    console.log("遊戲失敗：碰撞障礙物");
}

// =========================
// 更新障礙物
// =========================

function updateObstacles(deltaTime) {
    obstacleSpawnTimer += deltaTime;
    console.log(
    "計時器：", obstacleSpawnTimer,
    "生成門檻：", obstacleNextSpawn
);

    if (obstacleSpawnTimer >= obstacleNextSpawn) {
        spawnObstacle();
        obstacleSpawnTimer = 0;
        obstacleNextSpawn = 2 + Math.random() * 1.5;
    }

    obstacles.forEach(obstacle => {
        obstacle.x -= obstacleSpeed * deltaTime;
    });

    obstacles = obstacles.filter(obstacle => {
        return obstacle.x + obstacle.width > 0;
    });
}


// =========================
// 執行跳躍
// =========================

function lionJump() {

    if (lion.isJumping) {
        return;
    }

    lion.isJumping = true;

    lion.velocityY = lion.jumpPower;

}

// =========================
// 遊戲動畫循環
// =========================

let dinosaurAnimationId = null;
let dinosaurLastTime = 0;
let dinosaurGameOver = false;

function dinosaurGameLoop(timestamp) {

    if (dinosaurGameOver) return;

    if (dinosaurLastTime === 0) {
        dinosaurLastTime = timestamp;
    }

    let deltaTime = (timestamp - dinosaurLastTime) / 1000;

    if (!Number.isFinite(deltaTime)) {
        deltaTime = 0;
    }

    deltaTime = Math.min(deltaTime, 0.05);
    dinosaurLastTime = timestamp;

    updateLionAnimation();
    updateLionJump();
    updateObstacles(deltaTime);

    drawDinosaurScene();

    if (checkCollision()) {
        endDinosaurGame();
        return;
    }

    dinosaurAnimationId = requestAnimationFrame(dinosaurGameLoop);
}

// =========================
// 鍵盤控制
// =========================

document.addEventListener("keydown", function(event) {

    if (event.code === "ArrowDown") {
    lion.isDownPressed = true;
    }

    if (dinosaurScreen.hidden) {
        return;
    }

    // 空白鍵或上方向鍵：跳躍
    if (event.code === "Space" || event.code === "ArrowUp") {

        event.preventDefault();

        if (dinosaurStartPanel.style.display === "none") {
            lionJump();
        }

    }

    // 下方向鍵：蹲低
    if (event.code === "ArrowDown") {

        event.preventDefault();

        if (
            dinosaurStartPanel.style.display === "none" &&
            !lion.isJumping
        ) {
            lion.isCrouching = true;
        }

    }

});


// 放開下方向鍵：恢復奔跑
document.addEventListener("keyup", function(event) {

    if (event.code === "ArrowDown") {
        lion.isDownPressed = false;
        lion.isCrouching = false;
    }

});

dinosaurCanvas.addEventListener("click", function () {

    if (!dinosaurGameOver) {
        return;
    }

    dinosaurStartPanel.style.display = "block";

    dinosaurGameOver = false;

});