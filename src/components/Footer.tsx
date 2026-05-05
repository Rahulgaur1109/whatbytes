import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto w-full bg-[#0b2f6f] text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-8 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-3 text-sm">
          <span className="text-white">Filters</span>
          <span className="text-white/70">All</span>
          <span className="text-white/70">Electronics</span>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <span className="text-white">About Us</span>
          <span className="text-white/70">About Us</span>
          <span className="text-white/70">Contact</span>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <span className="text-white">Follow Us</span>
          <div className="flex items-center gap-3 text-white/80">
            {["facebook", "twitter", "instagram"].map((platform) => (
              <Link
                key={platform}
                href="#"
                aria-label={platform}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10"
              >
                <img
                  src={`/assets/icons/${platform}.svg`}
                  alt=""
                  className="h-4 w-4"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl px-6 pb-6 text-xs text-white/70">
        © 2024 American
      </div>
    </footer>
  );
}
