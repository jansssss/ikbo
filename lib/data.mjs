// 데이터 읽기 도우미: Next.js 페이지와 캘린더 생성 스크립트가 함께 씁니다.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

export const season = JSON.parse(read('data/season.json'));
export const teams = JSON.parse(read('data/teams.json'));
export const teamBySlug = Object.fromEntries(teams.map((t) => [t.slug, t]));

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  const header = lines.shift().split(',');
  return lines
    .filter((l) => l.trim())
    .map((line) => {
      const cells = line.split(',');
      return Object.fromEntries(header.map((h, i) => [h, (cells[i] ?? '').trim()]));
    });
}

// 경기 고유번호: 날짜-원정-홈 (같은 날 같은 대진이 또 있으면 더블헤더로 보고 -2를 붙임).
// 일정 줄 순서가 바뀌어도 번호가 그대로라서 구독자의 캘린더가 흔들리지 않습니다.
const seen = new Map();
function toGame(row) {
  const away = teamBySlug[row.away];
  const home = teamBySlug[row.home];
  if (!away || !home) throw new Error(`알 수 없는 팀 코드: ${row.away} / ${row.home} (${row.date})`);
  const [y, m, d] = row.date.split('-').map(Number);
  const weekday = WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  const key = `${row.date}-${row.away}-${row.home}`;
  const count = (seen.get(key) || 0) + 1;
  seen.set(key, count);
  return {
    id: count === 1 ? key : `${key}-${count}`,
    date: row.date,
    month: m,
    day: d,
    weekday,
    dateLabel: `${m}월 ${d}일(${weekday})`,
    time: row.time || '',
    timeLabel: row.time || '시간 미정',
    away: row.away,
    home: row.home,
    awayName: away.short,
    homeName: home.short,
    stadiumShort: row.stadium || home.stadiumShort,
    stadium: home.stadium,
    note: row.note || '',
  };
}

export const games = parseCsv(read(`data/schedule-${season.season}.csv`))
  .map(toGame)
  .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

export function gamesForTeam(slug) {
  return games
    .filter((g) => g.away === slug || g.home === slug)
    .map((g) => ({ ...g, isHome: g.home === slug, opponent: g.home === slug ? g.awayName : g.homeName }));
}

export const openingGames = games.filter((g) => g.date === season.openingDay);
