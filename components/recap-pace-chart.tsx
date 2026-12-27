'use client';

import {
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { Private } from '@/components/private-value';
import { VetraMascot } from '@/components/vetra-mascot';
import { money } from '@/lib/money';

const WIDTH = 320;
const HEIGHT = 120;
/** Altura do gráfico na tela (`h-32`), para a inclinação do mascote. */
const HEIGHT_PX = 128;
const RIDE_MS = 2_800;
const MAX_TILT = 24;

/** As contas do desenho: posição de cada dia, em fração do gráfico. */
function geometry(current: number[], previous: number[] | null, days: number) {
  const top = Math.max(...current, ...(previous ?? []), 1);
  const span = Math.max(days, previous?.length ?? 0) - 1 || 1;
  const last = current.length - 1;
  const xOf = (index: number) => index / span;
  const yOf = (value: number) =>
    (HEIGHT - (value / top) * (HEIGHT - 8) - 4) / HEIGHT;
  const path = (values: number[]) =>
    values
      .map(
        (value, index) =>
          `${index ? 'L' : 'M'}${(xOf(index) * WIDTH).toFixed(1)},${(
            yOf(value) * HEIGHT
          ).toFixed(1)}`,
      )
      .join(' ');
  /** A camada do mascote tem o tamanho do gráfico: % dela = % do gráfico. */
  const spot = (index: number) =>
    `translate(${(xOf(index) * 100).toFixed(2)}%, ${(yOf(current[index] ?? 0) * 100).toFixed(2)}%)`;
  return { span, last, xOf, yOf, path, spot };
}

/**
 * Gasto acumulado dia a dia: o mês em linha cheia, o anterior tracejado. O
 * mascote surfa a linha quando o gráfico aparece e fica no último dia; com o
 * dedo (ou o mouse) no gráfico, ele corre até o dia e o rodapé diz quanto já
 * tinha sido gasto. `happy`: sorri no fim (mês fechado no azul).
 */
export function RecapPaceChart({
  current,
  previous,
  days,
  happy = false,
}: {
  current: number[];
  previous: number[] | null;
  days: number;
  happy?: boolean;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const riderRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const stopRef = useRef<() => void>(() => {});
  const [riding, setRiding] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);

  const { span, last, path, spot } = geometry(current, previous, days);

  useLayoutEffect(() => {
    const { last, xOf, yOf, spot } = geometry(current, previous, days);
    const box = boxRef.current;
    const line = lineRef.current;
    const rider = riderRef.current;
    const tilt = tiltRef.current;
    if (!box || !line || !rider || !tilt || last < 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const width = box.clientWidth || WIDTH;
    // Inclinação pela subida em volta do dia, para não tremer a cada ponto.
    const lean = (index: number) => {
      const from = Math.max(0, index - 1);
      const to = Math.min(last, index + 1);
      const rise =
        (yOf(current[from] ?? 0) - yOf(current[to] ?? 0)) * HEIGHT_PX;
      const angle =
        (Math.atan2(rise, (xOf(to) - xOf(from)) * width) * 180) / Math.PI;
      return Math.max(-MAX_TILT, Math.min(MAX_TILT, -angle * 0.6));
    };
    const steps = current.map((_, index) => index);
    const options: KeyframeAnimationOptions = {
      duration: Math.max(900, (RIDE_MS * last) / 30),
      // A mesma curva nas três: a linha se desenha debaixo do pé dele.
      easing: 'cubic-bezier(0.45, 0, 0.3, 1)',
      fill: 'both',
    };
    const rides = [
      rider.animate(
        steps.map((index) => ({ transform: spot(index) })),
        options,
      ),
      tilt.animate(
        steps.map((index) => ({
          transform: `rotate(${index === last ? 0 : lean(index).toFixed(1)}deg)`,
        })),
        options,
      ),
      line.animate(
        [0, last].map((index) => ({
          clipPath: `inset(-12px ${(100 - xOf(index) * 100).toFixed(2)}% -12px -12px)`,
        })),
        options,
      ),
    ];
    for (const ride of rides) ride.pause();
    const stop = () => {
      for (const ride of rides) ride.cancel();
      setRiding(false);
    };
    stopRef.current = stop;
    rides[0].onfinish = () => {
      stop();
      // Chegou: um pulinho.
      tilt.animate(
        [
          { transform: 'translateY(0) scale(1.08, 0.9)' },
          { transform: 'translateY(-9px) scale(0.96, 1.05)', offset: 0.4 },
          { transform: 'translateY(0) scale(1.05, 0.94)', offset: 0.8 },
          { transform: 'none' },
        ],
        { duration: 520, easing: 'ease-out' },
      );
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setRiding(true);
        for (const ride of rides) ride.play();
      },
      // Só com o gráfico inteiro à vista, acima da barra de baixo.
      { threshold: 0.95, rootMargin: '0px 0px -110px 0px' },
    );
    observer.observe(box);
    return () => {
      observer.disconnect();
      for (const ride of rides) {
        ride.onfinish = null;
        ride.cancel();
      }
      stopRef.current = () => {};
    };
    // Uma vez por mês (ou se os gastos mudarem).
  }, [current, previous, days]);

  const pick = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (last < 0) return;
    const box = event.currentTarget.getBoundingClientRect();
    const index = Math.round(((event.clientX - box.left) / box.width) * span);
    stopRef.current();
    setPicked(Math.max(0, Math.min(last, index)));
  };
  const release = () => setPicked(null);

  const at = picked ?? last;
  return (
    <>
      <div
        ref={boxRef}
        aria-hidden="true"
        className="relative h-32 touch-pan-y select-none"
        onPointerDown={pick}
        onPointerMove={(event) => {
          if (event.pointerType === 'mouse' || event.buttons) pick(event);
        }}
        onPointerUp={(event) => {
          if (event.pointerType !== 'mouse') release();
        }}
        onPointerLeave={release}
        onPointerCancel={release}
      >
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
        >
          {[0.25, 0.5, 0.75].map((line) => (
            <line
              key={line}
              x1="0"
              x2={WIDTH}
              y1={HEIGHT * line}
              y2={HEIGHT * line}
              className="stroke-border"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {previous && (
            <path
              d={path(previous)}
              fill="none"
              className="stroke-muted-foreground/60"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>
        <div ref={lineRef} className="absolute inset-0">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            preserveAspectRatio="none"
            className="size-full overflow-visible"
          >
            {last >= 0 && (
              <path
                d={path(current)}
                fill="none"
                className="stroke-foreground"
                strokeWidth="2.25"
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            )}
          </svg>
        </div>
        {last >= 0 && (
          <div
            ref={riderRef}
            className="pointer-events-none absolute inset-0 transition-transform duration-200 ease-out motion-reduce:transition-none"
            style={{ transform: spot(at) }}
          >
            {/* O pé do raio fica em 36% da largura e no fim da altura. */}
            <div
              ref={tiltRef}
              className="absolute -top-[42px] -left-4 origin-[36%_96%]"
            >
              <VetraMascot
                pose={happy && !riding && picked === null ? 'happy' : undefined}
                className="block size-11"
              />
            </div>
          </div>
        )}
      </div>
      <div className="mt-2 flex justify-between gap-2 text-[11px] text-muted-foreground tabular-nums">
        <span>dia 1</span>
        {picked !== null && (
          <span className="font-medium text-foreground">
            até o dia {picked + 1}:{' '}
            <Private>{money((current[picked] ?? 0).toFixed(2))}</Private>
          </span>
        )}
        <span>dia {days}</span>
      </div>
    </>
  );
}
