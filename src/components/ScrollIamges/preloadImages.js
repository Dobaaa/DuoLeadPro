const imageCache = new Map();

export const preloadImages = (container) => {
  return new Promise((resolve) => {
    if (!container) {
      resolve();
      return;
    }

    const imagesToLoad = new Set();

    container.querySelectorAll("[data-image]").forEach((el) => {
      const src = el.dataset.image;
      if (src) imagesToLoad.add(src);
    });

    container.querySelectorAll("img").forEach((img) => {
      const src = img.getAttribute("src");
      if (src) imagesToLoad.add(src);
    });

    if (imagesToLoad.size === 0) {
      resolve();
      return;
    }

    let loaded = 0;
    const total = imagesToLoad.size;

    imagesToLoad.forEach((src) => {
      if (imageCache.has(src)) {
        loaded++;
        if (loaded === total) resolve();
        return;
      }

      const img = new Image();

      img.onload = () => {
        imageCache.set(src, img);
        loaded++;
        if (loaded === total) resolve();
      };

      img.onerror = () => {
        loaded++;
        if (loaded === total) resolve();
      };

      img.src = src;
    });
  });
};
