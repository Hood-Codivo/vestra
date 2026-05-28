import { ArrowUpRight, Mail } from "lucide-react";
import { LogoIcon } from "./LogoIcon";

const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Protocol", href: "#protocol" },
      { label: "Flow", href: "#flow" },
      { label: "Yields", href: "#yields" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Security", href: "#security" },
      { label: "Governance", href: "#governance" },
      { label: "Docs", href: "#docs" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-white px-6 pb-6 pt-10 text-black">
      <div className="mx-auto max-w-[88rem] overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-sm">
        <div className="grid gap-12 px-6 py-12 md:grid-cols-[1.25fr_0.75fr] md:px-10 lg:px-12 lg:py-14">
          <div>
            <a
              aria-label="VESTRA home"
              className="inline-flex min-h-10 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              href="#"
            >
              <LogoIcon className="h-8 w-8" />
              <span className="text-2xl font-medium tracking-tight">
                VESTRA
              </span>
            </a>

            <h2 className="mt-10 max-w-3xl text-4xl font-medium leading-tight tracking-tight md:text-6xl">
              Sovereign yield infrastructure for disciplined capital.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-black/62">
              VESTRA connects NGN deposits, licensed T-Bill access, Hedera
              receipts, and maturity-based settlement into one auditable vault
              experience.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-black/42">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a
                        className="inline-flex min-h-10 items-center text-base font-medium text-black/72 transition-colors duration-200 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                        href={link.href}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-black/10 px-6 py-6 md:px-10 lg:px-12">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <p className="text-sm leading-6 text-black/48">
              © {new Date().getFullYear()} VESTRA. Built for compliant
              sovereign yield access.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-black/14 px-5 text-sm font-semibold text-black transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                href="mailto:hello@vestra.finance"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                Contact
              </a>
              <a
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-black px-5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                href="#protocol"
              >
                Explore protocol
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
