import { PageContainer } from "./PageContainer";
import { PortfolioNavigation } from "./PortfolioNavigation";

export function PortfolioHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/95 backdrop-blur">
      <PageContainer className="flex min-h-[72px] items-center justify-between gap-6 max-md:min-h-0 max-md:flex-wrap max-md:gap-x-4 max-md:gap-y-1 max-md:py-3">
        <a
          className="inline-flex min-h-10 items-center font-[var(--font-mono)] text-[13px] font-bold tracking-[.04em]"
          href="#beranda"
        >
          MUHAMMAD AIDIL / PORTOFOLIO
        </a>
        <PortfolioNavigation />
      </PageContainer>
    </header>
  );
}

