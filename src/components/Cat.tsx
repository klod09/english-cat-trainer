type CatMood = 'read' | 'listen' | 'award' | 'cheer' | 'think' | 'write' | 'rest';

const accessories: Partial<Record<CatMood, { label: string }>> = {
  listen: { label: 'в наушниках' },
  award: { label: 'с наградой' },
  cheer: { label: 'радуется успеху' },
  think: {label:'размышляет'},write:{label:'с карандашом'},rest:{label:'отдыхает'},
};

/** Decorative character; illustration stays consistent between learning screens. */
export function Cat({ mood = 'read', className = '' }: { mood?: CatMood; className?: string }) {
  const accessory = accessories[mood];
  return (
    <div className={`cat ${className}`} data-mood={mood}>
      <img src="/cat.svg" alt={accessory ? `Рыжий кот Рыжик ${accessory.label}` : 'Рыжий кот Рыжик с книгой'} />
      {accessory && <svg className="cat-accessory" viewBox="0 0 360 360" aria-hidden="true">
        {mood==='listen'&&<g stroke="#275d67" strokeWidth="8" strokeLinecap="round" fill="none"><path d="M70 165V141C70 31 289 31 289 141V165"/><path stroke="#65a5ae" strokeWidth="12" d="M78 123C93 39 267 39 282 123"/><rect x="60" y="141" width="30" height="65" rx="13" fill="#408b96"/><rect x="272" y="141" width="30" height="65" rx="13" fill="#408b96"/><path d="M291 198Q295 239 241 237"/><circle cx="236" cy="237" r="8" fill="#275d67"/></g>}
        {mood==='award'&&<g stroke="#b77c22" strokeWidth="4" strokeLinejoin="round"><path d="M262 246H327L321 281Q295 313 269 281Z" fill="#ffd36d"/><path d="M262 251H249Q242 281 274 283M327 251H339Q347 281 314 283" fill="none"/><path d="M294 301V321M275 323H314" fill="none" strokeWidth="7"/><path d="M293 256L298 267L310 268L301 276L304 288L293 282L282 288L285 276L276 268L288 267Z" fill="#fff4b2"/><path d="M319 206L323 219L337 223L323 228L319 241L315 228L302 223L315 219Z" fill="#ffd66a" stroke="none"/></g>}
        {mood==='cheer'&&<g fill="#ffc55c" stroke="#ef9237" strokeWidth="3"><ellipse cx="133" cy="158" rx="29" ry="34" fill="#ffb456" stroke="none"/><ellipse cx="226" cy="158" rx="29" ry="34" fill="#ffb456" stroke="none"/><path d="M54 73L61 94L82 101L61 108L54 130L47 108L25 101L47 94Z"/><path d="M309 83L314 99L330 104L314 109L309 126L304 109L288 104L304 99Z"/><path d="M293 28L296 38L307 41L296 44L293 55L290 44L279 41L290 38Z"/><path d="M106 160Q132 136 159 160M199 160Q225 136 251 160" fill="none" stroke="#3a5830" strokeWidth="9" strokeLinecap="round"/></g>}
        {mood==='think'&&<g><path d="M251 50Q241 6 288 9Q337 11 330 49Q324 78 286 72L262 83L266 63Z" fill="#fff8e4" stroke="#b99b76" strokeWidth="3"/><path d="M279 29Q279 16 293 20Q308 25 296 36L290 41V46" fill="none" stroke="#d77630" strokeWidth="5" strokeLinecap="round"/><circle cx="290" cy="56" r="3" fill="#d77630"/></g>}
        {mood==='write'&&<g transform="rotate(27 244 271)" stroke="#965d2d" strokeWidth="3"><path d="M235 224H252V306L244 323L235 306Z" fill="#ffda72"/><path d="M235 224V211Q244 201 252 211V224Z" fill="#ec9b95"/><path d="M235 228H252M240 229V300M247 229V300" fill="none"/><path d="M240 315L244 323L248 315" fill="#4d4439"/></g>}
        {mood==='rest'&&<g fill="none" stroke="#528796" strokeWidth="4" strokeLinecap="round"><ellipse cx="133" cy="158" rx="29" ry="34" fill="#ffb456" stroke="none"/><ellipse cx="226" cy="158" rx="29" ry="34" fill="#ffb456" stroke="none"/><path d="M276 49H299L276 73H299M303 20H318L303 36H318M115 163Q134 176 153 163M207 163Q226 176 245 163"/></g>}
      </svg>}
    </div>
  );
}
