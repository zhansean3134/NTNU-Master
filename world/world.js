// =========================
// 大世界地圖與玩家系統
// =========================
// 地圖切換出口冷卻
let exitCooldownUntil = 0;
let player = null;

let playerX = 0;
let playerY = 0;

let playerDirection = "down";

let playerMoving = false;

let pressedKeys = {};

let lastFrameTime = 0;
let animationTime = 0;

let worldAnimationId = null;

// 碰撞狀態
let wallCollisionActive = false;
let developmentCollisionActive = false;

// 開發中提示計時器
let developmentMessageTimer = null;


// =========================
// 原始地圖尺寸
// =========================

const MAP_SOURCE_WIDTH = 2050;
const MAP_SOURCE_HEIGHT = 1158;


// =========================
// 碰撞線座標
// 使用原始地圖像素
// =========================

const COLLISION_LINES = [

    // 上方水平邊界
    { x1: 5, y1: 528, x2: 375, y2: 528 },
    { x1: 592, y1: 528, x2: 930, y2: 528 },

    // 中央道路左側
    { x1: 930, y1: 528, x2: 930, y2: 0 },

    // 中央道路右側
    { x1: 1051, y1: 0, x2: 1051, y2: 528 },

    // 上方右側邊界
    { x1: 1051, y1: 528, x2: 1466, y2: 528 },
    { x1: 1614, y1: 528, x2: 2047, y2: 528 },

    // 下方右側邊界
    { x1: 2047, y1: 656, x2: 1056, y2: 656 },

    // 右下區域左側
    { x1: 1056, y1: 656, x2: 1056, y2: 1158 },

    // 下方中央邊界
    { x1: 929, y1: 1158, x2: 929, y2: 656 },
    { x1: 931, y1: 656, x2: 598, y2: 656 },
    { x1: 364, y1: 656, x2: 0, y2: 656 }

];


// =========================
// 初始化大世界
// =========================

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

    wallCollisionActive = false;
    developmentCollisionActive = false;

    // 建立開發中提示
    createDevelopmentMessage();

    // 避免重複啟動動畫
    if (worldAnimationId !== null) {
        cancelAnimationFrame(worldAnimationId);
    }

    lastFrameTime = 0;
    animationTime = 0;

    worldAnimationId = requestAnimationFrame(updatePlayer);

}

// =========================
// 進入本部地圖
// =========================

function enterMainMap() {

    const worldScreen = document.getElementById("world-screen");
    const mainMapScreen = document.getElementById("main-map-screen");
    const mainContainer = document.getElementById("main-map-container");

    if (!worldScreen || !mainMapScreen || !mainContainer || !player) {
        return;
    }

    // 停止大世界動畫
    if (worldAnimationId !== null) {
        cancelAnimationFrame(worldAnimationId);
        worldAnimationId = null;
    }

    // 將同一個大獅移至本部地圖
    mainContainer.appendChild(player);

    // 顯示本部、隱藏大世界
    worldScreen.hidden = true;
    mainMapScreen.hidden = false;

    // 本部地圖出生位置：原始圖片座標 (857, 804)
    playerX = 857 / 1706 * mainContainer.clientWidth;
    playerY = 804 / 960 * mainContainer.clientHeight;

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

    // 重置移動狀態
    pressedKeys = {};
    playerMoving = false;
    // 進入本部後，1 秒內不檢查出口
    exitCooldownUntil = performance.now() + 1000;

    // 啟動本部地圖移動
lastFrameTime = 0;
animationTime = 0;

worldAnimationId = requestAnimationFrame(updateMainPlayer);

    console.log("成功進入師大本部！");
}

// =========================
// 進入圖書館
// =========================

function enterLibraryMap() {

    const worldScreen = document.getElementById("world-screen");
    const libraryScreen = document.getElementById("library-map-screen");
    const libraryContainer = document.getElementById("library-map-container");

    if (!worldScreen || !libraryScreen || !libraryContainer || !player) {
        return;
    }

    // 停止大世界動畫
    if (worldAnimationId !== null) {
        cancelAnimationFrame(worldAnimationId);
        worldAnimationId = null;
    }

    // 移動大獅
    libraryContainer.appendChild(player);

    // 切換畫面
    worldScreen.hidden = true;
    libraryScreen.hidden = false;

    // 出生位置 (686, 484)
    playerX = 686 / 1344 * libraryContainer.clientWidth;
    playerY = 484 / 756 * libraryContainer.clientHeight;

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

    // 重置狀態
    pressedKeys = {};
    playerMoving = false;

    // 1 秒出口冷卻
    exitCooldownUntil = performance.now() + 1000;

    lastFrameTime = 0;
    animationTime = 0;

    // 啟動圖書館移動
    worldAnimationId = requestAnimationFrame(updateLibraryPlayer);

    console.log("成功進入圖書館！");
}

// =========================
// 進入公館小地圖
// =========================

function enterGongguanMap() {

    const worldScreen = document.getElementById("world-screen");
    const gongguanScreen = document.getElementById("gongguan-map-screen");
    const gongguanContainer = document.getElementById("gongguan-map-container");

    if (!worldScreen || !gongguanScreen || !gongguanContainer || !player) {
        return;
    }

    // 停止大世界動畫
    if (worldAnimationId !== null) {
        cancelAnimationFrame(worldAnimationId);
        worldAnimationId = null;
    }

    // 將大獅移動到公館地圖
    gongguanContainer.appendChild(player);

    worldScreen.hidden = true;
    gongguanScreen.hidden = false;

    const width = gongguanContainer.clientWidth;
    const height = gongguanContainer.clientHeight;

    // 出生位置：(878, 689)
    playerX = 878 / 1706 * width;

    playerY =
        689 / 960 * height - player.offsetHeight * 0.35;

    pressedKeys = {};
    playerMoving = false;

    lastFrameTime = 0;
    animationTime = 0;

    exitCooldownUntil = performance.now() + 1000;

    worldAnimationId = requestAnimationFrame(updateGongguanPlayer);

    console.log("成功進入公館地圖！");
}

// =========================
// 公館地圖玩家移動
// =========================

function updateGongguanPlayer(timestamp) {

    if (!player) return;

    const container = document.getElementById("gongguan-map-container");

    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!lastFrameTime) {
        lastFrameTime = timestamp;
    }

    const deltaTime = Math.min((timestamp - lastFrameTime) / 1000, 0.05);
    lastFrameTime = timestamp;

    const speed = 220;

    let moveX = 0;
    let moveY = 0;

    if (pressedKeys["ArrowUp"]) moveY -= 1;
    if (pressedKeys["ArrowDown"]) moveY += 1;
    if (pressedKeys["ArrowLeft"]) moveX -= 1;
    if (pressedKeys["ArrowRight"]) moveX += 1;

    const moving = moveX !== 0 || moveY !== 0;

    if (moving) {
        const length = Math.sqrt(moveX * moveX + moveY * moveY);

        moveX /= length;
        moveY /= length;

        playerX += moveX * speed * deltaTime;
        playerY += moveY * speed * deltaTime;

        playerDirection =
            Math.abs(moveX) > Math.abs(moveY)
                ? (moveX > 0 ? "right" : "left")
                : (moveY > 0 ? "down" : "up");
    }

    playerMoving = moving;

    // 限制角色不超出地圖
    const halfWidth = player.offsetWidth / 2;
    const footOffset = player.offsetHeight * 0.35;

    playerX = Math.max(halfWidth, Math.min(width - halfWidth, playerX));
    playerY = Math.max(0, Math.min(height - footOffset, playerY));

    // 更新角色位置
    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

    // 更新角色動畫
    // 精靈圖動畫
const directionRows = {
    idle: 0,
    left: 1,
    right: 2,
    up: 3,
    down: 4
};

animationTime += deltaTime;

const row = moving
    ? directionRows[playerDirection]
    : directionRows.idle;

const frameSpeed = moving ? 0.13 : 0.2;

const frame = Math.floor(
    animationTime / frameSpeed
) % 4;

player.style.backgroundPosition =
    `${frame * 100 / 3}% ${row * 100 / 4}%`;

    // 公館出口判定
    const sourceX = playerX / width * 1706;
    const sourceY = (playerY + footOffset) / height * 960;

    if (
        performance.now() >= exitCooldownUntil &&
        sourceX >= 666 &&
        sourceX <= 973 &&
        sourceY >= 840 &&
        sourceY <= 960
    ) {
        returnToWorld(600, 1538);
        return;
    }

    worldAnimationId = requestAnimationFrame(updateGongguanPlayer);
}

// =========================
// 返回大世界
// =========================

function returnToWorld(returnY = 670, returnX = 550){

    const worldScreen = document.getElementById("world-screen");
    const mainMapScreen = document.getElementById("main-map-screen");
    const libraryScreen = document.getElementById("library-map-screen");
    const gongguanScreen = document.getElementById("gongguan-map-screen");
    
    const worldContainer = document.getElementById("world-map-container");

   if (!worldScreen || !mainMapScreen || !libraryScreen || !gongguanScreen || !worldContainer || !player) {
    return;
    }

    // 停止本部地圖動畫
    if (worldAnimationId !== null) {
        cancelAnimationFrame(worldAnimationId);
        worldAnimationId = null;
    }

    // 將大獅移回大世界容器
    worldContainer.appendChild(player);

    // 顯示大世界，隱藏本部
mainMapScreen.hidden = true;
libraryScreen.hidden = true;
gongguanScreen.hidden = true;
worldScreen.hidden = false;
    // 返回位置：大世界原始地圖座標
    const worldWidth = worldContainer.clientWidth;
    const worldHeight = worldContainer.clientHeight;

    const playerHeight = player.offsetHeight;
    const footOffset = playerHeight * 0.35;

   playerX = returnX / MAP_SOURCE_WIDTH * worldWidth;

    // 腳底中心放在 Y=670，位於原本 Y=656 邊界下方
    playerY =
    returnY / MAP_SOURCE_HEIGHT * worldHeight - footOffset;

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

    // 重置鍵盤與動畫狀態
    pressedKeys = {};
    playerMoving = false;

    lastFrameTime = 0;
    animationTime = 0;

    // 重新啟動大世界移動
    worldAnimationId = requestAnimationFrame(updatePlayer);

    console.log("成功返回大世界！");
}

// =========================
// 本部地圖玩家移動
// =========================

function updateMainPlayer(timestamp) {

    if (!player) return;

    const container = document.getElementById("main-map-container");

    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (lastFrameTime === 0) {
        lastFrameTime = timestamp;
    }

    const deltaTime = Math.min(
        (timestamp - lastFrameTime) / 1000,
        0.05
    );

    lastFrameTime = timestamp;

    const speed = 220;

    let moveX = 0;
    let moveY = 0;

    if (pressedKeys["ArrowLeft"]) moveX -= 1;
    if (pressedKeys["ArrowRight"]) moveX += 1;
    if (pressedKeys["ArrowUp"]) moveY -= 1;
    if (pressedKeys["ArrowDown"]) moveY += 1;

    const hasInput = moveX !== 0 || moveY !== 0;

    if (hasInput) {

        if (moveX < 0) {
            playerDirection = "left";
        } else if (moveX > 0) {
            playerDirection = "right";
        } else if (moveY < 0) {
            playerDirection = "up";
        } else {
            playerDirection = "down";
        }

        const length = Math.hypot(moveX, moveY);

        moveX /= length;
        moveY /= length;
    }

// =========================
// 計算新位置
// =========================

const oldX = playerX;
const oldY = playerY;

const nextX = playerX + moveX * speed * deltaTime;
const nextY = playerY + moveY * speed * deltaTime;

// 玩家腳底中心
const footOffset = player.offsetHeight * 0.35;

const oldFootY = oldY + footOffset;
const nextFootY = nextY + footOffset;

// 轉換成本部原始圖片座標
const oldSourceY = oldFootY / height * 960;
const nextSourceY = nextFootY / height * 960;

const nextSourceX = nextX / width * 1706;

// =========================
// 本部出口判定
// =========================

if (
    performance.now() >= exitCooldownUntil &&
    nextSourceX >= 732 &&
    nextSourceX <= 955 &&
    nextSourceY >= 864 &&
    nextSourceY <= 957
) {
    console.log("大獅進入本部出口！");

    returnToWorld();

    return;
}

// 尚未抵達出口，正常更新位置
playerX = nextX;
playerY = nextY;

    // 限制在地圖範圍內
    const playerWidth = player.offsetWidth;
    const playerHeight = player.offsetHeight;

    playerX = Math.max(
        playerWidth / 2,
        Math.min(width - playerWidth / 2, playerX)
    );

    playerY = Math.max(
        playerHeight / 2,
        Math.min(height - playerHeight / 2, playerY)
    );

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

    // 精靈圖動畫
    const directionRows = {
        idle: 0,
        left: 1,
        right: 2,
        up: 3,
        down: 4
    };

    animationTime += deltaTime;

    const row = hasInput
        ? directionRows[playerDirection]
        : directionRows.idle;

    const frameSpeed = hasInput ? 0.13 : 0.2;

    const frame = Math.floor(
        animationTime / frameSpeed
    ) % 4;

    player.style.backgroundPosition =
        `${frame * 100 / 3}% ${row * 100 / 4}%`;

    // 下一幀
    worldAnimationId = requestAnimationFrame(updateMainPlayer);
}

// =========================
// 圖書館玩家移動
// =========================

function updateLibraryPlayer(timestamp) {

    if (!player) return;

    const container = document.getElementById("library-map-container");

    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (lastFrameTime === 0) {
        lastFrameTime = timestamp;
    }

    const deltaTime = Math.min(
        (timestamp - lastFrameTime) / 1000,
        0.05
    );

    lastFrameTime = timestamp;

    const speed = 220;

    let moveX = 0;
    let moveY = 0;

    if (pressedKeys["ArrowLeft"]) moveX -= 1;
    if (pressedKeys["ArrowRight"]) moveX += 1;
    if (pressedKeys["ArrowUp"]) moveY -= 1;
    if (pressedKeys["ArrowDown"]) moveY += 1;

    const hasInput = moveX !== 0 || moveY !== 0;

    if (hasInput) {

        if (moveX < 0) {
            playerDirection = "left";
        } else if (moveX > 0) {
            playerDirection = "right";
        } else if (moveY < 0) {
            playerDirection = "up";
        } else {
            playerDirection = "down";
        }

        const length = Math.hypot(moveX, moveY);

        moveX /= length;
        moveY /= length;
    }

    // 計算新位置
    const nextX = playerX + moveX * speed * deltaTime;
    const nextY = playerY + moveY * speed * deltaTime;

    // 玩家腳底中心
    const footOffset = player.offsetHeight * 0.35;

    // 轉換成圖書館原始圖片座標
    const nextSourceX = nextX / width * 1344;

    const nextSourceY =
        (nextY + footOffset) / height * 756;

    // =========================
    // 圖書館出口判定
    // =========================

    if (
        performance.now() >= exitCooldownUntil &&
        nextSourceX >= 589 &&
        nextSourceX <= 795 &&
        nextSourceY >= 670 &&
        nextSourceY <= 755
    ) {

        console.log("大獅進入圖書館出口！");

        returnToWorld(503);

        return;
    }

    // 更新位置
    playerX = nextX;
    playerY = nextY;

    // 地圖邊界
    const playerWidth = player.offsetWidth;
    const playerHeight = player.offsetHeight;

    playerX = Math.max(
        playerWidth / 2,
        Math.min(width - playerWidth / 2, playerX)
    );

    playerY = Math.max(
        playerHeight / 2,
        Math.min(height - playerHeight / 2, playerY)
    );

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

    // 精靈圖動畫
    const directionRows = {
        idle: 0,
        left: 1,
        right: 2,
        up: 3,
        down: 4
    };

    animationTime += deltaTime;

    const row = hasInput
        ? directionRows[playerDirection]
        : directionRows.idle;

    const frameSpeed = hasInput ? 0.13 : 0.2;

    const frame = Math.floor(
        animationTime / frameSpeed
    ) % 4;

    player.style.backgroundPosition =
        `${frame * 100 / 3}% ${row * 100 / 4}%`;

    // 下一幀
    worldAnimationId = requestAnimationFrame(updateLibraryPlayer);
}

// =========================
// 建立開發中提示
// =========================

function createDevelopmentMessage() {

    const worldScreen = document.getElementById("world-screen");

    if (!worldScreen) return;

    let message = document.getElementById("world-dev-message");

    if (!message) {

        message = document.createElement("div");

        message.id = "world-dev-message";

        message.textContent = "開發中";

        message.style.position = "absolute";
        message.style.left = "50%";
        message.style.top = "50%";
        message.style.transform = "translate(-50%, -50%)";

        message.style.padding = "18px 45px";

        message.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
        message.style.color = "#ffffff";

        message.style.fontSize = "clamp(20px, 3vw, 36px)";
        message.style.fontWeight = "bold";

        message.style.borderRadius = "12px";

        message.style.zIndex = "1000";

        message.style.pointerEvents = "none";

        message.style.display = "none";

        worldScreen.appendChild(message);

    }

}


// =========================
// 顯示開發中提示
// =========================

function showDevelopmentMessage() {

    const message = document.getElementById("world-dev-message");

    if (!message) return;

    message.style.display = "block";

    // 清除之前的計時器
    if (developmentMessageTimer !== null) {
        clearTimeout(developmentMessageTimer);
    }

    developmentMessageTimer = setTimeout(function() {

        message.style.display = "none";

        developmentMessageTimer = null;

    }, 2000);

}


// =========================
// 鍵盤控制
// =========================

document.addEventListener("keydown", function(event) {

    document.addEventListener("keydown", function(event) {

    if (!document.getElementById("dinosaur-game-screen").hidden) {
        return;
    }

    // 原本的地圖移動程式碼全部保留
});

    const worldScreen = document.getElementById("world-screen");
    const mainMapScreen = document.getElementById("main-map-screen");
    const libraryScreen = document.getElementById("library-map-screen");
    const gongguanScreen = document.getElementById("gongguan-map-screen");
    
    if (
        (!worldScreen || worldScreen.hidden) &&
        (!mainMapScreen || mainMapScreen.hidden) &&
        (!libraryScreen || libraryScreen.hidden) &&
        (!gongguanScreen || gongguanScreen.hidden)
    ) {
        return;
    }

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


// 避免切換視窗後方向鍵卡住
window.addEventListener("blur", function() {

    pressedKeys = {};

});


// =========================
// 座標轉換
// CSS 座標轉原始地圖座標
// =========================

function toSourceX(x, width) {

    return x / width * MAP_SOURCE_WIDTH;

}


function toSourceY(y, height) {

    return y / height * MAP_SOURCE_HEIGHT;

}


// =========================
// 檢查水平碰撞線
// =========================

function checkHorizontalCollision(oldY, newY, footX) {

    for (const line of COLLISION_LINES) {

        // 只處理水平線
        if (line.y1 !== line.y2) continue;

        const minX = Math.min(line.x1, line.x2);
        const maxX = Math.max(line.x1, line.x2);

        // 玩家腳底位置必須在線段範圍內
        if (footX < minX || footX > maxX) continue;

        const wallY = line.y1;

        // 從上往下穿越
        if (oldY < wallY && newY >= wallY) {
            return true;
        }

        // 從下往上穿越
        if (oldY > wallY && newY <= wallY) {
            return true;
        }

    }

    return false;

}


// =========================
// 檢查垂直碰撞線
// =========================

function checkVerticalCollision(oldX, newX, footY) {

    for (const line of COLLISION_LINES) {

        // 只處理垂直線
        if (line.x1 !== line.x2) continue;

        const minY = Math.min(line.y1, line.y2);
        const maxY = Math.max(line.y1, line.y2);

        // 玩家腳底位置必須在線段範圍內
        if (footY < minY || footY > maxY) continue;

        const wallX = line.x1;

        // 從左往右穿越
        if (oldX < wallX && newX >= wallX) {
            return true;
        }

        // 從右往左穿越
        if (oldX > wallX && newX <= wallX) {
            return true;
        }

    }

    return false;

}


// =========================
// 檢查右下角開發中區域
// =========================

function checkDevelopmentArea(x, y) {

    // 右下角白色區域
    // 完全禁止進入

    return (
        x >= 1056 &&
        y >= 656
    );

}


// =========================
// 播放碰撞音效
// =========================

function playCollisionSound() {

    const sound = document.getElementById("click-sound");

    if (!sound) return;

    sound.currentTime = 0;

    sound.play().catch(function(error) {

        console.log("碰撞音效播放失敗:", error);

    });

}


// =========================
// 玩家移動與動畫
// =========================

function updatePlayer(timestamp) {

    if (!player) return;

    const container = document.getElementById("world-map-container");

    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (lastFrameTime === 0) {
        lastFrameTime = timestamp;
    }

    const deltaTime = Math.min(
        (timestamp - lastFrameTime) / 1000,
        0.05
    );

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


    // =========================
    // 判斷角色方向
    // =========================

    const hasInput = moveX !== 0 || moveY !== 0;

    if (hasInput) {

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

    }


    // =========================
    // 玩家腳底座標
    // =========================

    const playerHeight = player.offsetHeight;

    // 以角色腳底中心作為碰撞判定點
    const footOffset = playerHeight * 0.35;

    const footX = playerX;

    const footY = playerY + footOffset;


    // 原始地圖座標
    const sourceFootX = toSourceX(footX, width);

    const sourceFootY = toSourceY(footY, height);


    // =========================
    // 計算移動距離
    // =========================

    const moveDistanceX = moveX * speed * deltaTime;

    const moveDistanceY = moveY * speed * deltaTime;

// =========================
// 公館入口：由下往上進入
// =========================

if (moveDistanceY < 0) {

    const candidateX = playerX + moveDistanceX;
    const candidateFootX = toSourceX(candidateX, width);

    const candidateFootY = toSourceY(
        playerY + moveDistanceY + footOffset,
        height
    );

    if (
        sourceFootY > 426 &&
        candidateFootY <= 426 &&
        candidateFootX >= 1453 &&
        candidateFootX <= 1623
    ) {
        enterGongguanMap();
        return;
    }
}

    // 圖書館入口：由下往上進入
if (moveDistanceY < 0) {

    const candidateX = playerX + moveDistanceX;
    const candidateFootX = toSourceX(candidateX, width);

    const candidateFootY = toSourceY(
        playerY + moveDistanceY + footOffset,
        height
    );

    if (
        sourceFootY > 503 &&
        candidateFootY <= 503 &&
        candidateFootX >= 408 &&
        candidateFootX <= 568
    ) {
        enterLibraryMap();
        return;
    }
}

// =========================
// 本部入口切換判定
// =========================

// 只允許由上往下進入
if (moveDistanceY > 0) {

    const candidateX = playerX + moveDistanceX;

    const candidateFootX = toSourceX(candidateX, width);

    const candidateFootY = toSourceY(
        playerY + moveDistanceY + footOffset,
        height
    );

    // 大獅腳底中心跨越 Y=718
    if (
        sourceFootY < 718 &&
        candidateFootY >= 718 &&
        candidateFootX >= 394 &&
        candidateFootX <= 590
    ) {

        enterMainMap();

        return;
    }

}


    let nextX = playerX;
    let nextY = playerY;

    let wallBlocked = false;
    let developmentBlocked = false;


    // =========================
    // X 軸碰撞檢查
    // =========================

    if (moveDistanceX !== 0) {

        const candidateX = playerX + moveDistanceX;

        const candidateFootX = toSourceX(candidateX, width);

        // 先檢查右下角開發中區域
        if (
            checkDevelopmentArea(candidateFootX, sourceFootY) &&
            !checkDevelopmentArea(sourceFootX, sourceFootY)
        ) {

            developmentBlocked = true;

        }

        // 再檢查一般垂直碰撞線
        else if (
            checkVerticalCollision(
                sourceFootX,
                candidateFootX,
                sourceFootY
            )
        ) {

            wallBlocked = true;

        }

        else {

            nextX = candidateX;

        }

    }


    // =========================
    // Y 軸碰撞檢查
    // =========================

    if (moveDistanceY !== 0) {

        const candidateY = playerY + moveDistanceY;

        const candidateFootY = toSourceY(
            candidateY + footOffset,
            height
        );

        // 先檢查右下角開發中區域
        if (
            checkDevelopmentArea(
                toSourceX(nextX, width),
                candidateFootY
            ) &&
            !checkDevelopmentArea(
                toSourceX(nextX, width),
                sourceFootY
            )
        ) {

            developmentBlocked = true;

        }

        // 再檢查一般水平碰撞線
        else if (
            checkHorizontalCollision(
                sourceFootY,
                candidateFootY,
                toSourceX(nextX, width)
            )
        ) {

            wallBlocked = true;

        }

        else {

            nextY = candidateY;

        }

    }


    // =========================
    // 碰撞狀態處理
    // =========================

    // 一般紅線碰撞音效
    if (wallBlocked && !wallCollisionActive) {

        playCollisionSound();

    }

    wallCollisionActive = wallBlocked;


    // 右下角開發中提示
    if (developmentBlocked && !developmentCollisionActive) {

        showDevelopmentMessage();

    }

    developmentCollisionActive = developmentBlocked;


    // =========================
    // 更新玩家位置
    // =========================

    playerX = nextX;
    playerY = nextY;


    // 地圖邊界
    const playerWidth = player.offsetWidth;

    playerX = Math.max(
        playerWidth / 2,
        Math.min(width - playerWidth / 2, playerX)
    );

    playerY = Math.max(
        playerHeight / 2,
        Math.min(height - playerHeight / 2, playerY)
    );


    player.style.left = playerX + "px";
    player.style.top = playerY + "px";


    // =========================
    // 判斷實際移動狀態
    // =========================

    playerMoving = (
        Math.abs(nextX - (playerX - (nextX - playerX))) > 0
    );

    // 使用實際位移判斷是否播放走路動畫
    playerMoving = hasInput && !wallBlocked && !developmentBlocked;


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

    const frame = Math.floor(
        animationTime / frameSpeed
    ) % 4;


    player.style.backgroundPosition =
        `${frame * 100 / 3}% ${row * 100 / 4}%`;


    // 下一幀
    worldAnimationId = requestAnimationFrame(updatePlayer);

}