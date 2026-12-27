import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/**
 * O raio, personagem do Vetra. A imagem é só o corpo; os olhos são peças por
 * cima, para piscarem e olharem em volta. Tudo em CSS (`.vetra-mascot-*` no
 * globals.css), só com transform. `pose="happy"` troca os olhos pelo sorriso.
 */
export function VetraMascot({
  className,
  pose,
  ...props
}: ComponentProps<'span'> & { pose?: 'happy' }) {
  return (
    <span
      aria-hidden="true"
      data-pose={pose}
      className={cn(
        'vetra-mascot relative inline-block size-6 shrink-0',
        className,
      )}
      {...props}
    >
      <span className="vetra-mascot-art absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element -- já no tamanho certo. */}
        <img
          src="/logos/vetra-raio.webp"
          alt=""
          width={640}
          height={640}
          draggable={false}
          className="vetra-image vetra-mascot-body size-full object-contain"
        />
        <span className="vetra-mascot-eyes">
          <i />
          <i />
        </span>
        {/* Centrado nos olhos abertos: maior ou mais afastado, o rosto pula. */}
        <svg viewBox="0 0 100 100" className="vetra-mascot-smile">
          <path d="M33.6 42.2q4.5-7.6 9 0M50 42.2q4.5-7.6 9 0" />
        </svg>
      </span>
    </span>
  );
}
