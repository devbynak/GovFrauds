/** Build a CSV string. Guards against spreadsheet formula injection in exported text. */
export function toCsv(headers: string[], rows: (string | number)[][]): string {
  const esc = (cell: string | number): string => {
    let s = String(cell);
    if (/^[=+\-@\t\r]/.test(s) && Number.isNaN(Number(s))) s = `'${s}`;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers, ...rows].map((r) => r.map(esc).join(',')).join('\r\n');
}
