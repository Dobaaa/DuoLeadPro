import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export class DualWaveAnimation {
  constructor(wrapper, options = {}) {
    this.wrapper = wrapper;

    if (!wrapper) return;

    const waveNumber = wrapper.dataset.waveNumber
      ? parseFloat(wrapper.dataset.waveNumber)
      : 2;

    const waveSpeed = wrapper.dataset.waveSpeed
      ? parseFloat(wrapper.dataset.waveSpeed)
      : 1;

    this.config = {
      waveNumber,
      waveSpeed,
      ...options,
    };

    this.currentImage = null;
  }

  init() {
    if (!this.wrapper) return;

    this.leftColumn = this.wrapper.querySelector(".wave-column-left");
    this.rightColumn = this.wrapper.querySelector(".wave-column-right");

    if (!this.leftColumn || !this.rightColumn) return;

    this.setupAnimation();
  }

  setupAnimation() {
    this.leftTexts = gsap.utils.toArray(
      this.leftColumn.querySelectorAll(".animated-text")
    );

    this.rightTexts = gsap.utils.toArray(
      this.rightColumn.querySelectorAll(".animated-text")
    );

    this.thumbnail = this.wrapper.querySelector(".image-thumbnail");

    if (!this.leftTexts.length || !this.rightTexts.length) return;

    this.leftQuickSetters = this.leftTexts.map((text) =>
      gsap.quickTo(text, "x", { duration: 0.6, ease: "power4.out" })
    );

    this.rightQuickSetters = this.rightTexts.map((text) =>
      gsap.quickTo(text, "x", { duration: 0.6, ease: "power4.out" })
    );

    this.calculateRanges();

    this.setInitialPositions(this.leftTexts, this.leftRange, 1);
    this.setInitialPositions(this.rightTexts, this.rightRange, -1);

    this.setupScrollTrigger();

    this.resizeHandler = () => this.calculateRanges();
    window.addEventListener("resize", this.resizeHandler);
  }

  calculateRanges() {
    const maxLeftWidth = Math.max(...this.leftTexts.map((t) => t.offsetWidth));

    const maxRightWidth = Math.max(
      ...this.rightTexts.map((t) => t.offsetWidth)
    );

    this.leftRange = {
      minX: 0,
      maxX: this.leftColumn.offsetWidth - maxLeftWidth,
    };

    this.rightRange = {
      minX: 0,
      maxX: this.rightColumn.offsetWidth - maxRightWidth,
    };
  }

  setInitialPositions(texts, range, multiplier) {
    const rangeSize = range.maxX - range.minX;

    texts.forEach((text, index) => {
      const phase = this.config.waveNumber * index - Math.PI / 2;
      const wave = Math.sin(phase);
      const progress = (wave + 1) / 2;

      const startX = (range.minX + progress * rangeSize) * multiplier;

      gsap.set(text, { x: startX });
    });
  }

  setupScrollTrigger() {
    this.scrollTrigger = ScrollTrigger.create({
      trigger: this.wrapper,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => this.handleScroll(self),
    });
  }

  handleScroll(self) {
    const progress = self.progress;

    const closestIndex = this.findClosestToViewportCenter();

    this.updateColumn(
      this.leftTexts,
      this.leftQuickSetters,
      this.leftRange,
      progress,
      closestIndex,
      1
    );

    this.updateColumn(
      this.rightTexts,
      this.rightQuickSetters,
      this.rightRange,
      progress,
      closestIndex,
      -1
    );

    const focusedText = this.leftTexts[closestIndex];
    this.updateThumbnail(this.thumbnail, focusedText);
  }

  updateColumn(texts, setters, range, progress, focusedIndex, multiplier) {
    const rangeSize = range.maxX - range.minX;

    texts.forEach((text, index) => {
      const finalX =
        this.calculateWavePosition(index, progress, range.minX, rangeSize) *
        multiplier;

      setters[index](finalX);

      if (index === focusedIndex) {
        text.classList.add("focused");
      } else {
        text.classList.remove("focused");
      }
    });
  }

  updateThumbnail(thumbnail, focusedText) {
    if (!thumbnail || !focusedText) return;

    const newImage = focusedText.dataset.image;

    if (newImage && this.currentImage !== newImage) {
      this.currentImage = newImage;

      gsap.to(thumbnail, {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
          thumbnail.src = newImage;

          gsap.to(thumbnail, {
            opacity: 1,
            duration: 0.3,
          });
        },
      });
    }

    const wrapperRect = this.wrapper.getBoundingClientRect();
    const viewportCenter = window.innerHeight / 2;

    const thumbnailHeight = thumbnail.offsetHeight;
    const wrapperHeight = this.wrapper.offsetHeight;

    const idealY = viewportCenter - wrapperRect.top - thumbnailHeight / 2;

    const minY = -thumbnailHeight / 2;
    const maxY = wrapperHeight - thumbnailHeight / 2;

    const y = Math.max(minY, Math.min(maxY, idealY));

    gsap.set(thumbnail, { y });
  }

  calculateWavePosition(index, progress, minX, range) {
    const phase =
      this.config.waveNumber * index +
      this.config.waveSpeed * progress * Math.PI * 2 -
      Math.PI / 2;

    const wave = Math.sin(phase);

    const cycle = (wave + 1) / 2;

    return minX + cycle * range;
  }

  findClosestToViewportCenter() {
    const center = window.innerHeight / 2;

    let closestIndex = 0;
    let minDistance = Infinity;

    this.leftTexts.forEach((text, index) => {
      const rect = text.getBoundingClientRect();

      const elementCenter = rect.top + rect.height / 2;

      const distance = Math.abs(elementCenter - center);

      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    return closestIndex;
  }

  destroy() {
    if (this.scrollTrigger) this.scrollTrigger.kill();

    if (this.resizeHandler) {
      window.removeEventListener("resize", this.resizeHandler);
    }
  }
}
