'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { AppHeader } from '@/components/app-header';
import {
  BackSkeleton,
  BankSkeleton,
  BenefitsSkeleton,
  ChartsSkeleton,
  CoverageSkeleton,
  HomeSkeleton,
  InstallmentsSkeleton,
  InvoicesSkeleton,
  NotificationsSkeleton,
  PrivacySkeleton,
  RecapSkeleton,
  ReviewSkeleton,
  SettingsSkeleton,
  SimulatorSkeleton,
  TermsSkeleton,
  Text,
  VaultsSkeleton,
} from '@/components/screen-skeletons';
import { Skeleton, SkeletonText } from '@/components/ui/skeleton';
import { isActiveSection } from '@/lib/app-sections';

/* O esqueleto da tela que está chegando (app/loading.tsx): a barra do topo de
   verdade e os blocos no formato da página, enquanto ela baixa. Some quando a
   tela fica pronta; voltar a uma tela já vista não passa por aqui (as telas
   ficam montadas, cacheComponents). */

/** Gastos (expense-ledger.tsx), bloco a bloco: voltar, título e "Novo", o
 * cartão do mês, busca, situação, cartões e a lista por dia. */
function LedgerSkeleton() {
  const row = (key: number) => (
    <div key={key} className="flex items-center gap-3.5 px-2 py-3">
      <Skeleton className="size-9 shrink-0 rounded-[10px]" />
      <div className="min-w-0 flex-1">
        <Skeleton className="h-3.5 w-36 max-w-full" />
        <Skeleton className="mt-1.5 h-3 w-24 max-w-full" />
      </div>
      <Skeleton className="h-3.5 w-16 shrink-0" />
    </div>
  );
  return (
    <>
      <div className="app-container pt-3">
        <BackSkeleton />
      </div>
      <div
        aria-busy="true"
        aria-label="Carregando"
        className="app-container py-6 md:py-9"
      >
        <div className="mx-auto max-w-3xl lg:max-w-none">
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <SkeletonText className="text-[11px]" widths={['w-14']} />
              <SkeletonText
                className="mt-1 text-2xl md:text-3xl"
                widths={['w-36 md:w-44']}
              />
            </div>
            <div className="flex shrink-0 gap-2">
              <Skeleton className="h-8 w-24 rounded-full" />
              <Skeleton className="h-8 w-[4.75rem] rounded-full bg-foreground/15" />
            </div>
          </div>
          <div className="lg:mt-6 lg:grid lg:grid-cols-[22rem_minmax(0,1fr)] lg:items-start lg:gap-x-8 lg:gap-y-6 xl:grid-cols-[24rem_minmax(0,1fr)]">
            <div className="lg:col-start-1">
              <section className="mt-6 rounded-3xl border bg-card p-5 md:p-6 lg:mt-0">
                <Text line="h-4" width="w-28" />
                <Text line="mt-1 h-10" bar="h-9" width="w-48" />
                <Text line="mt-1 h-4" width="w-36" />
                <Skeleton className="mt-5 h-2 w-full rounded-full" />
                <div className="mt-5 grid grid-cols-3 gap-3 border-t pt-4">
                  {['w-12', 'w-8', 'w-7'].map((label, index) => (
                    <div key={label}>
                      <SkeletonText className="text-[11px]" widths={[label]} />
                      <Text
                        line="mt-0.5 h-5"
                        bar="h-3.5"
                        width={index ? 'w-16' : 'w-6'}
                      />
                      {index === 2 && (
                        <Text line="h-4" bar="h-2.5" width="w-16" />
                      )}
                    </div>
                  ))}
                </div>
              </section>
              <div className="mt-6 flex flex-col gap-4">
                <Skeleton className="h-11 rounded-full" />
                <div className="grid h-11 grid-cols-4 rounded-full bg-muted/70 p-1">
                  <Skeleton className="rounded-full bg-foreground/15" />
                </div>
                <div className="rounded-3xl border bg-card p-1">
                  {[0, 1, 2, 3, 4].map((index) => (
                    <div
                      key={index}
                      className="flex h-11 items-center gap-3 px-3"
                    >
                      <Skeleton className="size-6 rounded-full" />
                      <Skeleton className="h-3.5 w-32" />
                    </div>
                  ))}
                </div>
                <div>
                  <SkeletonText
                    className="mb-2 px-1 text-xs"
                    widths={['w-12']}
                  />
                  <div className="-mr-4 flex gap-2 overflow-x-clip pb-1 md:-mr-8 lg:mr-0">
                    {['w-[66px]', 'w-[94px]', 'w-[121px]', 'w-32'].map(
                      (width, index) => (
                        <Skeleton
                          key={width}
                          className={`h-10 shrink-0 rounded-full ${width} ${index ? '' : 'bg-foreground/15'}`}
                        />
                      ),
                    )}
                  </div>
                </div>
                <div>
                  <SkeletonText
                    className="mb-2 px-1 text-xs"
                    widths={['w-16']}
                  />
                  <Skeleton className="h-11 rounded-full" />
                </div>
              </div>
            </div>
            <div className="mt-6 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0">
              <div className="flex items-baseline justify-between gap-3 px-1">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-28" />
              </div>
              <div className="mt-2 rounded-3xl border bg-card px-3 pb-2 md:px-4">
                <Skeleton className="mx-2 mt-4 mb-1 h-2.5 w-12" />
                <div className="divide-y divide-border/50">
                  {[0, 1, 2].map(row)}
                </div>
                <Skeleton className="mx-2 mt-4 mb-1 h-2.5 w-14" />
                <div className="divide-y divide-border/50">
                  {[3, 4, 5].map(row)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/** Resumo/calendário (period-summary-view.tsx), bloco a bloco: voltar e
 * "Hoje", o cartão do dia, o calendário com a grade e a legenda, a coluna do
 * dia e dos próximos, e o cartão das listas do mês. */
function SummarySkeleton() {
  // Um mês com pontos em alguns dias, como num calendário de verdade.
  const dots = [2, 6, 9, 13, 17, 20, 24, 27, 30];
  const pair = (label: string, value: string) => (
    <div>
      <Text line="h-4" width={label} />
      <Text line="mt-0.5 h-5" bar="h-3.5" width={value} />
    </div>
  );
  const line = (key: number) => (
    <div key={key} className="flex items-center gap-3 px-1 py-1.5">
      <Skeleton className="h-3 w-9 shrink-0" />
      <Skeleton className="size-2 shrink-0 rounded-full" />
      <Skeleton className="h-3.5 flex-1" />
      <Skeleton className="h-3.5 w-14 shrink-0" />
    </div>
  );
  return (
    <div
      aria-busy="true"
      aria-label="Carregando"
      className="app-container mx-auto max-w-5xl py-6 md:py-9"
    >
      <div className="flex items-center justify-between gap-3">
        <BackSkeleton />
        <Skeleton className="h-10 w-20 rounded-full" />
      </div>

      {/* Cartão do dia: título, pílula, setas, valor e os dois números. */}
      <section className="mt-5 rounded-3xl border bg-card p-5 md:p-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Text line="h-7" bar="h-5" width="w-44" />
            <Skeleton className="mt-2 h-8 w-28 rounded-full" />
          </div>
          <div className="flex gap-1">
            <Skeleton className="size-9 rounded-full" />
            <Skeleton className="size-9 rounded-full" />
          </div>
        </div>
        <Text line="mt-4 h-4" width="w-24" />
        <Text line="mt-1 h-10 md:h-12" bar="h-9" width="w-44" />
        <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-2 sm:gap-6">
          {['w-28', 'w-20'].map((label) => (
            <div key={label}>
              <SkeletonText className="text-xs" widths={[label]} />
              <Text line="mt-1 h-7" bar="h-4" width="w-24" />
              <Text line="mt-0.5 h-4" width="w-40" />
            </div>
          ))}
        </div>
      </section>

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
        {/* Calendário: mês e setas, dias da semana, a grade e a legenda. */}
        <section className="min-w-0 rounded-3xl border bg-card p-3 sm:p-4 lg:col-start-1 lg:row-start-1">
          <div className="mb-3 flex items-center gap-2 px-1 pt-1">
            <Text line="h-7" bar="h-5" width="w-36" />
            <div className="ml-auto flex gap-1">
              <Skeleton className="size-9 rounded-full" />
              <Skeleton className="size-9 rounded-full" />
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {[0, 1, 2, 3, 4, 5, 6].map((key) => (
              <SkeletonText
                key={key}
                className="grid justify-items-center py-1.5 text-[11px]"
                widths={['w-6']}
              />
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            {Array.from({ length: 30 }, (_, index) => (
              <div
                key={index}
                className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl bg-muted/30"
              >
                <Skeleton className="h-3 w-4" />
                <span className="flex h-2 gap-0.5">
                  {dots.includes(index) && (
                    <Skeleton className="size-2 rounded-full" />
                  )}
                  {index % 9 === 6 && (
                    <Skeleton className="size-2 rounded-full" />
                  )}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 px-1">
            {[
              'w-[76px]',
              'w-[103px]',
              'w-[107px]',
              'w-[105px]',
              'w-[93px]',
              'w-[85px]',
              'w-[117px]',
              'w-[82px]',
            ].map((width, index) => (
              <Skeleton key={index} className={`h-7 rounded-full ${width}`} />
            ))}
            <Skeleton className="ml-auto h-7 w-28 rounded-full" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t px-1 pt-4 sm:grid-cols-3">
            {pair('w-28', 'w-20')}
            {pair('w-20', 'w-24')}
            <div className="col-span-2 sm:col-span-1">
              {pair('w-36', 'w-20')}
            </div>
          </div>
        </section>

        {/* Coluna do dia: o valor do dia, os lançamentos e os próximos. */}
        <div className="min-w-0 space-y-4 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <section className="rounded-3xl border bg-card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Text line="h-4" width="w-24" />
                <Text line="mt-1 h-7" bar="h-5" width="w-28" />
              </div>
              <div className="flex flex-col items-end">
                <Skeleton className="h-7 w-32 rounded-full" />
                <Text line="mt-0.5 h-4" bar="h-2.5" width="w-14" />
              </div>
            </div>
            <Skeleton className="mt-3 h-2 w-full rounded-full" />
            <Text line="mt-2 h-4" width="w-48" />
            {/* O aviso de "provisório", que o dia de hoje sempre tem. */}
            <Skeleton className="mt-3 h-[82px] rounded-xl" />
          </section>
          <section className="rounded-3xl border bg-card px-3 py-1 md:px-4">
            {[0, 1, 2].map((key) => (
              <div
                key={key}
                className="flex items-center gap-3.5 border-b border-border/50 py-3 last:border-0"
              >
                <Skeleton className="size-9 shrink-0 rounded-[10px]" />
                <div className="min-w-0 flex-1">
                  <Skeleton className="h-3.5 w-32 max-w-full" />
                  <Skeleton className="mt-1.5 h-3 w-24 max-w-full" />
                </div>
                <Skeleton className="h-4 w-16 shrink-0" />
              </div>
            ))}
          </section>
          <section className="rounded-3xl border bg-card p-5">
            <Skeleton className="h-4 w-36" />
            <div className="mt-3 space-y-2">{[0, 1, 2, 3].map(line)}</div>
          </section>
        </div>

        {/* Listas do mês: os quatro chips e as barras por categoria. */}
        <section className="min-w-0 rounded-3xl border bg-card p-4 lg:col-start-1 lg:row-start-2">
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-8 w-24 rounded-full" />
            <Skeleton className="h-8 w-20 rounded-full" />
            <Skeleton className="h-8 w-32 rounded-full" />
            <Skeleton className="h-8 w-20 rounded-full" />
          </div>
          <Skeleton className="mt-4 h-4 w-40" />
          <div className="mt-4 space-y-4">
            {['w-full', 'w-3/4', 'w-1/2', 'w-1/3'].map((width) => (
              <div key={width}>
                <div className="flex justify-between gap-3">
                  <Skeleton className="h-3.5 w-28" />
                  <Skeleton className="h-3.5 w-16" />
                </div>
                <Skeleton className={`mt-2 h-1.5 rounded-full ${width}`} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/** Assinaturas (subscriptions-center.tsx), bloco a bloco: o mês com o anel, a
 * reserva por cartão, os dias de cobrança, os filtros e os cartões da grade.
 */
function SubscriptionsSkeleton() {
  const amount = (key: string) => (
    <div key={key}>
      <Skeleton className="my-0.5 h-3 w-16" />
      <Skeleton className="mt-2 mb-1 h-5 w-28 max-w-full" />
    </div>
  );
  const total = (label: string) => (
    <div>
      <SkeletonText className="text-xs" widths={[label]} />
      <Skeleton className="mt-2 h-3.5 w-20" />
    </div>
  );
  return (
    <div
      aria-busy="true"
      aria-label="Carregando"
      className="app-container space-y-6 py-7 md:py-10"
    >
      <BackSkeleton />
      <section className="flex items-end justify-between gap-4">
        <div>
          <SkeletonText className="text-xs" widths={['w-52']} />
          <SkeletonText
            className="mt-2 text-3xl md:text-4xl"
            widths={['w-44 md:w-52']}
          />
        </div>
        <Skeleton className="h-11 w-[5.5rem] rounded-full sm:w-40" />
      </section>

      <section className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="rounded-3xl border bg-card p-5 shadow-sm md:p-6">
          <Skeleton className="my-0.5 h-4 w-20" />
          <div className="mt-4 flex items-center gap-5 md:gap-7">
            {/* O anel, com a mesma espessura do de verdade. */}
            <div className="grid size-32 shrink-0 place-items-center md:size-36">
              <Skeleton className="col-start-1 row-start-1 size-[7.6rem] rounded-full [mask:radial-gradient(closest-side,transparent_calc(100%-0.67rem),#000_calc(100%-0.62rem))] md:size-[8.55rem]" />
              <div className="col-start-1 row-start-1 grid justify-items-center gap-2">
                <Skeleton className="h-7 w-10" />
                <Skeleton className="h-2.5 w-8" />
              </div>
            </div>
            <div className="min-w-0 flex-1 space-y-4">
              {['paid', 'pending'].map(amount)}
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 border-t pt-4">
            {total('w-28')}
            {total('w-20')}
          </div>
          <Skeleton className="mt-3 mb-1 h-2.5 w-64 max-w-full" />
        </div>

        <div className="rounded-3xl border bg-card p-5 shadow-sm md:p-6">
          <SkeletonText className="text-sm" widths={['w-52']} />
          <Skeleton className="mt-5 h-7 w-36" />
          <Skeleton className="mt-2 h-3 w-48 max-w-full" />
          <div className="mt-4 space-y-2.5">
            {['w-20', 'w-28'].map((width) => (
              <div key={width} className="flex items-center gap-3">
                <Skeleton className="size-9 shrink-0 rounded-[10px]" />
                <div className="min-w-0 flex-1">
                  <Skeleton className={`h-3.5 ${width}`} />
                  <Skeleton className="mt-1.5 h-3 w-36 max-w-full" />
                </div>
                <Skeleton className="h-4 w-16 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <SkeletonText className="text-sm" widths={['w-32']} />
        {/* Passa da margem como a faixa de verdade. */}
        <div className="-mr-4 md:-mr-8 mt-2 flex gap-2 overflow-x-clip py-1">
          {[0, 1, 2, 3, 4, 5].map((key) => (
            <div
              key={key}
              className="flex h-20 w-16 shrink-0 flex-col items-center justify-center gap-2 rounded-3xl border bg-card"
            >
              <Skeleton className="h-2.5 w-6" />
              <Skeleton className="h-4 w-7" />
              <Skeleton className="size-3.5 rounded-full" />
            </div>
          ))}
        </div>
        <Skeleton className="mt-3 mb-1 h-2.5 w-32" />
      </section>

      <section className="space-y-4">
        <div className="flex gap-2 overflow-x-clip py-1">
          {['w-[5.5rem]', 'w-[5.75rem]', 'w-[5.5rem]'].map((width, index) => (
            <Skeleton
              key={index}
              className={`h-11 shrink-0 rounded-full ${width} ${index ? '' : 'bg-foreground/15'}`}
            />
          ))}
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {['w-28', 'w-20', 'w-24', 'w-32', 'w-20', 'w-28'].map(
            (width, index) => (
              <div key={index} className="rounded-3xl border bg-card">
                <div className="flex items-center gap-3.5 p-4">
                  <Skeleton className="size-9 shrink-0 rounded-[10px]" />
                  <div className="min-w-0 flex-1">
                    <div className="flex h-[1.4rem] items-center justify-between gap-3">
                      <Skeleton className={`h-4 ${width}`} />
                      <Skeleton className="h-4 w-16 shrink-0" />
                    </div>
                    <Skeleton className="mt-1 h-3 w-16" />
                    <Skeleton className="mt-2.5 h-3 w-44 max-w-full" />
                  </div>
                </div>
                <div className="grid h-[2.8rem] grid-cols-4 items-center justify-items-center border-t">
                  {[0, 1, 2, 3].map((key) => (
                    <Skeleton key={key} className="h-3 w-12" />
                  ))}
                </div>
              </div>
            ),
          )}
        </div>
      </section>
    </div>
  );
}

export function RouteSkeleton() {
  const pathname = usePathname();
  const Screen = SCREENS.find(([href]) => isActiveSection(pathname, href))?.[1];
  // A janela guarda a rolagem da tela anterior: sem trava, o esqueleto
  // aparecia pela metade, com a barra do topo no meio, e ainda deslizava
  // (08/12/2026). Enquanto ele está na tela, a página não rola.
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, []);
  return (
    <main className="fixed inset-0 z-20 touch-none overflow-hidden overscroll-none bg-background text-foreground">
      {!BARE.some((href) => isActiveSection(pathname, href)) && (
        <AppHeader
          stillMark
          onRefresh={() => window.location.reload()}
          // Só a home tem o "+": sem ele aqui, os botões andavam de lugar.
          onAdd={pathname === '/' ? () => undefined : undefined}
        />
      )}
      {Screen && <Screen />}
    </main>
  );
}

/** O corpo de cada tela; a que não estiver aqui fica só com a barra do topo. */
const SCREENS: [string, () => React.ReactNode][] = [
  ['/', HomeSkeleton],
  ['/financeiro', LedgerSkeleton],
  ['/faturas', InvoicesSkeleton],
  ['/cofrinhos', VaultsSkeleton],
  ['/resumo', SummarySkeleton],
  ['/calendario', SummarySkeleton],
  ['/assinaturas', SubscriptionsSkeleton],
  ['/parcelamentos', InstallmentsSkeleton],
  ['/graficos', ChartsSkeleton],
  ['/cobertura', CoverageSkeleton],
  ['/bancos', BankSkeleton],
  ['/beneficios', BenefitsSkeleton],
  ['/configuracoes', SettingsSkeleton],
  ['/notificacoes', NotificationsSkeleton],
  ['/retrospectiva', RecapSkeleton],
  ['/revisao', ReviewSkeleton],
  ['/simulador', SimulatorSkeleton],
  ['/privacidade', PrivacySkeleton],
  ['/termos', TermsSkeleton],
];
/** Telas sem a barra do topo do app. */
const BARE = ['/auth', '/desbloquear', '/offline', '/privacidade', '/termos'];
