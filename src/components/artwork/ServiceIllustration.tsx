import { useRef } from 'react';
import { ServiceId } from '../../data/services';
import { useViewportSignal } from './useViewportSignal';

type ServiceIllustrationSubject = ServiceId | 'connected-services';

interface Props {
  service: ServiceIllustrationSubject;
  size?: 'compact' | 'standard' | 'hero';
  className?: string;
}

const PARTICLES: Array<[number, number]> = [
  [34, 24], [72, 15], [122, 22], [180, 16], [236, 24], [286, 44],
  [30, 176], [78, 184], [142, 178], [214, 184], [274, 166], [300, 102],
];

// One-shot signal routes for hero artwork: each path follows the existing
// connector geometry of its composition, so motion reads as part of the
// artwork rather than decoration layered on top.
const SIGNAL_PATHS: Partial<Record<ServiceIllustrationSubject, string>> = {
  'web-design': 'M206 92H249V122',
  'online-booking': 'M101 91C140 112 172 102 206 102',
  'e-commerce': 'M140 92H250',
  'ai-automation': 'M78 100H292',
  maintenance: 'M172 92H208',
};

const CONNECTED_SIGNAL_PATHS = [
  'M92 62C100 62 104 69 112 76',
  'M228 62C220 62 216 69 208 76',
  'M92 140C100 140 104 133 112 126',
  'M228 140C220 140 216 133 208 126',
];

function SignalDot({ path, delay = 0, dur = 3.4 }: { path: string; delay?: number; dur?: number }) {
  return (
    <circle r="3" fill="var(--theme-accent)" opacity="0" data-signal-delay={delay}>
      <animateMotion dur={`${dur}s`} begin="indefinite" fill="freeze" path={path} calcMode="paced" />
      <animate
        attributeName="opacity"
        dur={`${dur}s`}
        begin="indefinite"
        fill="freeze"
        values="0;0.9;0.9;0"
        keyTimes="0;0.08;0.88;1"
      />
    </circle>
  );
}

export function ServiceIllustration({ service, size = 'standard', className = '' }: Props) {
  const compact = size === 'compact';
  const hero = size === 'hero';
  const svgRef = useRef<SVGSVGElement>(null);
  useViewportSignal(svgRef);

  // Theme-responsive through shared CSS tokens (see index.css), so server-rendered
  // markup is identical for both themes and hydration is deterministic.
  const accent = 'var(--theme-accent-text)';
  const blue = 'var(--theme-accent)';
  const fill = 'var(--theme-artwork-fill)';
  const soft = 'var(--theme-artwork-soft)';

  const line = {
    stroke: accent,
    strokeWidth: 1.5,
    fill: 'none',
    strokeLinecap: 'square' as const,
  };
  const hairline = {
    stroke: accent,
    strokeWidth: 1,
    fill: 'none',
    strokeLinecap: 'square' as const,
    opacity: 0.55,
  };

  const frame = (x: number, y: number, w: number, h: number, active = false) => (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      fill={active ? fill : soft}
      stroke={active ? accent : blue}
      strokeWidth="1.4"
    />
  );

  const block = (x: number, y: number, w: number, h: number, active = false, opacity?: number) => (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      fill={active ? blue : accent}
      opacity={opacity ?? (active ? 0.72 : 0.24)}
    />
  );

  const particleIndexes = compact ? [0, 3, 7, 10] : hero ? PARTICLES.map((_, i) => i) : [0, 1, 3, 5, 7, 9, 11];
  const particles = (
    <g data-illustration-particles>
      {particleIndexes.map((particleIndex) => PARTICLES[particleIndex]).map(([x, y], i) => (
        <circle
          key={`${x}-${y}`}
          className={hero && i % 3 === 0 ? 'service-signal' : undefined}
          cx={x}
          cy={y}
          r={hero && i % 3 === 0 ? 2.2 : i % 2 ? 1.2 : 1.7}
          fill={i % 2 ? blue : accent}
          style={{
            opacity: `calc(var(--theme-artwork-particle-opacity)${hero && i % 3 === 0 ? ' + 0.18' : ''})`,
          }}
        />
      ))}
    </g>
  );

  // Background guides support the composition instead of crossing it: one
  // enlarged orbital ellipse whose visible segments stay near the canvas edges,
  // at a quiet opacity, behind every functional element.
  const orbitalGuides = hero && (
    <g opacity="0.2">
      <ellipse cx="160" cy="100" rx="176" ry="94" {...hairline} strokeDasharray="2 7" />
      <path d="M8 178C88 162 232 162 312 178" {...hairline} strokeDasharray="3 6" />
    </g>
  );

  return (
    <svg
      ref={svgRef}
      viewBox={compact ? '10 18 300 164' : '0 0 320 200'}
      className={`service-illustration service-illustration-${size} w-full h-auto block ${className}`}
      aria-hidden="true"
      focusable="false"
      data-service-illustration={service}
      data-illustration-size={size}
    >
      {orbitalGuides}

      {service === 'web-design' && (
        <>
          {frame(24, 30, 182, 122, true)}
          <path d="M24 52H206" {...line} />
          {block(40, 66, 72, 12, true)}
          {block(40, 88, 142, 8, false, 0.28)}
          {block(40, 106, 104, 8, false, 0.22)}
          {block(40, 126, 48, 12, true, 0.58)}
          {!compact && (
            <>
              <path d="M24 30V152M206 30V152" {...hairline} strokeDasharray="2 5" />
              <path d="M40 145H188" {...hairline} strokeDasharray="2 5" />
              {block(128, 66, 48, 12, false, 0.18)}
              {block(128, 126, 48, 12, false, 0.14)}
            </>
          )}
          {frame(220, 66, 58, 92)}
          <path d="M220 84H278" {...line} />
          {block(230, 96, 34, 8, true)}
          {block(230, 114, 30, 6, false, 0.28)}
          {!compact && block(230, 130, 36, 10, false, 0.18)}
          {!compact && (
            <>
              <path d="M206 92H220M249 28V66" {...line} strokeDasharray="4 4" />
              <path d="M104 30V12M249 28H104" {...hairline} strokeDasharray="3 5" />
            </>
          )}
          {hero && (
            <>
              {frame(64, 12, 68, 18)}
              {block(74, 18, 42, 5, true, 0.5)}
              {frame(20, 160, 64, 18)}
              {block(30, 166, 38, 5, false, 0.34)}
            </>
          )}
        </>
      )}

      {service === 'online-booking' && (
        <>
          {frame(24, 28, 156, 124, true)}
          <path d="M24 54H180" {...line} />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={39 + col * 27}
                y={68 + row * 18}
                width="16"
                height="10"
                fill={row === 1 && col === 2 ? blue : accent}
                opacity={row === 1 && col === 2 ? 0.86 : row === 0 && col === 1 ? 0.42 : 0.2}
              />
            )),
          )}
          {!compact && (
            <>
              <path d="M39 62H165M39 140H165" {...hairline} strokeDasharray="2 5" />
              <path d="M114 152C146 171 198 157 230 126" {...line} strokeDasharray="4 5" />
            </>
          )}
          {frame(206, 68, 82, 64, !compact)}
          {block(218, 82, 46, 7, true, 0.5)}
          {block(218, 98, 58, 6, false, 0.24)}
          <path d="M226 113l9 9 20-23" stroke={blue} strokeWidth="4" fill="none" />
          {!compact && (
            <>
              <path d="M180 102H206" {...line} strokeDasharray="4 4" />
              <circle cx="193" cy="102" r="3.5" fill={blue} />
            </>
          )}
          {hero && (
            <>
              <circle cx="193" cy="48" r="5" fill={soft} stroke={accent} strokeWidth="1.3" />
              <circle cx="232" cy="48" r="5" fill={fill} stroke={blue} strokeWidth="1.3" />
              <circle cx="271" cy="48" r="5" fill={fill} stroke={blue} strokeWidth="1.3" />
              <path d="M198 48H227M237 48H266" {...hairline} />
              {frame(226, 148, 62, 24)}
              {block(238, 157, 34, 6, true, 0.45)}
            </>
          )}
        </>
      )}

      {service === 'e-commerce' && (
        <>
          {frame(22, 32, 118, 112, true)}
          <path d="M22 54H140" {...line} />
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={36 + i * 31}
              y="68"
              width="22"
              height="22"
              fill={i === 1 ? blue : accent}
              opacity={i === 1 ? 0.76 : 0.25}
            />
          ))}
          {block(36, 104, 76, 7, false, 0.25)}
          {block(36, 120, 52, 7, false, 0.2)}
          {!compact && (
            <>
              <path d="M140 92H158" {...line} strokeDasharray="4 4" />
              <circle cx="149" cy="92" r="3.5" fill={blue} />
            </>
          )}
          {frame(158, 58, 74, 70, !compact)}
          {block(170, 72, 34, 26, true, 0.62)}
          {block(170, 106, 44, 6, false, 0.26)}
          {!compact && <path d="M232 92H250" {...line} strokeDasharray="4 4" />}
          {frame(250, 68, 48, 56)}
          <path d="M258 82h32M260 94h26" {...line} />
          <circle cx="263" cy="112" r="4.5" fill={blue} />
          <circle cx="286" cy="112" r="4.5" fill={blue} />
          {!compact && (
            <>
              <path d="M274 124v22H238" {...line} strokeDasharray="4 4" />
              {frame(204, 146, 70, 26)}
              {block(216, 156, 42, 6, true, 0.5)}
            </>
          )}
          {hero && (
            <>
              <path d="M36 160H126M164 146H238M254 142H292" {...hairline} strokeDasharray="3 5" />
              <circle cx="149" cy="146" r="4" fill={fill} stroke={accent} strokeWidth="1.2" />
              <circle cx="240" cy="146" r="4" fill={fill} stroke={blue} strokeWidth="1.2" />
            </>
          )}
        </>
      )}

      {service === 'ai-automation' && (
        <>
          {frame(20, 76, 58, 48, true)}
          {block(32, 90, 32, 7, true, 0.54)}
          {block(32, 106, 22, 6, false, 0.25)}
          <path d="M78 100H108" {...line} />
          {frame(108, 66, 68, 68, true)}
          <circle cx="142" cy="100" r="18" fill={soft} stroke={blue} strokeWidth="1.5" />
          <path d="M132 100h20M142 90v20" {...line} opacity="0.7" />
          {!compact && (
            <>
              <path d="M93 100H108" {...line} strokeDasharray="3 4" />
              <circle cx="93" cy="100" r="3.5" fill={blue} />
            </>
          )}
          {frame(186, 72, 52, 56, true)}
          <path d="M176 100H186" {...line} />
          <path d="M197 100h9" {...hairline} />
          <circle cx="207" cy="91" r="5" fill={soft} stroke={accent} strokeWidth="1.4" />
          <path d="M197 117c2-9 5-13 10-13s8 4 10 13" {...line} />
          <circle cx="224" cy="105" r="8" fill={fill} stroke={blue} strokeWidth="1.4" />
          <path d="M220 105l3 3 6-8" stroke={blue} strokeWidth="2.4" fill="none" />
          {!compact && (
            <>
              <path d="M238 100H252" {...line} />
              <path d="M252 100C270 100 274 100 292 100M252 100C270 78 274 56 292 42M252 100C270 122 274 144 292 158" {...line} />
            </>
          )}
          {compact ? (
            <path d="M238 100H292" {...line} />
          ) : (
            <>
              {frame(274, 28, 32, 26)}
              {frame(274, 87, 32, 26)}
              {frame(274, 146, 32, 26)}
              {block(282, 38, 16, 5, false, 0.36)}
              {block(282, 97, 16, 5, true, 0.52)}
              {block(282, 156, 16, 5, false, 0.36)}
            </>
          )}
          {hero && (
            <>
              <path d="M40 54C72 30 108 24 142 38M190 42C224 22 258 22 292 42" {...hairline} strokeDasharray="3 5" />
              <circle cx="176" cy="100" r="4" fill={blue} className="service-signal" />
              <circle cx="252" cy="100" r="4" fill={blue} className="service-signal" />
              {frame(64, 150, 58, 20)}
              {block(74, 157, 34, 5, false, 0.34)}
            </>
          )}
        </>
      )}

      {service === 'maintenance' && (
        <>
          {frame(26, 34, 146, 104, true)}
          <path d="M26 56H172" {...line} />
          <path d="M44 112l18-24 17 15 22-33 18 20 22-13" {...line} strokeWidth="2.3" />
          <circle cx="44" cy="112" r="4" fill={blue} />
          <circle cx="101" cy="70" r="4" fill={blue} />
          <circle cx="141" cy="77" r="4" fill={blue} />
          {!compact && (
            <>
              <path d="M44 128h78" {...hairline} strokeDasharray="3 5" />
              {block(44, 122, 10, 10, true, 0.55)}
              {block(68, 122, 10, 10, false, 0.34)}
              {block(92, 122, 10, 10, true, 0.55)}
            </>
          )}
          <path
            d="M238 56l30 11v29c0 23-14 38-30 46-16-8-30-23-30-46V67z"
            fill={soft}
            stroke={accent}
            strokeWidth="1.6"
          />
          <path d="M225 94l9 9 19-23" stroke={blue} strokeWidth="4" fill="none" />
          {!compact && (
            <>
              <path d="M172 92H204" {...line} strokeDasharray="4 4" />
              <circle cx="101" cy="158" r="17" fill="none" stroke={accent} strokeOpacity="0.42" />
              <path d="M101 147v11l8 6" {...line} />
            </>
          )}
          {compact && <path d="M172 92H208" {...line} strokeDasharray="4 4" />}
          {hero && (
            <>
              {frame(188, 22, 48, 20)}
              {block(198, 29, 28, 5, true, 0.46)}
              {frame(188, 150, 48, 20)}
              {block(198, 157, 28, 5, false, 0.34)}
              <path d="M212 66V42M212 142v8" {...hairline} strokeDasharray="3 5" />
              <circle cx="204" cy="92" r="4" fill={blue} className="service-signal" />
            </>
          )}
        </>
      )}

      {service === 'connected-services' && (
        <>
          <g opacity="0.78">
            <path d="M92 62C100 62 104 69 112 76" {...line} strokeDasharray="4 4" />
            <path d="M228 62C220 62 216 69 208 76" {...line} strokeDasharray="4 4" />
            <path d="M92 140C100 140 104 133 112 126" {...line} strokeDasharray="4 4" />
            <path d="M228 140C220 140 216 133 208 126" {...line} strokeDasharray="4 4" />
            <circle cx="101" cy="65" r="3.2" fill={blue} className="service-signal" />
            <circle cx="219" cy="65" r="3.2" fill={blue} className="service-signal" />
            <circle cx="101" cy="137" r="3.2" fill={blue} className="service-signal" />
            <circle cx="219" cy="137" r="3.2" fill={blue} className="service-signal" />
          </g>

          {frame(112, 56, 96, 86, true)}
          <path d="M112 76H208" {...line} />
          {block(126, 88, 38, 8, true, 0.64)}
          {block(126, 106, 54, 6, false, 0.28)}
          {block(126, 120, 34, 8, true, 0.5)}
          {frame(178, 90, 18, 36)}
          <path d="M178 98H196" {...hairline} />
          {block(182, 104, 10, 4, true, 0.52)}
          {block(182, 114, 8, 3, false, 0.3)}
          <path d="M112 56V142M208 56V142" {...hairline} strokeDasharray="2 5" />

          {frame(28, 34, 64, 56)}
          <path d="M28 50H92" {...line} />
          {[0, 1].map((row) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`overview-booking-${row}-${col}`}
                x={38 + col * 16}
                y={59 + row * 12}
                width="9"
                height="6"
                fill={row === 0 && col === 1 ? blue : accent}
                opacity={row === 0 && col === 1 ? 0.78 : 0.22}
              />
            )),
          )}
          <path d="M69 80l5 5 11-13" stroke={blue} strokeWidth="2.6" fill="none" />

          {frame(228, 34, 64, 56)}
          <path d="M228 50H292" {...line} />
          {block(238, 59, 15, 15, true, 0.58)}
          {block(259, 59, 15, 15, false, 0.24)}
          <path d="M239 82h20M263 82h18" {...line} />
          <circle cx="280" cy="80" r="3" fill={blue} />
          <circle cx="286" cy="80" r="3" fill={blue} />

          {frame(28, 114, 64, 54)}
          {block(37, 130, 16, 6, true, 0.48)}
          <path d="M53 133H65" {...line} />
          <circle cx="72" cy="133" r="8" fill={soft} stroke={blue} strokeWidth="1.3" />
          <path d="M67 133h10M72 128v10" {...hairline} />
          <path d="M80 133H88" {...line} />
          {block(82, 148, 6, 5, false, 0.3)}
          {block(82, 157, 6, 5, true, 0.48)}

          {frame(228, 114, 64, 54)}
          <path d="M238 148l8-11 8 7 10-15 8 9 9-6" {...line} strokeWidth="1.8" />
          <path
            d="M263 119l15 5.5V137c0 11.5-7 19-15 23-8-4-15-11.5-15-23v-12.5z"
            fill={soft}
            stroke={accent}
            strokeWidth="1.3"
          />
          <path d="M256 137l5 5 11-13" stroke={blue} strokeWidth="2.8" fill="none" />
        </>
      )}

      {hero && service === 'connected-services' &&
        CONNECTED_SIGNAL_PATHS.map((d, i) => <SignalDot key={i} path={d} delay={i * 0.45} dur={3.4} />)}
      {hero && SIGNAL_PATHS[service] && <SignalDot path={SIGNAL_PATHS[service] as string} />}

      {particles}
    </svg>
  );
}
