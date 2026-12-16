import { useId, useState } from 'react';
import { MascotMoodId, MascotShapeId, MascotThemeOption } from '../data/m3LingoData';

interface M3LingoMascotSvgProps {
  shape: MascotShapeId;
  theme: MascotThemeOption;
  mood: MascotMoodId;
  size?: number;
  interactive?: boolean;
  onTap?: () => void;
}

function buildCookiePath(cx: number, cy: number, r: number, lobes = 10, depth = 0.095): string {
  const steps = 120;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI * 2;
    const radius = r * (1 + depth * Math.cos(lobes * theta));
    const x = cx + radius * Math.cos(theta);
    const y = cy + radius * Math.sin(theta);
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return `${pts.join(' ')} Z`;
}

function buildShapePath(shape: MascotShapeId, cx: number, cy: number, r: number): string {
  switch (shape) {
    case 'COOKIE':
      return buildCookiePath(cx, cy, r, 10, 0.09);
    case 'CLOVER':
      return buildCookiePath(cx, cy, r * 0.96, 4, 0.17);
    case 'STARBURST':
      return buildCookiePath(cx, cy, r * 0.95, 12, 0.14);
    case 'FLOWER':
      return buildCookiePath(cx, cy, r * 0.95, 8, 0.14);
    case 'SUN':
      return buildCookiePath(cx, cy, r * 0.94, 14, 0.11);
    case 'CLOUD':
      return buildCookiePath(cx, cy, r * 0.96, 6, 0.11);
    case 'HEART': {
      const topY = cy - r * 0.35;
      return [
        `M ${cx} ${cy + r * 0.96}`,
        `C ${cx - r * 1.18} ${cy + r * 0.32}, ${cx - r * 1.05} ${topY - r * 0.58}, ${cx} ${topY + r * 0.08}`,
        `C ${cx + r * 1.05} ${topY - r * 0.58}, ${cx + r * 1.18} ${cy + r * 0.32}, ${cx} ${cy + r * 0.96}`,
        'Z',
      ].join(' ');
    }
    case 'SQUIRCLE':
    default: {
      const s = r * 0.98;
      const k = s * 0.85;
      return [
        `M ${cx} ${cy - s}`,
        `C ${cx + k} ${cy - s}, ${cx + s} ${cy - k}, ${cx + s} ${cy}`,
        `C ${cx + s} ${cy + k}, ${cx + k} ${cy + s}, ${cx} ${cy + s}`,
        `C ${cx - k} ${cy + s}, ${cx - s} ${cy + k}, ${cx - s} ${cy}`,
        `C ${cx - s} ${cy - k}, ${cx - k} ${cy - s}, ${cx} ${cy - s}`,
        'Z',
      ].join(' ');
    }
  }
}

export function M3LingoMascotSvg({
  shape,
  theme,
  mood,
  size = 180,
  interactive = true,
  onTap,
}: M3LingoMascotSvgProps) {
  const gradId = useId();
  const [bouncing, setBouncing] = useState(false);

  const handleTap = () => {
    if (!interactive) return;
    setBouncing(true);
    window.setTimeout(() => setBouncing(false), 260);
    onTap?.();
  };

  const cx = 100;
  const cy = 104;
  const r = 72;
  const bodyPath = buildShapePath(shape, cx, cy, r);

  const leftEyeX = cx - r * 0.30;
  const rightEyeX = cx + r * 0.30;
  const eyeY = cy - r * 0.14;
  const eyeRx = r * 0.19;
  const eyeRy = r * 0.22;

  const gazeX = mood === 'THINKING' ? r * 0.055 : mood === 'CURIOUS' ? -r * 0.04 : 0;
  const gazeY = mood === 'THINKING' ? -r * 0.05 : 0;
  const irisR = eyeRx * 0.65;
  const mouthY = cy + r * 0.12;

  return (
    <button
      type="button"
      onClick={handleTap}
      aria-label={`M3-Lingo maskotu: ${shape}, ${theme.label}, ${mood}`}
      className={`relative inline-flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00875A] transition-transform duration-200 ${
        interactive ? 'cursor-pointer hover:scale-[1.03]' : 'cursor-default'
      } ${bouncing ? 'scale-95 -translate-y-1.5' : ''}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        className="overflow-visible"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={theme.topColor} />
            <stop offset="100%" stopColor={theme.bottomColor} />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx={cx} cy={cy + r * 1.15} rx={r * 0.62} ry={r * 0.11} fill="#141E19" opacity="0.10" />

        {/* Body */}
        <path d={bodyPath} fill={`url(#${gradId})`} />

        {/* Soft Belly Highlight */}
        <ellipse
          cx={cx}
          cy={cy + r * 0.32}
          rx={r * 0.48}
          ry={r * 0.30}
          fill={theme.bellyColor}
          opacity="0.38"
        />

        {/* Eyes */}
        {mood === 'CELEBRATING' ? (
          <>
            <path
              d={`M ${leftEyeX - eyeRx * 0.85} ${eyeY + 3} Q ${leftEyeX} ${eyeY - eyeRy * 0.72} ${leftEyeX + eyeRx * 0.85} ${eyeY + 3}`}
              fill="none"
              stroke="#1A1F3D"
              strokeWidth={r * 0.085}
              strokeLinecap="round"
            />
            <path
              d={`M ${rightEyeX - eyeRx * 0.85} ${eyeY + 3} Q ${rightEyeX} ${eyeY - eyeRy * 0.72} ${rightEyeX + eyeRx * 0.85} ${eyeY + 3}`}
              fill="none"
              stroke="#1A1F3D"
              strokeWidth={r * 0.085}
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            {/* Left Eye */}
            <ellipse cx={leftEyeX} cy={eyeY} rx={eyeRx} ry={eyeRy} fill="#FFFFFF" />
            <circle
              cx={leftEyeX + gazeX + r * 0.015}
              cy={eyeY + eyeRy * 0.05 + gazeY}
              r={irisR}
              fill="#1A1F3D"
            />
            <circle
              cx={leftEyeX + gazeX + r * 0.015 - irisR * 0.3}
              cy={eyeY + eyeRy * 0.05 + gazeY - irisR * 0.32}
              r={irisR * 0.36}
              fill="#FFFFFF"
            />
            <circle
              cx={leftEyeX + gazeX + r * 0.015 + irisR * 0.34}
              cy={eyeY + eyeRy * 0.05 + gazeY + irisR * 0.3}
              r={irisR * 0.15}
              fill="#FFFFFF"
              opacity="0.88"
            />

            {/* Right Eye */}
            <ellipse
              cx={rightEyeX}
              cy={eyeY}
              rx={eyeRx * (mood === 'CURIOUS' ? 1.1 : 1)}
              ry={eyeRy * (mood === 'CURIOUS' ? 1.1 : 1)}
              fill="#FFFFFF"
            />
            <circle
              cx={rightEyeX + gazeX - r * 0.015}
              cy={eyeY + eyeRy * 0.05 + gazeY}
              r={irisR * (mood === 'CURIOUS' ? 1.08 : 1)}
              fill="#1A1F3D"
            />
            <circle
              cx={rightEyeX + gazeX - r * 0.015 - irisR * 0.3}
              cy={eyeY + eyeRy * 0.05 + gazeY - irisR * 0.32}
              r={irisR * 0.36}
              fill="#FFFFFF"
            />
            <circle
              cx={rightEyeX + gazeX - r * 0.015 + irisR * 0.34}
              cy={eyeY + eyeRy * 0.05 + gazeY + irisR * 0.3}
              r={irisR * 0.15}
              fill="#FFFFFF"
              opacity="0.88"
            />
          </>
        )}

        {/* Brows for Curious / Thinking / Chess Master */}
        {(mood === 'CURIOUS' || mood === 'THINKING') && (
          <line
            x1={rightEyeX - eyeRx * 0.65}
            y1={eyeY - eyeRy * 1.25}
            x2={rightEyeX + eyeRx * 0.65}
            y2={eyeY - eyeRy * 1.4}
            stroke="#1A1F3D"
            strokeWidth={r * 0.065}
            strokeLinecap="round"
          />
        )}
        {mood === 'CHESS_MASTER' && (
          <>
            <line
              x1={leftEyeX - eyeRx * 0.65}
              y1={eyeY - eyeRy * 1.28}
              x2={leftEyeX + eyeRx * 0.6}
              y2={eyeY - eyeRy * 1.08}
              stroke="#1A1F3D"
              strokeWidth={r * 0.065}
              strokeLinecap="round"
            />
            <line
              x1={rightEyeX - eyeRx * 0.6}
              y1={eyeY - eyeRy * 1.08}
              x2={rightEyeX + eyeRx * 0.65}
              y2={eyeY - eyeRy * 1.28}
              stroke="#1A1F3D"
              strokeWidth={r * 0.065}
              strokeLinecap="round"
            />
          </>
        )}

        {/* Math Wizard Glasses */}
        {mood === 'MATH_WIZARD' && (
          <g>
            <circle
              cx={leftEyeX}
              cy={eyeY}
              r={eyeRx * 1.25}
              fill="#FFFFFF"
              fillOpacity="0.16"
              stroke="#1A1F3D"
              strokeWidth={r * 0.062}
            />
            <circle
              cx={rightEyeX}
              cy={eyeY}
              r={eyeRx * 1.25}
              fill="#FFFFFF"
              fillOpacity="0.16"
              stroke="#1A1F3D"
              strokeWidth={r * 0.062}
            />
            <line
              x1={leftEyeX + eyeRx * 1.25}
              y1={eyeY - 1}
              x2={rightEyeX - eyeRx * 1.25}
              y2={eyeY - 1}
              stroke="#1A1F3D"
              strokeWidth={r * 0.062}
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Mouth */}
        {mood === 'CELEBRATING' || mood === 'HAPPY' ? (
          <g>
            <path
              d={`M ${cx - r * 0.18} ${mouthY} Q ${cx} ${mouthY + r * 0.28} ${cx + r * 0.18} ${mouthY} Z`}
              fill="#1A1F3D"
            />
            <ellipse
              cx={cx}
              cy={mouthY + r * 0.11}
              rx={r * 0.09}
              ry={r * 0.045}
              fill="#FF6B7A"
            />
          </g>
        ) : mood === 'CURIOUS' ? (
          <g>
            <ellipse cx={cx} cy={mouthY + r * 0.06} rx={r * 0.07} ry={r * 0.065} fill="#1A1F3D" />
            <circle cx={cx} cy={mouthY + r * 0.08} r={r * 0.035} fill="#FF6B7A" />
          </g>
        ) : mood === 'THINKING' ? (
          <path
            d={`M ${cx - r * 0.13} ${mouthY + 3} Q ${cx - r * 0.04} ${mouthY - 2} ${cx + r * 0.04} ${mouthY + 3} T ${cx + r * 0.15} ${mouthY + 1}`}
            fill="none"
            stroke="#1A1F3D"
            strokeWidth={r * 0.072}
            strokeLinecap="round"
          />
        ) : (
          <path
            d={`M ${cx - r * 0.16} ${mouthY} Q ${cx} ${mouthY + r * 0.17} ${cx + r * 0.16} ${mouthY}`}
            fill="none"
            stroke="#1A1F3D"
            strokeWidth={r * 0.072}
            strokeLinecap="round"
          />
        )}

        {/* Mood Accents */}
        {mood === 'CELEBRATING' && (
          <g>
            <path
              d={`M ${cx - r * 1.1} ${cy - r * 0.92} L ${cx - r * 1.04} ${cy - r * 0.78} L ${cx - r * 0.9} ${cy - r * 0.72} L ${cx - r * 1.04} ${cy - r * 0.66} L ${cx - r * 1.1} ${cy - r * 0.52} L ${cx - r * 1.16} ${cy - r * 0.66} L ${cx - r * 1.3} ${cy - r * 0.72} L ${cx - r * 1.16} ${cy - r * 0.78} Z`}
              fill="#FFB800"
            />
            <path
              d={`M ${cx + r * 1.1} ${cy - r * 0.92} L ${cx + r * 1.16} ${cy - r * 0.78} L ${cx + r * 1.3} ${cy - r * 0.72} L ${cx + r * 1.16} ${cy - r * 0.66} L ${cx + r * 1.1} ${cy - r * 0.52} L ${cx + r * 1.04} ${cy - r * 0.66} L ${cx + r * 0.9} ${cy - r * 0.72} L ${cx + r * 1.04} ${cy - r * 0.78} Z`}
              fill={theme.sparkColor}
            />
          </g>
        )}

        {mood === 'THINKING' && (
          <g>
            <circle cx={cx + r * 0.92} cy={cy - r * 0.68} r={r * 0.06} fill="#FFFFFF" stroke="#BECAC2" strokeWidth="1.5" />
            <circle cx={cx + r * 1.10} cy={cy - r * 0.90} r={r * 0.095} fill="#FFFFFF" stroke="#BECAC2" strokeWidth="1.5" />
          </g>
        )}

        {mood === 'MATH_WIZARD' && (
          <g stroke="#FFB800" strokeWidth={r * 0.06} strokeLinecap="round">
            <line x1={cx + r * 0.95} y1={cy - r * 0.82} x2={cx + r * 1.15} y2={cy - r * 0.82} />
            <line x1={cx + r * 1.05} y1={cy - r * 0.92} x2={cx + r * 1.05} y2={cy - r * 0.72} />
          </g>
        )}

        {mood === 'CHESS_MASTER' && (
          <text
            x={cx + r * 1.05}
            y={cy - r * 0.74}
            textAnchor="middle"
            fontSize="22"
            fill="#0D9488"
            fontWeight="bold"
          >
            ♞
          </text>
        )}
      </svg>
    </button>
  );
}
