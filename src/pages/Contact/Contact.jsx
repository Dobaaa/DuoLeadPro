import { useEffect, useRef } from "react";
import "./contact.css";
import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";

export default function Contact() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
      reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    const inputs = document.querySelectorAll("input, textarea");

    inputs.forEach((el) => {
      el.addEventListener("focus", () => {
        const icon = el.parentElement.querySelector("i");
        if (icon) icon.style.color = "#6366f1";
      });

      el.addEventListener("blur", () => {
        const icon = el.parentElement.querySelector("i");
        if (icon) icon.style.color = "#6b7280";
      });
    });

    // ===== Canvas Background Effect =====
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let can_w = window.innerWidth;
    let can_h = window.innerHeight;
    canvas.width = can_w;
    canvas.height = can_h;

    const BALL_NUM = 30;
    const R = 2;
    const alpha_f = 0.03;
    const dis_limit = 260;
    const link_line_width = 0.8;
    const ball_color = { r: 207, g: 255, b: 4 };
    let balls = [];
    let mouse_in = false;
    const mouse_ball = { x: 0, y: 0, vx: 0, vy: 0, r: 0, type: "mouse" };

    const randomNumFrom = (min, max) => Math.random() * (max - min) + min;
    const randomArrayItem = (arr) =>
      arr[Math.floor(Math.random() * arr.length)];
    const randomSidePos = (length) => Math.ceil(Math.random() * length);

    const getRandomSpeed = (pos) => {
      const min = -1,
        max = 1;
      switch (pos) {
        case "top":
          return [randomNumFrom(min, max), randomNumFrom(0.1, max)];
        case "right":
          return [randomNumFrom(min, -0.1), randomNumFrom(min, max)];
        case "bottom":
          return [randomNumFrom(min, max), randomNumFrom(min, -0.1)];
        case "left":
          return [randomNumFrom(0.1, max), randomNumFrom(min, max)];
        default:
          return [0, 0];
      }
    };

    const getRandomBall = () => {
      const pos = randomArrayItem(["top", "right", "bottom", "left"]);
      switch (pos) {
        case "top":
          return {
            x: randomSidePos(can_w),
            y: -R,
            vx: getRandomSpeed("top")[0],
            vy: getRandomSpeed("top")[1],
            r: R,
            alpha: 1,
            phase: randomNumFrom(0, 10),
          };
        case "right":
          return {
            x: can_w + R,
            y: randomSidePos(can_h),
            vx: getRandomSpeed("right")[0],
            vy: getRandomSpeed("right")[1],
            r: R,
            alpha: 1,
            phase: randomNumFrom(0, 10),
          };
        case "bottom":
          return {
            x: randomSidePos(can_w),
            y: can_h + R,
            vx: getRandomSpeed("bottom")[0],
            vy: getRandomSpeed("bottom")[1],
            r: R,
            alpha: 1,
            phase: randomNumFrom(0, 10),
          };
        case "left":
          return {
            x: -R,
            y: randomSidePos(can_h),
            vx: getRandomSpeed("left")[0],
            vy: getRandomSpeed("left")[1],
            r: R,
            alpha: 1,
            phase: randomNumFrom(0, 10),
          };
        default:
          return {};
      }
    };

    const renderBalls = () => {
      balls.forEach((b) => {
        if (!b.type) {
          ctx.fillStyle = `rgba(${ball_color.r},${ball_color.g},${ball_color.b},${b.alpha})`;
          ctx.beginPath();
          ctx.arc(b.x, b.y, R, 0, Math.PI * 2, true);
          ctx.closePath();
          ctx.fill();
        }
      });
    };

    const getDisOf = (b1, b2) => {
      const delta_x = Math.abs(b1.x - b2.x);
      const delta_y = Math.abs(b1.y - b2.y);
      return Math.sqrt(delta_x * delta_x + delta_y * delta_y);
    };

    const renderLines = () => {
      let fraction, alpha;
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          fraction = getDisOf(balls[i], balls[j]) / dis_limit;
          if (fraction < 1) {
            alpha = (1 - fraction).toString();
            ctx.strokeStyle = `rgba(150,150,150,${alpha})`;
            ctx.lineWidth = link_line_width;
            ctx.beginPath();
            ctx.moveTo(balls[i].x, balls[i].y);
            ctx.lineTo(balls[j].x, balls[j].y);
            ctx.stroke();
            ctx.closePath();
          }
        }
      }
    };

    const updateBalls = () => {
      const new_balls = [];
      balls.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy;

        if (b.x > -50 && b.x < can_w + 50 && b.y > -50 && b.y < can_h + 50) {
          new_balls.push(b);
        }

        b.phase += alpha_f;
        b.alpha = Math.abs(Math.cos(b.phase));
      });
      balls = new_balls.slice();
    };

    const addBallIfy = () => {
      if (balls.length < BALL_NUM) balls.push(getRandomBall());
    };

    const render = () => {
      ctx.clearRect(0, 0, can_w, can_h);
      renderBalls();
      renderLines();
      updateBalls();
      addBallIfy();
      requestAnimationFrame(render);
    };

    const initBalls = (num) => {
      for (let i = 0; i < num; i++) {
        balls.push({
          x: randomSidePos(can_w),
          y: randomSidePos(can_h),
          vx: getRandomSpeed("top")[0],
          vy: getRandomSpeed("top")[1],
          r: R,
          alpha: 1,
          phase: randomNumFrom(0, 10),
        });
      }
    };

    const initCanvas = () => {
      can_w = window.innerWidth;
      can_h = window.innerHeight;
      canvas.width = can_w;
      canvas.height = can_h;
    };

    initCanvas();
    initBalls(BALL_NUM);
    render();

    const handleResize = () => initCanvas();
    window.addEventListener("resize", handleResize);

    canvas.addEventListener("mouseenter", () => {
      mouse_in = true;
      balls.push(mouse_ball);
    });

    canvas.addEventListener("mouseleave", () => {
      mouse_in = false;
      balls = balls.filter((b) => !b.type);
    });

    canvas.addEventListener("mousemove", (e) => {
      mouse_ball.x = e.pageX;
      mouse_ball.y = e.pageY;
    });

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="relative z-0">
      <Navbar />
      {/* Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full z-20 "
      ></canvas>

      <section className="contact-section  flex justify-center p-4 md:p-8  ">
        <section className="w-full max-w-2xl glass rounded-2xl p-8 md:p-12  z-50 shadow-glow reveal">
          {/* ... your form and info cards stay exactly the same ... */}
          <div className="mb-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-2 text-[var(--btn)]">
              Contact Us
            </h2>
            <p className="text-gray-400">We'd love to hear from you!</p>
          </div>
          <form className="space-y-6">
            {" "}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {" "}
              <div>
                {" "}
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  {" "}
                  Your Name{" "}
                </label>{" "}
                <div className="relative">
                  {" "}
                  <input
                    type="text"
                    className="w-full bg-gray-900/50 border border-gray-800 rounded-xl py-3 px-4 focus:outline-none focus:border-primary-500 transition-all"
                    placeholder="John Doe"
                  />{" "}
                  <i className="fa-regular fa-user absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"></i>{" "}
                </div>{" "}
              </div>{" "}
              <div>
                {" "}
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  {" "}
                  Email Address{" "}
                </label>{" "}
                <div className="relative">
                  {" "}
                  <input
                    type="email"
                    className="w-full bg-gray-900/50 border border-gray-800 rounded-xl py-3 px-4 focus:outline-none focus:border-primary-500 transition-all"
                    placeholder="johndoe@example.com"
                  />{" "}
                  <i className="fa-regular fa-envelope absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"></i>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div>
              {" "}
              <label className="block text-sm font-medium mb-2 text-gray-300">
                {" "}
                Subject{" "}
              </label>{" "}
              <div className="relative">
                {" "}
                <input
                  type="text"
                  className="w-full bg-gray-900/50 border border-gray-800 rounded-xl py-3 px-4 focus:outline-none focus:border-primary-500 transition-all"
                  placeholder="How can we help?"
                />{" "}
                <i className="fa-regular fa-comment-dots absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"></i>{" "}
              </div>{" "}
            </div>{" "}
            <div>
              {" "}
              <label className="block text-sm font-medium mb-2 text-gray-300">
                {" "}
                Message{" "}
              </label>{" "}
              <textarea
                className="w-full bg-gray-900/50 border border-gray-800 rounded-xl py-3 px-4 focus:outline-none focus:border-primary-500 transition-all h-32 resize-none"
                placeholder="Write your message here..."
              ></textarea>{" "}
            </div>{" "}
            <button className="w-full btn-premium bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white py-3 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
              {" "}
              Send Message{" "}
              <i className="fa-regular fa-paper-plane ml-2"></i>{" "}
            </button>{" "}
          </form>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {" "}
            <div className="info-card p-6 rounded-xl transition-all">
              {" "}
              <i className="fa-solid fa-phone text-3xl mb-4 text-primary-500"></i>{" "}
              <h4 className="font-semibold mb-2">Call Us</h4>{" "}
              <p className="text-gray-400 text-sm">+1 (555) 123-4567</p>{" "}
            </div>{" "}
            <div className="info-card p-6 rounded-xl transition-all">
              {" "}
              <i className="fa-solid fa-envelope text-3xl mb-4 text-secondary-500"></i>{" "}
              <h4 className="font-semibold mb-2">Email Us</h4>{" "}
              <p className="text-gray-400 text-sm">support@company.com</p>{" "}
            </div>{" "}
            <div className="info-card p-6 rounded-xl transition-all">
              {" "}
              <i className="fa-solid fa-location-dot text-3xl mb-4 text-accent-500"></i>{" "}
              <h4 className="font-semibold mb-2">Visit Us</h4>{" "}
              <p className="text-gray-400 text-sm">New York, USA</p>{" "}
            </div>{" "}
          </div>
        </section>
      </section>

      <div
        className="map "
        style={{ position: "relative", zIndex: 1, marginTop: "-180px" }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2435.5512130491884!2d4.896168299999999!3d52.378557199999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c609c818b83e23%3A0x775da19c4da6aa8b!2sPrins%20Hendrikkade%2021%2C%201012%20TL%20Amsterdam%2C%20Netherlands!5e0!3m2!1sen!2seg!4v1773178262197!5m2!1sen!2seg"
          width="100%"
          height="550"
          style={{
            border: 0,
            position: "relative",
            zIndex: 0,
          }}
          loading="lazy"
        ></iframe>
      </div>

      <Footer />
    </div>
  );
}
