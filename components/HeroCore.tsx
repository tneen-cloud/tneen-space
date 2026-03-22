"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface Particle {
  id: number;
  angle: number;
  radius: number;
  speed: number;
  size: number;
  opacity: number;
  color: string;
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    angle: Math.random() * 360,
    radius: 120 + Math.random() * 80,
    speed: 0.2 + Math.random() * 0.6,
    size: 1 + Math.random() * 2,
    opacity: 0.3 + Math.random() * 0.7,
    color: Math.random() > 0.7 ? "#FF0055" : "#00F0FF",
  }));
}

function OrbitRing({ radius, durationSec, reverse = false, opacity = 0.15 }: {
  radius: number;
  durationSec: number;
  reverse?: boolean;
  opacity?: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full border border-[#00F0FF] top-1/2 left-1/2"
      style={{
        width: radius * 2,
        height: radius * 2,
        marginLeft: -radius,
        marginTop: -radius,
        borderColor: `rgba(0,240,255,${opacity})`,
        borderStyle: "dashed",
      }}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration: durationSec, repeat: Infinity, ease: "linear" }}
    />
  );
}

function FloatingParticle({ particle }: { particle: Particle }) {
  return (
    <motion.div
      className="absolute rounded-full top-1/2 left-1/2"
      style={{
        width: particle.size,
        height: particle.size,
        backgroundColor: particle.color,
        boxShadow: `0 0 ${particle.size * 3}px ${particle.color}`,
        marginLeft: -particle.size / 2,
        marginTop: -particle.size / 2,
      }}
      animate={{
        x: [
          Math.cos((particle.angle * Math.PI) / 180) * particle.radius,
          Math.cos(((particle.angle + 180) * Math.PI) / 180) * particle.radius,
          Math.cos((particle.angle * Math.PI) / 180) * particle.radius,
        ],
        y: [
          Math.sin((particle.angle * Math.PI) / 180) * particle.radius,
          Math.sin(((particle.angle + 180) * Math.PI) / 180) * particle.radius,
          Math.sin((particle.angle * Math.PI) / 180) * particle.radius,
        ],
        opacity: [particle.opacity, particle.opacity * 0.3, particle.opacity],
      }}
      transition={{
        duration: 6 / particle.speed,
        repeat: Infinity,
        ease: "easeInOut",
        delay: (particle.id / 24) * 2,
      }}
    />
  );
}

export default function HeroCore() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [particles] = useState(() => generateParticles(24));
  const [isHovered, setIsHovered] = useState(false);
  const [tickCount, setTickCount] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const rotateX = useTransform(springY, [-150, 150], [15, -15]);
  const rotateY = useTransform(springX, [-150, 150], [-15, 15]);

  // Tick for the rotating data values
  useEffect(() => {
    const interval = setInterval(() => setTickCount((c) => c + 1), 2000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    mouseX.set(e.clientX - cx);
    mouseY.set(e.clientY - cy);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  const stats = [
    { label: "THREATS NEUTRALIZED", value: (8247 + tickCount * 3).toLocaleString() },
    { label: "ACTIVE AGENTS", value: (12 + (tickCount % 4)).toString() },
    { label: "CVEs INDEXED", value: (194_231 + tickCount * 7).toLocaleString() },
    { label: "UPTIME", value: "99.97%" },
  ];

  return (
    <div
      ref={containerRef}
      className="relative w-full flex flex-col items-center justify-center select-none"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "800px" }}
    >
      {/* Orb container with 3D tilt */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative"
      >
        {/* Orbit rings */}
        <div className="relative w-80 h-80 flex items-center justify-center">
          <OrbitRing radius={148} durationSec={24} opacity={0.08} />
          <OrbitRing radius={118} durationSec={16} reverse opacity={0.12} />
          <OrbitRing radius={90} durationSec={10} opacity={0.18} />

          {/* Floating particles */}
          {particles.map((p) => (
            <FloatingParticle key={p.id} particle={p} />
          ))}

          {/* Outer glow pulse ring */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 220,
              height: 220,
              background: "radial-gradient(circle, rgba(0,240,255,0.06) 0%, transparent 70%)",
              boxShadow: "0 0 60px rgba(0,240,255,0.12), 0 0 120px rgba(0,240,255,0.04)",
            }}
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Mid glow layer */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 160,
              height: 160,
              background: "radial-gradient(circle, rgba(0,240,255,0.15) 0%, rgba(0,240,255,0.04) 60%, transparent 100%)",
              boxShadow: "0 0 40px rgba(0,240,255,0.25)",
            }}
            animate={{
              scale: [1, 1.04, 1],
              opacity: [0.8, 1, 0.8],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />

          {/* Core orb */}
          <motion.div
            className="absolute rounded-full cursor-crosshair z-10"
            style={{
              width: 96,
              height: 96,
              background: `
                radial-gradient(circle at 35% 35%,
                  rgba(180, 255, 255, 0.9) 0%,
                  rgba(0, 240, 255, 0.8) 25%,
                  rgba(0, 180, 200, 0.6) 50%,
                  rgba(0, 60, 80, 0.8) 100%
                )
              `,
              boxShadow: isHovered
                ? "0 0 30px #00F0FF, 0 0 60px rgba(0,240,255,0.6), 0 0 120px rgba(0,240,255,0.3)"
                : "0 0 20px #00F0FF, 0 0 40px rgba(0,240,255,0.4), 0 0 80px rgba(0,240,255,0.15)",
            }}
            animate={{
              scale: isHovered ? 1.12 : [1, 1.02, 1],
              boxShadow: isHovered
                ? ["0 0 30px #00F0FF, 0 0 60px rgba(0,240,255,0.6)", "0 0 50px #00F0FF, 0 0 100px rgba(0,240,255,0.8)", "0 0 30px #00F0FF, 0 0 60px rgba(0,240,255,0.6)"]
                : undefined,
            }}
            transition={{
              scale: isHovered ? { duration: 0.3 } : { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
              boxShadow: { duration: 1.5, repeat: Infinity },
            }}
          >
            {/* Inner specular highlight */}
            <div
              className="absolute rounded-full"
              style={{
                width: 28,
                height: 20,
                top: 14,
                left: 16,
                background: "radial-gradient(ellipse, rgba(255,255,255,0.7) 0%, transparent 100%)",
                filter: "blur(3px)",
              }}
            />
          </motion.div>

          {/* Crimson accent pulse */}
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 96,
              height: 96,
              border: "1px solid rgba(255,0,85,0.3)",
              boxShadow: "0 0 20px rgba(255,0,85,0.1)",
            }}
            animate={{
              scale: [1, 2.2],
              opacity: [0.5, 0],
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 1.2 }}
          />
        </div>
      </motion.div>

      {/* Stats ring */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 w-full max-w-2xl"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 + i * 0.1 }}
            className="glass-card text-center py-3 px-2"
          >
            <div className="text-[#00F0FF] font-mono text-sm font-bold tabular-nums">
              {stat.value}
            </div>
            <div className="text-[#2a5a6a] text-[9px] tracking-[0.2em] mt-0.5 font-mono uppercase">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
