// 빌드 전에 실행: 구단별 캘린더 파일(.ics)과 sitemap.xml을 public/ 아래에 만듭니다.
// 일정 파일(data/schedule-YYYY.csv)만 고치면 다음 배포 때 구독자 캘린더가 자동으로 바뀝니다.
import fs from 'node:fs';
import path from 'node:path';
import { season, teams, games, gamesForTeam, teamBySlug } from '../lib/data.mjs';

const SITE = (process.env.SITE_URL || season.siteUrl).replace(/\/$/, '');
const outDir = path.join(process.cwd(), 'public', 'cal');
fs.mkdirSync(outDir, { recursive: true });

const CRLF = '\r\n';
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

// RFC 5545: 한 줄은 75바이트까지. 한글이 깨지지 않도록 글자 단위로 자릅니다.
function fold(line) {
  const out = [];
  let current = '';
  let bytes = 0;
  for (const ch of line) {
    const size = Buffer.byteLength(ch, 'utf8');
    const limit = out.length === 0 ? 75 : 74;
    if (bytes + size > limit) {
      out.push(current);
      current = '';
      bytes = 0;
    }
    current += ch;
    bytes += size;
  }
  out.push(current);
  return out.map((part, i) => (i === 0 ? part : ' ' + part)).join(CRLF);
}

const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

function addHours(date, time, hours) {
  const [y, m, d] = date.split('-').map(Number);
  const [hh, mm] = time.split(':').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d, hh, mm) + hours * 3600 * 1000);
  const p = (n) => String(n).padStart(2, '0');
  return `${t.getUTCFullYear()}${p(t.getUTCMonth() + 1)}${p(t.getUTCDate())}T${p(t.getUTCHours())}${p(t.getUTCMinutes())}00`;
}

function nextDay(date) {
  const [y, m, d] = date.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + 1));
  return t.toISOString().slice(0, 10).replace(/-/g, '');
}

function eventLines(game, perspective) {
  const home = teamBySlug[game.home];
  let prefix = '';
  if (perspective) prefix = game.home === perspective ? '[홈] ' : '[원정] ';
  const summary = `${prefix}${game.awayName} vs ${game.homeName}${game.time ? '' : ' (시간 미정)'}`;
  const desc = [
    game.note ? `${game.note}` : '',
    `구장: ${home.stadium}`,
    `예매: ${home.ticketVendor} (${home.name} 홈경기)`,
    `경기 안내: ${SITE}/team/${perspective || game.home}/`,
    '직관캘린더는 KBO·구단과 관계없는 비공식 팬 서비스입니다. 공식 일정은 KBO 홈페이지에서 확인해 주세요.',
  ]
    .filter(Boolean)
    .join('\n');

  const lines = ['BEGIN:VEVENT', `UID:${game.id}@ikbo.co.kr`, `DTSTAMP:${stamp}`];
  if (game.time) {
    const start = addHours(game.date, game.time, 0);
    lines.push(`DTSTART;TZID=Asia/Seoul:${start}`, `DTEND;TZID=Asia/Seoul:${addHours(game.date, game.time, 3.5)}`);
  } else {
    lines.push(`DTSTART;VALUE=DATE:${game.date.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${nextDay(game.date)}`, 'TRANSP:TRANSPARENT');
  }
  lines.push(`SUMMARY:${esc(summary)}`, `LOCATION:${esc(home.stadium)}`, `DESCRIPTION:${esc(desc)}`, `URL:${SITE}/team/${perspective || game.home}/`);
  if (game.time) {
    lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(summary + ' 경기 3시간 전')}`, 'TRIGGER:-PT3H', 'END:VALARM');
  }
  lines.push('END:VEVENT');
  return lines;
}

function calendar(name, list, perspective) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ikbo.co.kr//jikgwan-calendar//KO',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${esc(name)}`,
    'X-WR-TIMEZONE:Asia/Seoul',
    `X-WR-CALDESC:${esc('직관캘린더(ikbo.co.kr) 비공식 팬 서비스. 일정이 바뀌면 자동으로 반영됩니다.')}`,
    'REFRESH-INTERVAL;VALUE=DURATION:PT6H',
    'X-PUBLISHED-TTL:PT6H',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Seoul',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0900',
    'TZOFFSETTO:+0900',
    'TZNAME:KST',
    'END:STANDARD',
    'END:VTIMEZONE',
  ];
  for (const g of list) lines.push(...eventLines(g, perspective));
  lines.push('END:VCALENDAR');
  return lines.map(fold).join(CRLF) + CRLF;
}

for (const team of teams) {
  const file = path.join(outDir, `${team.slug}.ics`);
  fs.writeFileSync(file, calendar(`${team.name} ${season.season} 직관캘린더`, gamesForTeam(team.slug), team.slug));
}
fs.writeFileSync(path.join(outDir, 'all.ics'), calendar(`KBO ${season.season} 전체 경기 (직관캘린더)`, games, null));

// sitemap.xml
const urls = ['/', '/guide/', ...teams.map((t) => `/team/${t.slug}/`)];
const today = new Date().toISOString().slice(0, 10);
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(process.cwd(), 'public', 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`캘린더 ${teams.length + 1}개, 경기 ${games.length}개, sitemap ${urls.length}개 주소를 만들었습니다.`);
