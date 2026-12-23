"use client";

import { useEffect, useRef } from "react";

import styles from "./brand-map.module.css";

// ワンストップ支援の図：1本の線が輪になって、ブランド設計から運用までの6つの工程をつなぐ。
const CENTER = { x: 300, y: 232 } as const;
const R = 162;

const STEPS = [
  { en: "FASHION", ja: "服づくり・OEM", angle: -90 },
  { en: "BRANDING", ja: "ブランド設計", angle: -30 },
  { en: "CREATIVE", ja: "ロゴ・撮影", angle: 30 },
  { en: "WEB / EC", ja: "サイト構築", angle: 90 },
  { en: "SNS", ja: "発信", angle: 150 },
  { en: "OPERATION", ja: "更新・運用", angle: 210 },
] as const;

const pointAt = (angle: number) => ({
  x: Number((CENTER.x + R * Math.cos((angle * Math.PI) / 180)).toFixed(1)),
  y: Number((CENTER.y + R * Math.sin((angle * Math.PI) / 180)).toFixed(1)),
});

export function BrandMap({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);

  // スクロールに合わせて線が一周し、線が届いた工程から順に灯る
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      return;
    }
    const nodes = svg.querySelectorAll("[data-node]");
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = svg.getBoundingClientRect();
      const vh = window.innerHeight;
      // 図の中心が画面の下端に来たら描き始め、真ん中に着く手前（上から65%）で一周し終える
      const center = rect.top + rect.height / 2;
      const draw = Math.min(1, Math.max(0, (vh - center) / (vh * 0.35)));
      svg.style.setProperty("--draw", draw.toFixed(3));
      // 一周したら「完結」の動き
      svg.toggleAttribute("data-done", draw >= 1);
      const isOn = (i: number) => draw > 0 && draw >= i / STEPS.length;
      nodes.forEach((node, i) => node.toggleAttribute("data-on", isOn(i)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    svg.setAttribute("data-scroll", "");
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      svg.removeAttribute("data-scroll");
      svg.removeAttribute("data-done");
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox="0 0 600 464"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${styles.map}${className ? ` ${className}` : ""}`}
    >
      {/* 下書きの輪と、その上をなぞる線 */}
      <circle
        cx={CENTER.x}
        cy={CENTER.y}
        r={R}
        stroke="currentColor"
        strokeOpacity="0.15"
      />
      <path
        className={styles.loop}
        d={`M ${CENTER.x} ${CENTER.y - R} a ${R} ${R} 0 1 1 -0.01 0`}
        stroke="currentColor"
        strokeWidth="1.5"
        pathLength="1"
      />

      {/* 一周したら、外側に細い線がもう一周する */}
      <path
        className={styles.halo}
        d={`M ${CENTER.x} ${CENTER.y - R - 9} a ${R + 9} ${R + 9} 0 1 1 -0.01 0`}
        stroke="currentColor"
        strokeWidth="0.75"
        pathLength="1"
      />

      {STEPS.map((step) => {
        const { x, y } = pointAt(step.angle);
        const top = step.angle === -90;
        const bottom = step.angle === 90;
        const right = x > CENTER.x;
        const textX = top || bottom ? x : right ? x + 16 : x - 16;
        const textY = top ? y - 34 : bottom ? y + 32 : y - 2;
        const anchor = top || bottom ? "middle" : right ? "start" : "end";
        return (
          <g key={step.en} className={styles.node} data-node="">
            <circle
              className={styles.point}
              cx={x}
              cy={y}
              r="6"
              fill="currentColor"
            />
            <text
              x={textX}
              y={textY}
              textAnchor={anchor}
              className={styles.label}
            >
              {step.en}
            </text>
            <text
              x={textX}
              y={textY + 18}
              textAnchor={anchor}
              className={styles.sub}
            >
              {step.ja}
            </text>
          </g>
        );
      })}

      {/* 中央：WANSIE のマークと「ONE STOP」。一周したら、丸い面が広がって白黒が反転する */}
      <g className={styles.core}>
        <circle cx={CENTER.x} cy={CENTER.y} r="118" fill="#fff" />
        <g
          transform={`translate(${CENTER.x - 230 * 0.62} ${CENTER.y - 14 - 217 * 0.62}) scale(0.62)`}
        >
          <path
            d="M264.646 179.612C264.577 179.51 264.486 179.425 264.378 179.36C255.307 171.066 243.232 166 230 166C211.376 166 195.054 176.035 186.154 190.981C186.079 191.061 186.026 191.152 185.993 191.254C181.549 198.815 179 207.613 179 217C179 245.119 201.876 268 230 268C258.124 268 281 245.124 281 217C281 202.247 274.697 188.935 264.652 179.612H264.646ZM198.24 179.205L204.795 194.172L196.398 212.679L187.648 191.602C190.476 186.906 194.063 182.713 198.235 179.2L198.24 179.205ZM263.297 253.451H246.033C245.588 253.451 245.229 253.81 245.229 254.254C245.229 254.698 245.588 255.057 246.033 255.057H261.455C252.908 262.136 241.941 266.394 230.005 266.394C218.069 266.394 207.745 262.377 199.306 255.668H213.892C214.16 255.668 214.412 255.534 214.562 255.309C214.712 255.084 214.739 254.8 214.631 254.554L202.572 226.109H229.502V254.864C229.502 255.309 229.861 255.668 230.305 255.668C230.75 255.668 231.108 255.309 231.108 254.864V225.3C231.108 224.856 230.75 224.497 230.305 224.497C230.3 224.497 230.289 224.497 230.284 224.497H201.362C201.094 224.497 200.843 224.631 200.693 224.856C200.543 225.081 200.516 225.364 200.623 225.611L212.682 254.056H197.389C187.102 245.001 180.606 231.747 180.606 217C180.606 208.443 182.797 200.389 186.641 193.364L195.627 215.008C195.75 215.303 196.034 215.501 196.355 215.501H196.366C196.682 215.501 196.966 215.319 197.1 215.029L205.662 196.153L213.303 213.6C213.432 213.889 213.716 214.076 214.032 214.082C214.348 214.082 214.637 213.9 214.771 213.61L230.08 179.923L247.398 212.47H227.312C226.867 212.47 226.509 212.829 226.509 213.273C226.509 213.717 226.867 214.076 227.312 214.076H248.737C249.021 214.076 249.278 213.926 249.428 213.685C249.572 213.444 249.583 213.144 249.449 212.893L230.728 177.727C230.584 177.459 230.295 177.277 229.995 177.304C229.689 177.315 229.416 177.497 229.288 177.775L214.048 211.308L206.551 194.188L213.694 178.445C213.876 178.043 213.694 177.567 213.293 177.379C212.886 177.197 212.415 177.379 212.227 177.781L205.683 192.212L199.531 178.156C207.927 171.548 218.514 167.606 230 167.606C242.755 167.606 254.402 172.469 263.174 180.437V209.958L246.584 177.738C246.381 177.342 245.899 177.186 245.502 177.39C245.106 177.593 244.951 178.075 245.154 178.472L263.259 213.642C263.398 213.916 263.677 214.076 263.971 214.076C264.036 214.076 264.1 214.071 264.159 214.055C264.518 213.969 264.775 213.642 264.775 213.273V181.963C273.792 190.916 279.388 203.318 279.388 217C279.388 231.421 273.177 244.412 263.291 253.451H263.297Z"
            fill="currentColor"
          />
          <path
            d="M263.977 238.971H246.279C245.834 238.971 245.476 239.33 245.476 239.774C245.476 240.219 245.834 240.578 246.279 240.578H263.977C264.421 240.578 264.78 240.219 264.78 239.774C264.78 239.33 264.421 238.971 263.977 238.971Z"
            fill="currentColor"
          />
          <path
            d="M263.977 224.497H246.279C245.834 224.497 245.476 224.856 245.476 225.3C245.476 225.745 245.834 226.103 246.279 226.103H263.977C264.421 226.103 264.78 225.745 264.78 225.3C264.78 224.856 264.421 224.497 263.977 224.497Z"
            fill="currentColor"
          />
        </g>
        <text
          x={CENTER.x}
          y={CENTER.y + 66}
          textAnchor="middle"
          className={`${styles.label} ${styles.oneStop}`}
        >
          ONE STOP
        </text>
        <circle
          className={styles.invert}
          cx={CENTER.x}
          cy={CENTER.y}
          r="118"
          fill="#fff"
        />
      </g>
    </svg>
  );
}
