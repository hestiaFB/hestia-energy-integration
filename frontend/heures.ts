// Hours and dates typed as plain text (issue 52): native time and date inputs close the Home Assistant app for Mac.
/** « 22:00 » from what was typed (« 22 », « 22h », « 22h30 », « 2230 », « 7:5 »); '' for an empty box, null when unreadable. */
export const normHm=(s:string):string|null=>{const t=s.trim().toLowerCase().replace(/\s/g,'');if(!t)return '';
 const m=/^(\d{1,2})(?:[:h.]?(\d{1,2})?)?$/.exec(t)??/^(\d{2})(\d{2})$/.exec(t);if(!m)return null;
 const h=Number(m[1]),mi=Number(m[2]??0);return h<24&&mi<60?`${String(h).padStart(2,'0')}:${String(mi).padStart(2,'0')}`:null;};
/** « 2026-12-31 » from « 31/12/2026 » (or already ISO); '' for an empty box, null when unreadable. */
export const normDay=(s:string):string|null=>{const t=s.trim();if(!t)return '';
 const m=/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(t),iso=/^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
 const [y,mo,d]=m?[+m[3],+m[2],+m[1]]:iso?[+iso[1],+iso[2],+iso[3]]:[0,0,0];const x=new Date(y,mo-1,d);
 return y&&x.getMonth()===mo-1&&x.getDate()===d?`${y}-${String(mo).padStart(2,'0')}-${String(d).padStart(2,'0')}`:null;};
export const frDay=(iso:string)=>/^\d{4}-\d{2}-\d{2}$/.test(iso)?iso.split('-').reverse().join('/'):iso;
