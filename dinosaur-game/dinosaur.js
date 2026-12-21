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

    drawLion();
}


// =========================
// 開始按鈕
// =========================

dinosaurStartButton.addEventListener("click", function () {

    dinosaurStartPanel.style.display = "none";

    dinosaurDistanceText.textContent = "距離：0 / 4000";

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
    isCrouching: false
};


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

    // 蹲低時使用蹲低圖片
    if (lion.isCrouching) {

        if (lionCrouchImage.complete && lionCrouchImage.naturalWidth > 0) {
            dinosaurCtx.drawImage(
                lionCrouchImage,
                lion.x,
                lion.y,
                lion.width,
                lion.height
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

    // 重力影響
    lion.velocityY += lion.gravity;

    // 更新垂直位置
    lion.y += lion.velocityY;

    // 回到地面
    if (lion.y >= lion.groundY) {

        lion.y = lion.groundY;

        lion.velocityY = 0;

        lion.isJumping = false;

    }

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

function dinosaurGameLoop() {

    // 清除並重新繪製遊戲畫面
    drawDinosaurScene();

    // 更新大獅動畫
    updateLionAnimation();

    // 更新大獅跳躍
    updateLionJump();

    // 持續執行下一幀
    dinosaurAnimationId = requestAnimationFrame(dinosaurGameLoop);

}

// =========================
// 鍵盤控制
// =========================

document.addEventListener("keydown", function(event) {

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

        lion.isCrouching = false;

    }

});