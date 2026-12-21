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

let lionFrame = 0;
let lionFrameTimer = 0;

const lionFrameWidth = 1 / 4;

const lion = {
    x: 120,
    y: 340,
    width: 100,
    height: 100
};


// =========================
// 繪製大獅
// =========================

function drawLion() {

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
// 遊戲動畫循環
// =========================

let dinosaurAnimationId = null;

function dinosaurGameLoop() {

    // 清除並重新繪製遊戲畫面
    drawDinosaurScene();

    // 更新大獅動畫
    updateLionAnimation();

    // 持續執行下一幀
    dinosaurAnimationId = requestAnimationFrame(dinosaurGameLoop);

}