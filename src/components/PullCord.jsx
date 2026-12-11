import { useState, useRef, useEffect, useCallback } from 'react';

const W = 64;
const ANCHOR_X = 32;
const REST_Y = 176;
const SVG_H = 340;
const SEGMENTS = 16;
const REST_SEG = REST_Y / SEGMENTS;
const KNOB_R = 6.5;
const HIT = 46;

const GRAVITY = 1250;
const DAMPING = 0.94;
const ITERATIONS = 20;
const STRETCH_MAX = 26;
const STRETCH_TOGGLE = 20;
const MAX_VELOCITY = 22;
const SLEEP_VELOCITY = 0.15;

function buildPath(p) {
  let d = `M ${p[0].x.toFixed(1)} ${p[0].y.toFixed(1)}`;
  for (let i = 1; i < p.length - 1; i++) {
    const xc = (p[i].x + p[i + 1].x) / 2;
    const yc = (p[i].y + p[i + 1].y) / 2;
    d += ` Q ${p[i].x.toFixed(1)} ${p[i].y.toFixed(1)} ${xc.toFixed(1)} ${yc.toFixed(1)}`;
  }
  d += ` L ${p[p.length - 1].x.toFixed(1)} ${p[p.length - 1].y.toFixed(1)}`;
  return d;
}

function makeNodes() {
  const arr = [];
  for (let i = 0; i <= SEGMENTS; i++) {
    const y = REST_SEG * i;
    arr.push({ x: ANCHOR_X, y, ox: ANCHOR_X, oy: y, fixed: i === 0 });
  }
  return arr;
}

const INITIAL_PATH = buildPath(makeNodes());

export default function PullCord({
  onPull,
  pulled = false,
  ariaLabel = 'Toggle theme',
  noEntrance = false,
}) {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const knobRef = useRef(null);
  const cordRef = useRef(null);
  const groupRef = useRef(null);
  const wrapperRef = useRef(null);

  const dragging = useRef(false);
  const clicked = useRef(false);
  const target = useRef({ x: ANCHOR_X, y: REST_Y });
  const wake = useRef(() => {});
  const onPullRef = useRef(onPull);
  onPullRef.current = onPull;

  const nodesRef = useRef(null);
  if (nodesRef.current === null) {
    nodesRef.current = makeNodes();
  }
  const startPointer = useRef({ x: 0, y: 0 });

  const [drop, setDrop] = useState(!noEntrance);
  const dropDone = useRef(noEntrance);

  useEffect(() => {
    const pts = nodesRef.current;
    const last = pts.length - 1;
    let raf = 0;
    let prevT = 0;
    let prevDt = 0;

    const render = () => {
      if (cordRef.current) {
        cordRef.current.setAttribute('d', buildPath(pts));
      }
      if (groupRef.current) {
        groupRef.current.setAttribute(
          'transform',
          `translate(${(pts[last].x - ANCHOR_X).toFixed(2)} ${(pts[last].y - REST_Y).toFixed(2)})`
        );
      }
    };

    const step = (now) => {
      const dt = prevT
        ? Math.min(0.04, Math.max(0.004, (now - prevT) / 1000))
        : 1 / 60;
      prevT = now;
      const tc = prevDt > 0 ? dt / prevDt : 1;
      const velCoef = tc * Math.pow(DAMPING, dt * 60);
      const accCoef = dt * dt;

      pts[last].fixed = dragging.current;
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i];
        if (p.fixed) continue;
        const vx = p.x - p.ox;
        const vy = p.y - p.oy;
        p.ox = p.x;
        p.oy = p.y;
        p.x += vx * velCoef;
        p.y += vy * velCoef + GRAVITY * accCoef;
      }

      pts[0].x = ANCHOR_X;
      pts[0].y = 0;

      if (dragging.current) {
        pts[last].ox = pts[last].x;
        pts[last].oy = pts[last].y;
        pts[last].x = target.current.x;
        pts[last].y = target.current.y;
      }

      for (let k = 0; k < ITERATIONS; k++) {
        for (let i = 0; i < last; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          const diff = ((REST_SEG - dist) / dist) * 0.5;
          const ox = dx * diff;
          const oy = dy * diff;
          if (!a.fixed) {
            a.x -= ox;
            a.y -= oy;
          }
          if (!b.fixed) {
            b.x += ox;
            b.y += oy;
          }
        }
      }

      prevDt = dt;
      render();

      let speed = 0;
      for (let i = 1; i < pts.length; i++) {
        speed +=
          Math.abs(pts[i].x - pts[i].ox) + Math.abs(pts[i].y - pts[i].oy);
      }
      if (!dragging.current && speed < SLEEP_VELOCITY * dt * 60) {
        render();
        return;
      }
      raf = requestAnimationFrame(step);
    };

    const start = () => {
      if (raf) cancelAnimationFrame(raf);
      prevT = 0;
      prevDt = 0;
      raf = requestAnimationFrame(step);
    };

    wake.current = start;
    render();
    return () => {
      cancelAnimationFrame(raf);
    };
  }, []);

  const doToggle = () => onPullRef.current?.();

  const scriptedPull = () => {
    doToggle();
    if (reduce || !nodesRef.current) return;
    const pts = nodesRef.current;
    pts[pts.length - 1].oy -= 22;
    wake.current();
  };

  const onPointerDown = (e) => {
    if (!wrapperRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    clicked.current = false;
    const rect = wrapperRef.current.getBoundingClientRect();
    startPointer.current = {
      x: e.clientX - rect.left - ANCHOR_X,
      y: e.clientY - rect.top - REST_Y,
    };
    wake.current();
  };

  const onPointerMove = (e) => {
    if (!dragging.current || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const rx = e.clientX - rect.left - ANCHOR_X - startPointer.current.x;
    const ry = e.clientY - rect.top - REST_Y - startPointer.current.y;
    const dist = Math.hypot(rx, ry) || 0.0001;
    const maxD = REST_Y + STRETCH_MAX;
    const k = dist > maxD ? maxD / dist : 1;
    target.current = { x: ANCHOR_X + rx * k, y: REST_Y + ry * k };
    const clickAt = Math.min(STRETCH_TOGGLE, STRETCH_MAX - 1);
    if (!clicked.current && dist >= clickAt) {
      clicked.current = true;
      doToggle();
    }
  };

  const onPointerUp = (e) => {
    if (!nodesRef.current) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if capture already released
    }
    dragging.current = false;
    const pts = nodesRef.current;
    const p = pts[pts.length - 1];
    const vx = p.x - p.ox;
    const vy = p.y - p.oy;
    const v = Math.hypot(vx, vy);
    if (v > MAX_VELOCITY) {
      const k = MAX_VELOCITY / v;
      p.ox = p.x - vx * k;
      p.oy = p.y - vy * k;
    }
    wake.current();
  };

  const onClick = (e) => {
    if (e.detail > 0 && clicked.current) return;
    scriptedPull();
  };

  const endDrop = useCallback(() => {
    if (dropDone.current) return;
    dropDone.current = true;
    setDrop(false);
    if (reduce) return;
    const pts = nodesRef.current;
    if (!pts) return;
    pts[pts.length - 1].oy -= 13;
    pts[pts.length - 1].ox -= 6;
    wake.current();
  }, [reduce]);

  useEffect(() => {
    if (noEntrance) return;
    const fb = setTimeout(endDrop, 1700);
    return () => clearTimeout(fb);
  }, [endDrop, noEntrance]);

  const onDropEnd = (e) => {
    if (e.animationName !== 'pullcord-drop') return;
    endDrop();
  };

  return (
    <div
      className="pullcord"
      style={{
        position: 'fixed',
        top: 'var(--pullcord-top, 0px)',
        right: 'var(--pullcord-right, 7rem)',
        zIndex: 'var(--pullcord-z, 5)',
        width: W,
        height: SVG_H,
        pointerEvents: 'none',
      }}
    >
      <div
        ref={wrapperRef}
        className={drop ? 'pullcord-inner pullcord-inner--drop' : 'pullcord-inner'}
        onAnimationEnd={onDropEnd}
      >
        <svg
          viewBox={`0 0 ${W} ${SVG_H}`}
          width={W}
          height={SVG_H}
          aria-hidden="true"
          style={{ overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="pc-knob" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e7e7ec" />
            </linearGradient>
            <filter id="pc-knob-sh" x="-70%" y="-70%" width="240%" height="240%">
              <feDropShadow
                dx="0"
                dy="1.4"
                stdDeviation="1.5"
                floodColor="rgba(0,0,0,0.32)"
              />
            </filter>
          </defs>
          <path
            ref={cordRef}
            d={INITIAL_PATH}
            stroke="var(--pullcord-ink, rgba(127,127,127,0.45))"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
          <g ref={groupRef}>
            <g filter="url(#pc-knob-sh)">
              <circle
                cx={ANCHOR_X}
                cy={REST_Y}
                r={KNOB_R}
                fill="url(#pc-knob)"
                stroke="rgba(0,0,0,0.10)"
                strokeWidth={0.5}
              />
            </g>
          </g>
        </svg>
        <button
          ref={knobRef}
          type="button"
          className="pullcord-knob"
          aria-label={ariaLabel}
          aria-pressed={pulled}
          title={ariaLabel}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClick={onClick}
          style={{
            position: 'absolute',
            left: ANCHOR_X - HIT / 2,
            top: REST_Y - HIT / 2,
            width: HIT,
            height: HIT,
            padding: 0,
            border: 'none',
            background: 'transparent',
            cursor: 'grab',
            touchAction: 'none',
            pointerEvents: 'auto',
          }}
        />
      </div>
    </div>
  );
}
