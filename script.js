function startIntro() {
        const welcome = document.getElementById("welcome-screen");
        const videoScreen = document.getElementById("video-screen");
        const video = document.getElementById("intro-video");
        const sound = document.getElementById("click-sound");
        sound.volume = 0.8;

        welcome.hidden = true;
        videoScreen.hidden = false;

        video.currentTime = 0;

        sound.currentTime = 0;
        sound.play();

        setTimeout(() => {
        video.play().catch(error => {
                        console.log("影片播放失敗：", error);
                        alert("影片無法自動播放，請按影片上的播放鍵。");
                });
        },1000);

    }

const video = document.getElementById("intro-video");

video.addEventListener("ended", function() {
        document.getElementById("video-screen").hidden = true;
        document.getElementById("world-screen").hidden = false;

        initWorld();
});