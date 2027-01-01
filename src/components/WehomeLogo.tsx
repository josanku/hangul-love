import { useLang } from "@/lib/i18n";

/** Wehome's logo: 여행 살다 for Korean readers, K-LIVE for everyone else. Official files, one for light and one for dark. */
export default function WehomeLogo({ height }: { height: number }) {
  const l = useLang().lang === "ko" ? "ko" : "en";
  return (
    <picture key={l} style={{ display: "block" }}>
      <source media="(prefers-color-scheme: dark)" srcSet={`/wehome/logo-${l}-dark.svg`} />
      <img src={`/wehome/logo-${l}.svg`} alt={l === "ko" ? "위홈 여행 살다" : "Wehome K-LIVE"} width={Math.round(height * 4.58)} height={height} style={{ display: "block" }} />
    </picture>
  );
}
