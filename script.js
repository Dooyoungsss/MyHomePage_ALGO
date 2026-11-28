// 화면에 있는 버튼과 행운 메시지가 나타날 위치를 찾습니다.
const funButton = document.querySelector("#fun-button");
const message = document.querySelector("#message");

// 초등학생이 좋아할 재미있는 행운 메시지 다섯 가지를 준비합니다.
const luckyMessages = [
  "오늘은 책상을 정리하면 숨은 보물이 보일지도 몰라요!",
  "행운의 별이 당신에게 딱 붙어 있어요! 오늘도 빛나요!",
  "친구에게 웃으며 인사하면 하루가 두 배로 즐거워질 거예요!",
  "오늘의 창의력은 폭죽처럼 아주 크게 터질 거예요!",
  "작은 성공을 모으면 멋진 슈퍼히어로가 될 수 있어요!"
];

// 반짝이는 효과에 사용할 별, 하트, 폭죽 이모지를 준비합니다.
const sparkles = ["⭐", "💖", "🎉", "✨", "🌟", "🎊"];

// 이전에 보여 준 메시지와 같은 내용이 바로 다시 나오지 않도록 기억합니다.
let previousMessageIndex = -1;

// 준비한 다섯 가지 메시지 중에서 이번에 보여줄 무작위 번호를 뽑습니다.
function getRandomMessageIndex() {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * luckyMessages.length);
  } while (randomIndex === previousMessageIndex);

  previousMessageIndex = randomIndex;
  return randomIndex;
}

// 이모지들을 버튼 주변에서 사방으로 튀어오르게 만드는 효과입니다.
function createEmojiBurst() {
  const buttonRectangle = funButton.getBoundingClientRect();
  const centerX = buttonRectangle.left + buttonRectangle.width / 2;
  const centerY = buttonRectangle.top + buttonRectangle.height / 2;

  // 한 번에 열두 개의 반짝이는 이모지를 화면에 추가합니다.
  for (let index = 0; index < 12; index += 1) {
    const emoji = document.createElement("span");
    emoji.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
    emoji.setAttribute("aria-hidden", "true");

    // 이모지가 사방으로 움직이도록 무작위 방향과 거리를 정합니다.
    const angle = (Math.PI * 2 * index) / 12 + Math.random() * 0.25;
    const distance = 90 + Math.random() * 90;
    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;
    const rotation = Math.floor(Math.random() * 360);

    // 각 이모지의 위치와 애니메이션 스타일을 설정합니다.
    emoji.style.cssText = `
      position: fixed;
      left: ${centerX}px;
      top: ${centerY}px;
      z-index: 1000;
      font-size: ${24 + Math.random() * 14}px;
      pointer-events: none;
      transform: translate(-50%, -50%);
      animation: emoji-burst 900ms ease-out forwards;
      --move-x: ${moveX}px;
      --move-y: ${moveY}px;
      --rotation: ${rotation}deg;
    `;

    document.body.appendChild(emoji);

    // 애니메이션이 끝난 이모지는 화면을 깨끗하게 하기 위해 삭제합니다.
    emoji.addEventListener("animationend", () => emoji.remove());
  }
}

// JavaScript로 이모지 애니메이션 규칙을 한 번만 추가합니다.
const emojiAnimationStyle = document.createElement("style");
emojiAnimationStyle.textContent = `
  @keyframes emoji-burst {
    0% {
      opacity: 1;
      transform: translate(-50%, -50%) scale(0.4) rotate(0deg);
    }
    55% {
      opacity: 1;
    }
    100% {
      opacity: 0;
      transform: translate(
        calc(-50% + var(--move-x)),
        calc(-50% + var(--move-y))
      ) scale(1.25) rotate(var(--rotation));
    }
  }
`;
document.head.appendChild(emojiAnimationStyle);

// 버튼을 누를 때마다 무작위 행운 메시지와 반짝이는 이모지를 나타냅니다.
funButton.addEventListener("click", () => {
  message.textContent = luckyMessages[getRandomMessageIndex()];

  // 메시지에도 짧은 나타나는 효과를 주어 버튼 반응을 분명하게 합니다.
  message.animate(
    [
      { opacity: 0, transform: "translateY(10px) scale(0.95)" },
      { opacity: 1, transform: "translateY(0) scale(1)" }
    ],
    { duration: 350, easing: "ease-out" }
  );

  createEmojiBurst();
});
