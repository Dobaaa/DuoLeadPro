import { useEffect, useRef } from "react";

export default function ScrollItem({ img, title, desc, ratio }) {
  const itemRef = useRef(null);
  const imgRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const lerp = (a, b, n) => (1 - n) * a + n * b;

    const map = (x, a, b, c, d) => ((x - a) * (d - c)) / (b - a) + c;

    const item = itemRef.current;
    const image = imgRef.current;
    const wrapper = wrapRef.current;

    let previous = 0;
    let current = 0;

    const overflow = 40;

    item.style.perspective = "1000px";
    wrapper.style.transformOrigin = "50% 100%";

    const render = () => {
      const rect = item.getBoundingClientRect();

      const scrollY = window.scrollY;
      const winH = window.innerHeight;

      const translateY = map(rect.top, winH, -rect.height, -overflow, overflow);

      current = translateY;
      previous = lerp(previous, current, 0.1);

      image.style.transform = `translate3d(0, ${previous}px, 0)`;

      const rotate = map(rect.top, winH * 1.5, -rect.height, 70, -70);

      wrapper.style.transform = `rotate3d(1,0.2,0.2,${rotate}deg)`;

      requestAnimationFrame(render);
    };

    requestAnimationFrame(render);
  }, []);

  return (
    <div
      ref={itemRef}
      className="rs-content-item"
      style={{ "--aspect-ratio": ratio }}
    >
      <div ref={wrapRef} className="rs-img-wrap">
        <div
          ref={imgRef}
          className="rs-img"
          style={{ backgroundImage: `url(${img})` }}
        />
      </div>

      <h2 className="rs-item-title">{title}</h2>

      <p className="rs-item-desc">{desc}</p>
    </div>
  );
}
