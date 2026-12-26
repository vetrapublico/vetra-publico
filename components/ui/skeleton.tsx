'use client';

import { cn } from '@/lib/utils';

/* O brilho (`.vetra-skeleton`, app/globals.css) passa pela tela como uma onda
   só, de cima para baixo e da esquerda para a direita: cada bloco começa um
   pouco depois conforme o lugar dele, sempre no mesmo relógio, então um
   esqueleto que aparece mais tarde entra no compasso dos outros. */
const PERIOD_MS = 1800;
const DOWN_MS = 480;
const ACROSS_MS = 220;

let waiting = new Set<HTMLElement>();

/** Mede todos juntos e só depois escreve, para não refazer o layout por bloco. */
function placeInWave() {
  const nodes = [...waiting];
  waiting = new Set();
  const clock = performance.now() % PERIOD_MS;
  const delays = nodes.map((node) => {
    const { left, top } = node.getBoundingClientRect();
    return (
      (top / window.innerHeight) * DOWN_MS +
      (left / window.innerWidth) * ACROSS_MS -
      clock
    );
  });
  nodes.forEach((node, index) =>
    node.style.setProperty(
      '--skeleton-delay',
      `${Math.round(delays[index])}ms`,
    ),
  );
}

function joinWave(node: HTMLDivElement | null) {
  if (!node) return;
  if (!waiting.size) requestAnimationFrame(placeInWave);
  waiting.add(node);
}

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      ref={joinWave}
      data-slot="skeleton"
      className={cn('vetra-skeleton rounded-md bg-foreground/8', className)}
      {...props}
    />
  );
}

/** O lugar de um texto: uma barra por linha, com a altura exata da linha.
 * `className` leva o tamanho de letra e as margens do texto de verdade;
 * `widths`, a largura de cada linha. */
function SkeletonText({
  className,
  widths,
}: {
  className?: string;
  widths: string[];
}) {
  return (
    <div className={cn('min-w-0', className)}>
      {widths.map((width, index) => (
        <div
          key={index}
          className={cn('flex h-[1lh] max-w-full items-center', width)}
        >
          <Skeleton className="h-[0.72em] w-full rounded-[0.3em]" />
        </div>
      ))}
    </div>
  );
}

export { Skeleton, SkeletonText };
