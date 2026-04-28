import { ButtonFocus } from "./ButtonFocus";
import { LogoIcon } from "./LogoIcon";

export function Navbar() {
  return (
    <nav className="absolute left-0 right-0 top-0 z-20 px-6 py-5">
      <div className="mx-auto flex max-w-[88rem] items-center justify-between">
        <a
          className="flex min-h-10 items-center gap-3 text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          href="#"
          aria-label="VESTRA home"
        >
          <LogoIcon className="h-7 w-7" />
          <span className="text-2xl font-medium tracking-tight">VESTRA</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {["Protocol", "Security", "Yields", "Governance", "Docs"].map(
            (item) => (
              <a
                className="min-h-10 content-center text-base font-medium text-gray-700 transition-colors duration-200 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                href={`#${item.toLowerCase()}`}
                key={item}
              >
                {item}
              </a>
            ),
          )}
        </div>

        <ButtonFocus className="min-h-10 rounded-full bg-black px-7 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-gray-800 md:text-base">
          Connect Wallet
        </ButtonFocus>
      </div>
    </nav>
  );
}
