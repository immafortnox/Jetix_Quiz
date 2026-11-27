interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  opacity: number;
  shape: 'rect' | 'strip';
}

const JETIX_COLORS = ['#F50A0A', '#FFFFFF', '#F59E0B', '#22C55E', '#141414'];

class ConfettiEngine {
  private rafId: number | null = null;
  private particles: ConfettiParticle[] = [];
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private startTime = 0;

  public burst(): void {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.stop();

    const canvas = document.getElementById('confettiCanvas') as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this.canvas = canvas;
    this.ctx = ctx;

    const count = width < 500 ? 58 : 88;
    const originY = height * 0.28;
    this.particles = [];

    for (let i = 0; i < count; i++) {
      const fromLeft = i % 2 === 0;
      const originX = fromLeft ? width * 0.2 : width * 0.8;
      const spreadAngle = fromLeft
        ? -Math.PI / 2 + (Math.random() * 0.9 - 0.15)
        : -Math.PI / 2 - (Math.random() * 0.9 - 0.15);
      const speed = 5.5 + Math.random() * 7.5;

      this.particles.push({
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 20,
        vx: Math.cos(spreadAngle) * speed,
        vy: Math.sin(spreadAngle) * speed - 1.5,
        size: 6 + Math.random() * 5,
        color: JETIX_COLORS[i % JETIX_COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        opacity: 1,
        shape: Math.random() > 0.45 ? 'strip' : 'rect',
      });
    }

    this.startTime = performance.now();
    this.tick(this.startTime);
  }

  private tick = (now: number): void => {
    if (!this.canvas || !this.ctx) return;
    const elapsed = now - this.startTime;
    const duration = 2250;
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.ctx.clearRect(0, 0, width, height);

    let alive = 0;
    for (const p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22; // gentle gravity
      p.vx *= 0.988; // air drag
      p.rotation += p.vRot;

      if (elapsed > duration * 0.58) {
        const fadeProgress = (elapsed - duration * 0.58) / (duration * 0.42);
        p.opacity = Math.max(0, 1 - fadeProgress);
      }

      if (p.opacity > 0.01 && p.y < height + 30) {
        alive++;
        this.ctx.save();
        this.ctx.globalAlpha = p.opacity;
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.rotation);
        this.ctx.fillStyle = p.color;
        if (p.shape === 'strip') {
          this.ctx.fillRect(-p.size * 0.65, -p.size * 0.25, p.size * 1.3, p.size * 0.5);
        } else {
          this.ctx.fillRect(-p.size * 0.45, -p.size * 0.45, p.size * 0.9, p.size * 0.9);
        }
        this.ctx.restore();
      }
    }

    if (elapsed < duration && alive > 0) {
      this.rafId = window.requestAnimationFrame(this.tick);
    } else {
      this.stop();
    }
  };

  public stop(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.particles = [];
    if (this.canvas && this.ctx) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

export const confetti = new ConfettiEngine();
