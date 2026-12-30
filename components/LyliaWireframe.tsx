// Wireframe artwork ported from the user-provided Reveal prototype.
export default function LyliaWireframe({ device, className }: { device: "desktop" | "mobile"; className: string }) {
  if (device === "mobile") return (
<svg className={className} viewBox="0 0 390 844" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<defs><pattern id="dots1" patternUnits="userSpaceOnUse" width="16" height="16"><circle cx="2" cy="2" r="0.8" fill="#28736f" fillOpacity=".23"/></pattern></defs>
<rect width="100%" height="100%" fill="#e8f0e9"/><rect width="100%" height="100%" fill="url(#dots1)"/>
<g stroke="#28736f" strokeWidth="1.1" fill="none">
<path d="M0 0 390 844M390 0 0 844M16 0V844M374 0V844" strokeOpacity=".32"/>
<rect x="25" y="19" width="77" height="26"/><path d="M338 22h28m-28 10h28m-28 10h28M0 64H390"/>
<path d="M195 0V844" strokeDasharray="6 6" strokeOpacity=".4"/>
<rect x="55" y="481" width="280" height="50" fill="#28736f" fillOpacity=".12"/><rect x="55" y="547" width="280" height="50"/>
<path d="M15 254h360m-360 150h360M15 506H375M15 572H375" strokeDasharray="5 5" strokeOpacity=".55"/>
<g textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11" fill="#23534e" stroke="none" letterSpacing="2"><text x="195" y="258">SPECIALTY COFFEE · AL JUBAIL</text>
<text x="195" y="511" fontWeight="700">EXPLORE THE MENU</text>
<text x="195" y="577" fontWeight="700">DISCOVER LYLIA</text></g>
<g fontFamily="var(--font-display)" textAnchor="middle" fontSize="29" fontStyle="italic" fill="#23534e" stroke="none"><text x="195" y="314">A little pause.</text><text x="195" y="349">A better cup.</text></g>
<path d="M35 382H355M56 409H334" strokeWidth="6"/>
<path d="M195 786v15M187 794l8 8 8-8"/><rect x="264" y="775" width="107" height="44" rx="22"/>
</g></svg>
  );
  return (
<svg className={className} viewBox="0 0 1440 900" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
<defs><pattern id="dots0" patternUnits="userSpaceOnUse" width="27" height="27"><circle cx="2" cy="2" r="1.8" fill="#28736f" fillOpacity=".23"/></pattern></defs>
<rect width="100%" height="100%" fill="#e8f0e9"/><rect width="100%" height="100%" fill="url(#dots0)"/>
<g stroke="#28736f" strokeWidth="2" fill="none">

<path d="M0 0 1440 900M1440 0 0 900M50 0V900M1390 0V900" strokeOpacity=".33"/>
<rect x="49" y="34" width="103" height="29"/>
<path d="M720 0V900M0 290H1440M0 594H1440M490 220V711M951 220V711" strokeDasharray="10 10" strokeOpacity=".5"/>
<path d="M0 95H1440"/><path d="M889 48H965M995 48H1059M1089 48H1125M1155 48H1205M1236 48H1266" strokeWidth="8"/>
<rect x="1290" y="22" width="102" height="50"/><rect x="489" y="567" width="237" height="53" fill="#28736f" fillOpacity=".12"/>
<rect x="745" y="567" width="206" height="53"/>
<g textAnchor="middle" fontFamily="var(--font-sans)" fontSize="16" fill="#23534e" stroke="none" letterSpacing="2"><text x="719" y="296">SPECIALTY COFFEE · AL JUBAIL</text>
<text x="607" y="599">EXPLORE THE MENU</text>
<text x="848" y="599">DISCOVER LYLIA</text></g>
<g fontFamily="var(--font-display)" textAnchor="middle" fontSize="54" fontStyle="italic" fill="#23534e" stroke="none"><text x="720" y="380">A little pause.</text><text x="720" y="452">A better cup.</text></g>
<path d="M418 496H1023M682 523H759" strokeWidth="8"/>
<path d="M720 840V858M709 848l11 11 11-11"/><rect x="1280" y="831" width="127" height="36" rx="18"/>
</g></svg>
  );
}
