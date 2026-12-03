// "2026-11-23" -> "23 Nov 2026". Plain string work, so server and browser always agree.
const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function formatDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
  return m ? `${Number(m[3])} ${M[Number(m[2]) - 1]} ${m[1]}` : iso;
}
