import { Container } from "@/components/ui/Container";
import { primaryNavigation } from "./navigation";
import { Wordmark } from "./Wordmark";

export const SiteHeader = () => (
  <header className="border-line bg-ink/80 fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md">
    <a
      href="#main"
      className="bg-fg text-ink sr-only rounded-md px-4 py-2 focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
    >
      Skip to content
    </a>
    <Container className="flex h-16 items-center justify-between gap-6">
      <a href="#top" aria-label="FLUIDCAR, back to top" className="-mx-2 rounded-md px-2 py-2">
        <Wordmark />
      </a>

      <nav aria-label="Primary" className="hidden lg:block">
        <ul className="flex items-center gap-1">
          {primaryNavigation.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-fg-muted hover:text-fg rounded-full px-3.5 py-2 text-sm transition-colors duration-200"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        <a
          href="#contact"
          className="border-line-strong text-fg hidden min-h-10 items-center rounded-full border px-4 text-sm transition-colors duration-200 hover:bg-white/5 sm:inline-flex"
        >
          Contact
        </a>

        {/* Mobile navigation: native disclosure, works without JavaScript. */}
        <details className="group relative lg:hidden">
          <summary className="border-line-strong flex size-10 cursor-pointer list-none items-center justify-center rounded-full border [&::-webkit-details-marker]:hidden">
            <span className="sr-only">Open menu</span>
            <span aria-hidden className="flex w-4 flex-col gap-1.5">
              <span className="bg-fg h-px w-full transition-transform duration-200 group-open:translate-y-[3.5px] group-open:rotate-45" />
              <span className="bg-fg h-px w-full transition-transform duration-200 group-open:-translate-y-[3.5px] group-open:-rotate-45" />
            </span>
          </summary>
          <nav
            aria-label="Mobile"
            className="border-line-strong bg-graphite-900 absolute top-12 right-0 w-60 rounded-2xl border p-2 shadow-2xl shadow-black/50"
          >
            <ul>
              {[...primaryNavigation, { label: "Contact", href: "#contact" }].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-fg-muted hover:text-fg block rounded-xl px-4 py-3 text-sm hover:bg-white/5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </details>
      </div>
    </Container>
  </header>
);
