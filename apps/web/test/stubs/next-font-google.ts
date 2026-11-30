// `next/font/google` is compiled away by Next's build; under Vitest every font loader returns a fixed stand-in.
interface FontStub {
  className: string;
  variable: string;
  style: { fontFamily: string };
}

const loader = (family: string) => (): FontStub => ({
  className: `font-${family}`,
  variable: `--font-${family}`,
  style: { fontFamily: `'${family}', system-ui` },
});

export const Instrument_Sans = loader('Instrument Sans');
export const DM_Mono = loader('DM Mono');
export const Inter = loader('Inter');
export const Bricolage_Grotesque = loader('Bricolage Grotesque');
