export default function ServiceIllustration({ kind }: { kind: 0 | 1 | 2 }) {
  const patternId = `service-dots-${kind}`;
  return (
    <svg viewBox="0 0 520 420" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <defs><pattern id={patternId} width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="var(--color-deep)" opacity=".36" /></pattern></defs>
      <rect width="520" height="420" fill="var(--color-warm-paper)" />
      <path d="M0 420 520 288v132Z" fill="var(--color-paper-shadow)" />
      {kind === 0 && <>
        <path d="M71 49h350v297H71z" fill="var(--color-ivory)" stroke="var(--color-deep)" strokeWidth="2" />
        <path d="M71 49h350v39H71z" fill="var(--color-deep)" />
        <circle cx="94" cy="68" r="4" fill="var(--color-gold)" /><circle cx="109" cy="68" r="4" fill="var(--color-warm-paper)" />
        <path d="M105 127h149M105 147h115" stroke="var(--color-deep)" strokeWidth="7" strokeLinecap="square" />
        <path d="M105 183h168M105 198h145M105 213h166" stroke="var(--color-deep)" strokeOpacity=".45" strokeWidth="3" />
        <path d="M105 256h93v35h-93z" fill="var(--color-teal)" />
        <path d="M291 110h99v181h-99z" fill="var(--color-teal)" />
        <path d="M291 110 390 210v81h-99z" fill={`url(#${patternId})`} />
        <path d="M323 291v55h98v-55" fill="var(--color-gold)" stroke="var(--color-deep)" strokeWidth="2" />
        <path d="M323 291h98l-25 55h-98z" fill="var(--color-ivory)" stroke="var(--color-deep)" strokeWidth="2" />
        <path d="M381 102h18v18M93 281H77v-18" fill="none" stroke="var(--color-gold)" strokeWidth="5" />
      </>}
      {kind === 1 && <>
        <path d="M62 76h294v239H62z" fill="var(--color-ivory)" stroke="var(--color-deep)" strokeWidth="2" />
        <path d="M62 76h294v37H62z" fill="var(--color-deep)" />
        <path d="M91 145h105v118H91z" fill="var(--color-teal)" />
        <path d="M109 163h67M109 180h45M109 205h67M109 223h57" stroke="var(--color-ivory)" strokeWidth="3" />
        <path d="M216 148h105M216 177h105M216 206h105M216 235h85" stroke="var(--color-deep)" strokeOpacity=".55" strokeWidth="3" />
        <path d="M250 119h202v223H250z" fill="var(--color-warm-paper)" stroke="var(--color-deep)" strokeWidth="2" />
        <path d="M250 119h202v32H250z" fill="var(--color-deep)" />
        <path d="M273 177h71v70h-71z" fill={`url(#${patternId})`} />
        <path d="M356 177h72v70h-72z" fill="var(--color-teal)" />
        <path d="M273 267h155M273 286h139M273 305h155" stroke="var(--color-deep)" strokeOpacity=".55" strokeWidth="3" />
        <path d="M243 164h14M243 194h14M243 224h14" stroke="var(--color-gold)" strokeWidth="4" />
        <path d="M434 109h18v18" fill="none" stroke="var(--color-gold)" strokeWidth="5" />
      </>}
      {kind === 2 && <>
        <path d="M86 52h296v316H86z" fill="var(--color-ivory)" stroke="var(--color-deep)" strokeWidth="2" />
        <path d="M86 52h296v41H86z" fill="var(--color-deep)" />
        <path d="M112 126h125M112 145h87" stroke="var(--color-deep)" strokeWidth="7" />
        {[190,235,280].map((y, i) => <g key={y}><rect x="113" y={y} width="21" height="21" fill={i === 2 ? "var(--color-ivory)" : "var(--color-teal)"} stroke="var(--color-deep)" strokeWidth="2" /><path d={`m119 ${y+10} 5 5 11-13`} fill="none" stroke={i === 2 ? "var(--color-deep)" : "var(--color-ivory)"} strokeWidth="2" /><path d={`M151 ${y+7}h181M151 ${y+17}h139`} stroke="var(--color-deep)" strokeOpacity=".55" strokeWidth="3" /></g>)}
        <path d="M365 176h79v146h-79z" fill="var(--color-teal)" stroke="var(--color-deep)" strokeWidth="2" />
        <path d="M365 176h79v146h-79z" fill={`url(#${patternId})`} />
        <path d="M354 167h18v18M103 321H85v-18" fill="none" stroke="var(--color-gold)" strokeWidth="5" />
      </>}
    </svg>
  );
}
