export function Treasure({open}:{open:boolean}){
 return <svg className="treasure-art" viewBox="0 0 120 100" aria-hidden="true"><ellipse cx="60" cy="91" rx="47" ry="6" fill="#896538" opacity=".18"/>
  {open?<><path d="M18 45L28 15Q60 1 93 16L103 43Z" fill="#bd7744" stroke="#79553b" strokeWidth="4"/><path d="M30 37L37 23Q60 15 86 25L92 37Z" fill="#78543f"/><g fill="#ffd569" stroke="#cf9635" strokeWidth="2"><circle cx="38" cy="48" r="13"/><circle cx="58" cy="43" r="14"/><circle cx="79" cy="47" r="13"/></g><path d="M59 10L62 1M105 25L115 21M12 26L3 20" stroke="#edba52" strokeWidth="4" strokeLinecap="round"/></>:<path d="M18 56V39Q18 15 60 15Q103 15 103 39V56Z" fill="#d99755" stroke="#79553b" strokeWidth="4"/>}
  <path d="M17 49H104V82Q61 97 17 82Z" fill="#c1874b" stroke="#79553b" strokeWidth="4"/><path d="M32 51V86M89 51V86" stroke="#edc56d" strokeWidth="8"/><path d="M17 50H104" stroke="#edc56d" strokeWidth="7"/><rect x="51" y="52" width="19" height="21" rx="4" fill="#ffe19a" stroke="#9d7135" strokeWidth="3"/>{!open&&<path d="M60 59V66" stroke="#79553b" strokeWidth="4" strokeLinecap="round"/>}
 </svg>;
}
