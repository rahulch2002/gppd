let balloonsStoppedForever = false;

document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     🎬 INTRO ANIMATION
  ========================= */
  const lines = document.querySelectorAll(".line");
  const startBtn = document.getElementById("startBtn");

  lines.forEach((line, i) => {
    setTimeout(() => {
      line.classList.add("show");
      if (i === lines.length - 1) {
        setTimeout(() => startBtn.classList.add("show"), 800);
      }
    }, i * 1200);
  });

  /* =========================
     🎵 MUSIC + SCROLL ON BUTTON
  ========================= */
  const bgMusic = document.getElementById("bgMusic");

  startBtn.addEventListener("click", () => {
    if (bgMusic) {
      bgMusic.volume = 0.2;
      bgMusic.play().catch(() => {});
    }

    document.getElementById("storyIntro").scrollIntoView({
  behavior: "smooth",
  block: "center"
});
    startBtn.disabled = true;
    startBtn.innerText = "💖";
  });

  /* =========================
   🌸 STORY INTRO FADE-IN
========================= */
const storyIntro = document.querySelector(".story-intro");

if (storyIntro) {
  const introObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          storyIntro.classList.add("show");
        }
      });
    },
    { threshold: 0.6 }
  );

  introObserver.observe(storyIntro);
}


  /* =========================
     📸 STORY SCROLL ANIMATIONS
  ========================= */
  const blocks = document.querySelectorAll(".story-block");

  const storyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  }, { threshold: 0.4 });

  blocks.forEach(block => storyObserver.observe(block));

  /* =========================
     📖 MEMORY STACK – CLICK BASED
  ========================= */
  const stackImages = Array.from(document.querySelectorAll(".stack-img"));
  let current = 0;
  let isAnimating = false;

  function updateQueue() {
    stackImages.forEach((img, i) => {
      img.classList.remove("center", "left", "right", "hidden");
      img.style.pointerEvents = "none";

      if (i === current) {
        img.classList.add("center");
      } else if (i === (current - 1 + stackImages.length) % stackImages.length) {
        img.classList.add("left");
        img.style.pointerEvents = "auto";
      } else if (i === (current + 1) % stackImages.length) {
        img.classList.add("right");
        img.style.pointerEvents = "auto";
      } else {
        img.classList.add("hidden");
      }
    });
  }

  updateQueue();

  stackImages.forEach((img, index) => {
    img.addEventListener("click", () => {
      if (isAnimating) return;

      if (img.classList.contains("right")) {
        isAnimating = true;
        current = (current + 1) % stackImages.length;
      } else if (img.classList.contains("left")) {
        isAnimating = true;
        current = (current - 1 + stackImages.length) % stackImages.length;
      } else {
        return;
      }

      updateQueue();
      setTimeout(() => isAnimating = false, 700);
    });
  });

  /* =========================
     🎉 CELEBRATION (HEARTS)
  ========================= */
  function celebrate() {
    const interval = setInterval(() => {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.innerText = "❤️";
      heart.style.left = Math.random() * 100 + "vw";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 3000);
    }, 300);

    setTimeout(() => clearInterval(interval), 5000);
  }

  /* =========================
     ❓ FINAL QUESTION → BALLOONS
  ========================= */
  const questionSection = document.getElementById("final-question");
  let balloonsShown = false;
  let balloonInterval = null;

  const questionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !balloonsShown) {
        balloonsShown = true;

        questionSection.classList.add("show-pre");
        setTimeout(() => questionSection.classList.add("show-main"), 1200);
        setTimeout(() => questionSection.classList.add("show-gif"), 2200);
        setTimeout(showBalloons, 3000);
      }
    });
  }, { threshold: 0.85 });

  if (questionSection) questionObserver.observe(questionSection);

  /* =========================
     🎈 BALLOON LOGIC
  ========================= */
  function showBalloons() {
    if (balloonsStoppedForever) return;

    balloonInterval = setInterval(() => {
      createBalloon(Math.random() < 0.5 ? "yes" : "no");
    }, 900);
  }

  function createBalloon(type) {
    if (balloonsStoppedForever) return;

    const balloon = document.createElement("div");
    balloon.classList.add("balloon", type);
    balloon.innerText = type === "yes" ? "Yes 🎈" : "No 🎈";

    balloon.style.left = Math.random() * 90 + "vw";
    balloon.style.bottom = -150 - Math.random() * 200 + "px";
    balloon.style.animationDuration = 6 + Math.random() * 6 + "s";

    balloon.onclick = () => handleBalloonClick(balloon, type);

    if (type === "no") {
      balloon.addEventListener("mouseenter", () => kickBalloon(balloon));
      balloon.addEventListener("pointerdown", e => {
        e.preventDefault();
        kickBalloon(balloon);
      });
    }

    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), 14000);
  }

  function kickBalloon(balloon) {
    if (balloon.classList.contains("kicked")) return;

    const kickX = (Math.random() * 120 + 80) * (Math.random() < 0.5 ? -1 : 1);
    const kickY = Math.random() * 40 + 20;

    balloon.style.setProperty("--kick-x", `${kickX}px`);
    balloon.style.setProperty("--kick-y", `${kickY}px`);
    balloon.classList.add("kicked");

    setTimeout(() => {
      balloon.classList.remove("kicked");
      balloon.style.setProperty("--kick-x", "0px");
      balloon.style.setProperty("--kick-y", "0px");
    }, 300);
  }

  function handleBalloonClick(balloon, type) {
    if (type === "yes") {
      balloonsStoppedForever = true;

      if (balloonInterval) clearInterval(balloonInterval);
      document.querySelectorAll(".balloon").forEach(b => b.remove());

      const proposalGif = document.querySelector(".proposal-gif");
      if (proposalGif) {
        proposalGif.style.opacity = "0";
        setTimeout(() => {
          proposalGif.src = "gifs/kiss.gif";
          proposalGif.style.opacity = "1";
        }, 300);
      }

      // 💝 Show thank-you message
        const thankYouText = document.querySelector(".thank-you-text");
        if (thankYouText) {
        setTimeout(() => {
            thankYouText.classList.remove("hidden");
            thankYouText.classList.add("show");
        }, 800); // slight delay after kiss gif
        }


      celebrate();
    } else {
      balloon.innerText = "Yes 🎈";
      balloon.classList.remove("no");
      balloon.classList.add("yes");
      balloon.onclick = () => handleBalloonClick(balloon, "yes");
    }
  }
});
