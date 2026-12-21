import React, { useEffect, useRef, useState } from 'react';
import { playPegTick } from '../lib/sound';
import { BrassPointerSvg } from './CartoonIcons';

interface PrizeWheelCanvasProps {
  /** Remaining unclaimed recipients displayed as wedges on the wheel */
  candidates: string[];
  /** Pre-computed valid recipient from derangement that the wheel must land on */
  targetReceiver: string;
  /** Incrementing spin trigger (0 = idle) */
  spinTrigger: number;
  muted: boolean;
  onSpinEnd: () => void;
  onCanvasTap?: () => void;
}

const WEDGE_STYLES = [
  { bg: '#D63447', text: '#FFFDF7' }, // Cranberry Red
  { bg: '#FFFDF7', text: '#1E2D24' }, // Peppermint White
  { bg: '#1F6F4A', text: '#FFFDF7' }, // Pine Green
  { bg: '#F7C948', text: '#1E2D24' }, // Butter Gold
];

function drawWheel(
  ctx: CanvasRenderingContext2D,
  size: number,
  slices: string[],
  rotation: number,
) {
  const cx = size / 2;
  const cy = size / 2;
  const outerRadius = size * 0.455;
  const wheelRadius = outerRadius - 10;

  ctx.clearRect(0, 0, size, size);

  // Hard offset comic drop shadow behind wheel
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx + 5, cy + 6, outerRadius, 0, Math.PI * 2);
  ctx.fillStyle = '#1E2D24';
  ctx.fill();
  ctx.restore();

  // Outer wooden/brass border ring
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, outerRadius, 0, Math.PI * 2);
  ctx.fillStyle = '#F7C948';
  ctx.fill();
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = '#1E2D24';
  ctx.stroke();
  ctx.restore();

  const count = Math.max(slices.length, 1);
  const arc = (Math.PI * 2) / count;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);

  // Draw wedges (avoid matching slice 0 color on the closing wedge when count % 4 === 1)
  for (let i = 0; i < count; i++) {
    const startAngle = i * arc;
    const endAngle = startAngle + arc;
    const styleIndex =
      i === count - 1 && count > 1 && i % WEDGE_STYLES.length === 0
        ? 2
        : i % WEDGE_STYLES.length;
    const style = WEDGE_STYLES[styleIndex];

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, wheelRadius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = style.bg;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#1E2D24';
    ctx.stroke();

    // Label
    ctx.save();
    ctx.rotate(startAngle + arc / 2);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = style.text;

    const fontSize = count > 10 ? 12 : count > 6 ? 14 : 16;
    ctx.font = `700 ${fontSize}px Fredoka, "Arial Rounded MT Bold", sans-serif`;

    const rawLabel = slices[i] ?? '';
    const maxChars = count > 8 ? 10 : 13;
    const label =
      rawLabel.length > maxChars ? `${rawLabel.slice(0, maxChars - 1)}…` : rawLabel;

    ctx.fillText(label, wheelRadius - 22, 0);
    ctx.restore();
  }

  // Rim stroke
  ctx.beginPath();
  ctx.arc(0, 0, wheelRadius, 0, Math.PI * 2);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#1E2D24';
  ctx.stroke();

  // Brass pegs placed strictly on each wedge boundary
  const pegCount = count;
  const pegArc = (Math.PI * 2) / pegCount;
  for (let i = 0; i < pegCount; i++) {
    const angle = i * pegArc;
    const px = Math.cos(angle) * (wheelRadius - 2);
    const py = Math.sin(angle) * (wheelRadius - 2);
    ctx.beginPath();
    ctx.arc(px, py, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = '#F7C948';
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#1E2D24';
    ctx.stroke();
  }

  ctx.restore();

  // Center Hub Medallion
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 28, 0, Math.PI * 2);
  ctx.fillStyle = '#D63447';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#1E2D24';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 18, 0, Math.PI * 2);
  ctx.fillStyle = '#F7C948';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#1E2D24';
  ctx.stroke();

  // Center star
  ctx.fillStyle = '#FFFDF7';
  ctx.strokeStyle = '#1E2D24';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? 10 : 4.5;
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export const PrizeWheelCanvas: React.FC<PrizeWheelCanvasProps> = ({
  candidates,
  targetReceiver,
  spinTrigger,
  muted,
  onSpinEnd,
  onCanvasTap,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotationRef = useRef(0);
  const lastTriggerRef = useRef(0);
  const [pointerAngle, setPointerAngle] = useState(0);

  // If only 1 candidate remains (the final player), render 4 celebratory alternating slices
  // of that final guaranteed recipient so the wheel still looks full and exciting!
  const displaySlices =
    candidates.length === 1
      ? [candidates[0], candidates[0], candidates[0], candidates[0]]
      : candidates;

  // Redraw wheel when slices change (idle)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drawWheel(ctx, size, displaySlices, rotationRef.current);
  }, [displaySlices]);

  // Run physics spin animation when spinTrigger increments
  useEffect(() => {
    if (spinTrigger <= 0 || spinTrigger === lastTriggerRef.current) return;
    lastTriggerRef.current = spinTrigger;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 320;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetIdx = Math.max(
      0,
      displaySlices.findIndex((name) => name === targetReceiver),
    );
    const count = Math.max(displaySlices.length, 1);
    const arc = (Math.PI * 2) / count;
    const sliceCenter = (targetIdx + 0.5) * arc;

    // Slight natural offset inside the target wedge so it feels hand-spun
    const jitter = (Math.random() - 0.5) * arc * 0.48;
    const twoPi = Math.PI * 2;
    const desiredMod = (((-Math.PI / 2 - sliceCenter + jitter) % twoPi) + twoPi) % twoPi;

    const startRotation = rotationRef.current;
    const currentMod = ((startRotation % twoPi) + twoPi) % twoPi;
    let deltaToTarget = desiredMod - currentMod;
    if (deltaToTarget < 0) deltaToTarget += twoPi;

    const extraSpins = (5 + Math.floor(Math.random() * 2)) * twoPi;
    const targetRotation = startRotation + extraSpins + deltaToTarget;

    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      rotationRef.current = targetRotation;
      drawWheel(ctx, size, displaySlices, targetRotation);
      onSpinEnd();
      return;
    }

    const duration = 4200;
    const startTime = performance.now();
    const pegCount = count;
    const pegArc = twoPi / pegCount;
    let lastPegIndex = Math.floor((startRotation + Math.PI / 2) / pegArc);
    let rafId = 0;
    let tickTimeout: number | undefined;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth quartic ease-out for classic game-show wheel deceleration
      const eased = 1 - Math.pow(1 - progress, 4);
      const currentRot = startRotation + (targetRotation - startRotation) * eased;
      rotationRef.current = currentRot;

      drawWheel(ctx, size, displaySlices, currentRot);

      // Detect peg crossing 12 o'clock (-PI/2) to kick brass flapper & play tick
      const currentPegIndex = Math.floor((currentRot + Math.PI / 2) / pegArc);
      if (currentPegIndex !== lastPegIndex) {
        lastPegIndex = currentPegIndex;
        playPegTick(muted);
        setPointerAngle(-26);
        window.clearTimeout(tickTimeout);
        tickTimeout = window.setTimeout(() => setPointerAngle(0), 65);
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        setPointerAngle(0);
        onSpinEnd();
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(tickTimeout);
    };
  }, [spinTrigger, targetReceiver, displaySlices, muted, onSpinEnd]);

  return (
    <div className="relative mx-auto flex w-full max-w-[320px] flex-col items-center pt-5">
      {/* Top Springy Brass Flapper Ticker */}
      <div className="pointer-events-none absolute top-0 z-20 flex justify-center">
        <BrassPointerSvg className="h-14 w-12" angle={pointerAngle} />
      </div>

      {/* Interactive Wheel Canvas */}
      <canvas
        ref={canvasRef}
        onClick={onCanvasTap}
        role="img"
        aria-label={`Holiday prize wheel with ${candidates.length} remaining recipients`}
        className="h-[320px] w-[320px] cursor-pointer touch-manipulation select-none"
      />
    </div>
  );
};
