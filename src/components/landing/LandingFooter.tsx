import { footerLinks } from "../../data/landing";

export function LandingFooter() {
  return (
    <footer className="bg-landing-bgDeep px-6 py-16 md:px-12">
      <div className="mx-auto max-w-[90rem]">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="font-[PlayfairDisplay] text-2xl text-white">Vestra</p>
            <p className="mt-4 max-w-xs text-base leading-7 text-white/50">
              Modern access to trusted fixed-income investments for the new
              generation of professionals.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/35">
                  {title}
                </p>
                <ul className="mt-5 space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        className="text-sm text-white/60 transition-colors duration-200 hover:text-white"
                        href="#"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-white/40 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Vestra Financial Technologies. All
            rights reserved.
          </p>
          <p>SEC Regulated · NDIC Insured</p>
        </div>
      </div>
    </footer>
  );
}
