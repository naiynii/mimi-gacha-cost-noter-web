const BANGKOK_TZ = 'Asia/Bangkok';

// "Today" in Asia/Bangkok as a local-midnight Date, so the picker never depends on the browser/server TZ
export function getBangkokToday(now = new Date()) {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: BANGKOK_TZ,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).formatToParts(now);
    const get = (type) => Number(parts.find((p) => p.type === type).value);
    return new Date(get('year'), get('month') - 1, get('day'));
}

// Date -> "DD/MM/YYYY" using local date fields (no TZ shifting)
export function formatDMY(date) {
    const d = String(date.getDate()).padStart(2, '0');
    const m = String(date.getMonth() + 1).padStart(2, '0');
    return `${d}/${m}/${date.getFullYear()}`;
}

// "DD/MM/YYYY" -> local-midnight Date, or undefined if malformed or not a real calendar day
export function parseDMY(str) {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(str || '');
    if (!match) return undefined;
    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
        return undefined;
    }
    return date;
}

export function getBangkokTodayString(now = new Date()) {
    return formatDMY(getBangkokToday(now));
}
