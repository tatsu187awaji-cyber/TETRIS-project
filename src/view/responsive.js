// src/view/responsive.js
// 画面幅に収まるよう.main-containerを縮小表示する(canvasの内部解像度は変更しない)
export function setupResponsiveScale() {
  const wrapper = document.querySelector(".scale-wrapper");
  const container = document.querySelector(".main-container");
  if (!wrapper || !container) return;

  const updateScale = () => {
    container.style.transform = "";
    const naturalWidth = container.offsetWidth;
    const naturalHeight = container.offsetHeight;
    const scale = Math.min(
      1,
      window.innerWidth / naturalWidth,
      window.innerHeight / naturalHeight,
    );

    container.style.transform = `scale(${scale})`;
    wrapper.style.height = `${naturalHeight * scale}px`;
  };

  updateScale();
  window.addEventListener("resize", updateScale);
  window.addEventListener("orientationchange", updateScale);

  setupLabelLevelReparenting();
}

// モバイル幅ではLEVEL表示を.game-buttonsの上に移動する(DOM上は別の親なのでCSSだけでは配置できない)
function setupLabelLevelReparenting() {
  const labelLevel = document.querySelector(".label-level");
  const rightBlock = document.querySelector(".right-block");
  const mainDisplay = document.querySelector(".main-display");
  const gameButtons = document.querySelector(".game-buttons");
  if (!labelLevel || !rightBlock || !mainDisplay || !gameButtons) return;

  const mql = window.matchMedia("(max-width: 600px)");

  const applyLayout = (isMobile) => {
    if (isMobile) {
      mainDisplay.insertBefore(labelLevel, gameButtons);
    } else {
      rightBlock.insertBefore(labelLevel, rightBlock.firstChild);
    }
  };

  applyLayout(mql.matches);
  mql.addEventListener("change", (e) => applyLayout(e.matches));
}
