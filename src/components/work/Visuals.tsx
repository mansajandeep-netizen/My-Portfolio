"use client";

import { motion } from "motion/react";

/** Test areas listed in the booking platform's README, styled as a terminal. */
export function TerminalVisual() {
  const areas = ["scheduling", "double bookings", "validation", "auth & roles", "CSRF", "email & .ics"];
  return (
    <div className="flex h-full flex-col bg-[#060912] p-5 font-mono text-[12px] leading-relaxed text-[#c8ccd6]">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 text-[11px] text-[#5f6a82]">node --test tests/*.test.js</span>
      </div>
      <p className="mt-4">
        <span className="text-[#7c9dff]">$</span> npm test
      </p>
      <motion.ul
        className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
      >
        {areas.map((a) => (
          <motion.li
            key={a}
            data-reveal
            variants={{ hidden: { opacity: 0, x: -6 }, show: { opacity: 1, x: 0 } }}
            className="truncate"
          >
            <span className="text-[#9be2b8]">▸</span> {a}
          </motion.li>
        ))}
      </motion.ul>
      <p className="mt-auto pt-3 text-[#f3efe6]">
        49 unit + API tests <span className="caret" aria-hidden="true" />
      </p>
    </div>
  );
}

const W = 16;
const H = 10;
const C = 20;
const walls: [number, number][] = [
  [2, 6], [3, 6], [6, 7], [6, 8], [7, 7], [2, 3], [3, 3], [3, 2], [5, 3], [6, 3], [10, 4], [10, 5], [10, 7], [10, 8],
  [11, 8], [13, 3], [13, 4], [15, 4], [15, 5], [0, 4], [1, 1], [6, 0], [9, 0], [11, 0], [14, 8], [15, 8], [5, 1],
];
const route: [number, number][] = [
  [1, 8], [4, 8], [4, 5], [8, 5], [8, 2], [12, 2], [12, 6], [14, 6], [14, 1],
];
const food: [number, number][] = [[4, 5], [8, 2], [12, 6]];
const c = (n: number) => n * C + C / 2;

/** An illustrated grid world with a planned route, like the A* coursework. */
export function MazeVisual() {
  const d = route.map(([x, y], i) => `${i ? "L" : "M"}${c(x)} ${c(y)}`).join(" ");
  return (
    <div className="grid h-full place-items-center bg-[#060912] p-4">
      <svg viewBox={`0 0 ${W * C} ${H * C}`} className="h-full w-full" role="img" aria-label="Illustration of a search agent's planned route through a grid">
        {Array.from({ length: W * H }, (_, i) => (
          <rect
            key={i}
            x={(i % W) * C + 1}
            y={Math.floor(i / W) * C + 1}
            width={C - 2}
            height={C - 2}
            rx={3}
            fill="rgb(160 180 225 / 0.05)"
          />
        ))}
        {walls.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x * C + 1} y={y * C + 1} width={C - 2} height={C - 2} rx={3} fill="rgb(160 180 225 / 0.22)" />
        ))}
        <motion.path
          d={d}
          fill="none"
          stroke="#3b6bff"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.4, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
          style={{ filter: "drop-shadow(0 0 6px rgb(59 107 255 / 0.7))" }}
        />
        {food.map(([x, y]) => (
          <circle key={`f${x}-${y}`} cx={c(x)} cy={c(y)} r={4} fill="#f2b65a" />
        ))}
        <circle cx={c(route[0][0])} cy={c(route[0][1])} r={6} fill="#f3efe6" />
        <rect x={c(14) - 6} y={c(1) - 6} width={12} height={12} rx={2} fill="#34d399" />
      </svg>
    </div>
  );
}
