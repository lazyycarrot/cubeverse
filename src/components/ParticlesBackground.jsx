import { useEffect, useRef } from 'react';

export default function ParticlesBackground() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let W = window.innerWidth;
    let H = window.innerHeight;

    canvas.width = W;
    canvas.height = H;

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4 - 0.2;
        this.r = Math.random() * 3 + 1;
        this.alpha = Math.random() * 0.5 + 0.1;
        this.color = ['255,255,255', '255,209,102', '255,154,60', '255,110,180'][Math.floor(Math.random() * 4)];
        this.life = 0;
        this.maxLife = Math.random() * 200 + 100;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life++;
        const t = this.life / this.maxLife;
        this.alpha = t < 0.1 ? t * 5 * 0.5 : t > 0.8 ? (1 - t) * 5 * 0.5 : 0.5;
        if (this.life >= this.maxLife || this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r * 2);
        grad.addColorStop(0, `rgba(${this.color}, 1)`);
        grad.addColorStop(1, `rgba(${this.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r * 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Orbs
    const orbs = [
      { x: W * 0.2, y: H * 0.3, r: 180, color: '255,110,180', speed: 0.0008 },
      { x: W * 0.8, y: H * 0.6, r: 220, color: '255,154,60', speed: 0.0012 },
      { x: W * 0.5, y: H * 0.8, r: 150, color: '255,209,102', speed: 0.001 },
    ];

    for (let i = 0; i < 80; i++) particles.push(new Particle());

    let t = 0;
    function draw() {
      ctx.clearRect(0, 0, W, H);
      t += 0.01;

      // Draw floating orbs
      orbs.forEach(orb => {
        const ox = orb.x + Math.sin(t * orb.speed * 100) * 40;
        const oy = orb.y + Math.cos(t * orb.speed * 80) * 30;
        const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.r);
        g.addColorStop(0, `rgba(${orb.color}, 0.15)`);
        g.addColorStop(0.5, `rgba(${orb.color}, 0.06)`);
        g.addColorStop(1, `rgba(${orb.color}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, orb.r, 0, Math.PI * 2);
        ctx.fill();
      });

      particles.forEach(p => { p.update(); p.draw(); });
      animRef.current = requestAnimationFrame(draw);
    }

    draw();

    const onResize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
      orbs[0].x = W * 0.2; orbs[0].y = H * 0.3;
      orbs[1].x = W * 0.8; orbs[1].y = H * 0.6;
      orbs[2].x = W * 0.5; orbs[2].y = H * 0.8;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
