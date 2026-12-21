const LOGO_SRC = '/assets/aistudio/oAwD4_1da354b4.jpg';

interface BitaLogoProps {
  inverted?: boolean;
}

export function BitaLogo({ inverted = false }: BitaLogoProps) {
  if (inverted) {
    return (
      <span className="inline-flex items-center justify-center bg-pure-white px-3 py-1 rounded-sm shrink-0 select-none overflow-hidden">
        <span className="block h-10 w-[84px] overflow-hidden">
          <img
            src={LOGO_SRC}
            alt="BITA Agency Logo"
            className="w-full h-full object-cover object-center"
          />
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center shrink-0 select-none h-10 sm:h-11 w-[84px] sm:w-[92px] overflow-hidden">
      <img
        src={LOGO_SRC}
        alt="BITA Agency Logo"
        className="w-full h-full object-cover object-center mix-blend-multiply"
      />
    </span>
  );
}
