// Shared interactions for the birthday surprise website.
document.addEventListener("DOMContentLoaded", () => {
  runTypingEffect();
  setupMemoryCards();
  setupQuizToasts();
  setupModal();
  setupFloatingHearts();
  setupPageTransitions();
  setupMusicButton();
  setupCakeInteraction();
  setupLetterReveal();
  setupGiftScratchCards();
});

function runTypingEffect() {
  const typingElement = document.querySelector("[data-typing]");

  if (!typingElement) {
    return;
  }

  const fullText = typingElement.dataset.typing || "";
  let index = 0;

  function typeNextLetter() {
    typingElement.textContent = fullText.slice(0, index);
    index += 1;

    if (index <= fullText.length) {
      setTimeout(typeNextLetter, 80);
    }
  }

  typeNextLetter();
}

function setupMemoryCards() {
  const memoryCards = document.querySelectorAll(".memory-card");

  memoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("is-flipped");
    });
  });
}

function setupQuizToasts() {
  const answerButtons = document.querySelectorAll(".answer-button");
  const toast = document.getElementById("quiz-toast");
  let toastTimer;

  if (!answerButtons.length || !toast) {
    return;
  }

  answerButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const message = button.dataset.message || "That was fun ❤️";

      toast.textContent = message;
      toast.classList.add("is-visible");

      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toast.classList.remove("is-visible");
      }, 1800);
    });
  });
}

function setupModal() {
  const openButton = document.getElementById("open-surprise");
  const modal = document.getElementById("surprise-modal");
  const closeButtons = document.querySelectorAll("[data-close-modal]");

  if (!openButton || !modal) {
    return;
  }

  openButton.addEventListener("click", () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    }
  });
}

function setupFloatingHearts() {
  const heartContainers = document.querySelectorAll(".floating-hearts");

  if (!heartContainers.length) {
    return;
  }

  function createHeart(container) {
    const heart = document.createElement("span");
    const size = Math.random() * 18 + 14;
    const duration = Math.random() * 4 + 6;

    heart.className = "heart";
    heart.textContent = Math.random() > 0.5 ? "❤" : "♡";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.opacity = `${Math.random() * 0.4 + 0.35}`;

    container.appendChild(heart);

    window.setTimeout(() => {
      heart.remove();
    }, duration * 1000);
  }

  heartContainers.forEach((container) => {
    for (let i = 0; i < 14; i += 1) {
      window.setTimeout(() => createHeart(container), i * 280);
    }

    window.setInterval(() => createHeart(container), 850);
  });
}

function setupPageTransitions() {
  const pageLinks = document.querySelectorAll("a[href$='.html']");

  pageLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = link.getAttribute("href");

      if (!target) {
        return;
      }

      event.preventDefault();
      document.body.classList.add("page-transition-out");

      window.setTimeout(() => {
        window.location.href = target;
      }, 260);
    });
  });
}

function setupMusicButton() {
  const musicButton = document.getElementById("play-music");
  const audio = document.getElementById("birthday-audio");
  const toast = document.getElementById("love-toast");
  let toastTimer;

  if (!musicButton || !audio) {
    return;
  }

  async function playSong() {
    await audio.play();
    musicButton.textContent = "Pause Music";
  }

  function showLoveMessage(message) {
    if (!toast) {
      return;
    }

    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  musicButton.addEventListener("click", async () => {
    try {
      if (audio.paused) {
        await playSong();
        showLoveMessage("For you, with all my love. Happy Birthday, my lovely one ❤️");
      } else {
        audio.pause();
        musicButton.textContent = "Play Music";
      }
    } catch (error) {
      window.alert('Add a file named "Thozhi.mp3" to enable music on this page.');
    }
  });
}

function setupCakeInteraction() {
  const cakeButton = document.getElementById("cake-button");
  const cakeToast = document.getElementById("cake-toast");
  let toastTimer;

  if (!cakeButton || !cakeToast) {
    return;
  }

  cakeButton.addEventListener("click", () => {
    cakeButton.classList.toggle("is-blown");

    cakeToast.textContent = cakeButton.classList.contains("is-blown")
      ? "Wish made, candles blown, and a sky full of love just for you ❤️"
      : "The candles are glowing again. One more wish?";

    cakeToast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      cakeToast.classList.remove("is-visible");
    }, 2400);
  });
}

function setupLetterReveal() {
  const letterButton = document.getElementById("letter-button");
  const loveToast = document.getElementById("love-toast");
  const butterflyBurst = document.getElementById("butterfly-burst");
  let toastTimer;

  if (!letterButton) {
    return;
  }

  letterButton.addEventListener("click", () => {
    letterButton.classList.toggle("is-open");
    const isOpen = letterButton.classList.contains("is-open");

    if (!loveToast) {
      if (isOpen) {
        releaseButterflies(butterflyBurst);
      }
      return;
    }

    loveToast.textContent = isOpen
      ? "A little letter from my heart to yours ❤️"
      : "Tap again whenever you want to reopen the note.";

    loveToast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      loveToast.classList.remove("is-visible");
    }, 2200);

    if (isOpen) {
      releaseButterflies(butterflyBurst);
    }
  });
}

function releaseButterflies(container) {
  if (!container) {
    return;
  }

  for (let index = 0; index < 8; index += 1) {
    const butterfly = document.createElement("span");
    const body = document.createElement("span");
    const flyX = Math.random() * 260 - 130;
    const flyY = -(Math.random() * 180 + 120);
    const flyRotate = Math.random() * 90 - 45;
    const duration = Math.random() * 1.6 + 2.8;

    butterfly.className = "butterfly";
    body.className = "butterfly-body";
    butterfly.style.setProperty("--fly-x", `${flyX}px`);
    butterfly.style.setProperty("--fly-y", `${flyY}px`);
    butterfly.style.setProperty("--fly-rotate", `${flyRotate}deg`);
    butterfly.style.setProperty("--fly-duration", `${duration}s`);
    butterfly.style.animationDelay = `${index * 0.08}s`;
    butterfly.appendChild(body);
    container.appendChild(butterfly);

    window.setTimeout(() => {
      butterfly.remove();
    }, (duration + 0.4) * 1000);
  }
}

function setupGiftScratchCards() {
  const scratchCards = document.querySelectorAll(".gift-scratch-card");
  const giftToast = document.getElementById("gift-toast");

  if (!scratchCards.length) {
    return;
  }

  scratchCards.forEach((card) => {
    const canvas = card.querySelector(".scratch-canvas");
    const context = canvas ? canvas.getContext("2d") : null;
    let isScratching = false;
    let hasShownToast = false;
    let scratchChecks = 0;

    if (!canvas || !context) {
      return;
    }

    setupScratchCanvas(canvas, context);

    function scratchAt(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const x = (clientX - rect.left) * scaleX;
      const y = (clientY - rect.top) * scaleY;

      context.globalCompositeOperation = "destination-out";
      context.beginPath();
      context.arc(x, y, 22, 0, Math.PI * 2);
      context.fill();

      scratchChecks += 1;

      if (scratchChecks % 12 === 0 && !card.classList.contains("is-cleared")) {
        checkScratchProgress(card, canvas, context, giftToast);
      }
    }

    canvas.addEventListener("pointerdown", (event) => {
      isScratching = true;
      canvas.setPointerCapture(event.pointerId);
      scratchAt(event.clientX, event.clientY);

      if (!hasShownToast && giftToast) {
        showToast(giftToast, `Scratch to reveal ${card.dataset.giftTitle || "your surprise"} ✨`);
        hasShownToast = true;
      }
    });

    canvas.addEventListener("pointermove", (event) => {
      if (!isScratching) {
        return;
      }

      scratchAt(event.clientX, event.clientY);
    });

    ["pointerup", "pointercancel", "pointerleave"].forEach((eventName) => {
      canvas.addEventListener(eventName, () => {
        isScratching = false;
      });
    });
  });
}

function setupScratchCanvas(canvas, context) {
  const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "#f9d9e5");
  gradient.addColorStop(0.5, "#f1a7c4");
  gradient.addColorStop(1, "#e683ad");
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = "rgba(255, 255, 255, 0.28)";

  for (let index = -canvas.height; index < canvas.width; index += 24) {
    context.fillRect(index, 0, 12, canvas.height * 2);
  }

  context.fillStyle = "#fff7fb";
  context.font = "700 24px Nunito";
  context.textAlign = "center";
  context.fillText("Scratch Here", canvas.width / 2, canvas.height / 2 - 8);
  context.font = "600 14px Nunito";
  context.fillText("Your gift is waiting underneath", canvas.width / 2, canvas.height / 2 + 22);
}

function checkScratchProgress(card, canvas, context, giftToast) {
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  let clearedPixels = 0;

  for (let index = 3; index < pixels.length; index += 4) {
    if (pixels[index] === 0) {
      clearedPixels += 1;
    }
  }

  const clearedRatio = clearedPixels / (pixels.length / 4);

  if (clearedRatio < 0.42) {
    return;
  }

  card.classList.add("is-cleared");
  canvas.style.pointerEvents = "none";
  canvas.style.transition = "opacity 0.35s ease";
  canvas.style.opacity = "0";

  if (giftToast) {
    const giftTitle = card.dataset.giftTitle || "your gift";
    const giftMessage = card.dataset.giftMessage || "A sweet surprise is waiting for you ❤️";
    showToast(giftToast, `${giftTitle} revealed. ${giftMessage}`);
  }
}

function showToast(toast, message) {
  window.clearTimeout(showToast.toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  showToast.toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2600);
}
