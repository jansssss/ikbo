'use client';

import { useMemo, useState } from 'react';
import GameCard from './GameCard';
import { ChevronLeft, ChevronRight, InfoIcon, MapPinIcon, TicketIcon } from './Icons';

const WEEK = ['월', '화', '수', '목', '금', '토', '일'];
const DAY = 86400000;

const toUtc = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};
const isoOf = (t) => new Date(t).toISOString().slice(0, 10);
const mondayOf = (iso) => {
  const t = toUtc(iso);
  return t - ((new Date(t).getUTCDay() + 6) % 7) * DAY;
};

function todayKst() {
  return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
}

export default function TeamTabs({ team, games, openingDay, statusNote, showStatus }) {
  const [tab, setTab] = useState('schedule');

  // 처음 보여 줄 주: 오늘 이후 가장 가까운 경기가 있는 주 (없으면 첫 경기 주)
  const firstWeek = mondayOf(games[0]?.date || openingDay);
  const lastWeek = mondayOf(games[games.length - 1]?.date || openingDay);
  const upcoming = games.find((g) => g.date >= todayKst()) || games[0];
  const [weekStart, setWeekStart] = useState(mondayOf(upcoming?.date || openingDay));
  const [selected, setSelected] = useState(upcoming?.date || openingDay);

  const byDate = useMemo(() => {
    const map = {};
    for (const g of games) (map[g.date] ||= []).push(g);
    return map;
  }, [games]);

  const days = WEEK.map((label, i) => {
    const iso = isoOf(weekStart + i * DAY);
    return { label, iso, num: Number(iso.slice(8)), weekend: i >= 5, hasGame: Boolean(byDate[iso]) };
  });

  const moveWeek = (dir) => {
    const next = weekStart + dir * 7 * DAY;
    setWeekStart(next);
    const firstGameDay = WEEK.map((_, i) => isoOf(next + i * DAY)).find((iso) => byDate[iso]);
    setSelected(firstGameDay || isoOf(next));
  };

  const ws = new Date(weekStart);
  const weekTitle = `${ws.getUTCFullYear()}년 ${ws.getUTCMonth() + 1}월`;
  const sel = new Date(toUtc(selected));
  const selLabel = `${sel.getUTCMonth() + 1}월 ${sel.getUTCDate()}일 ${WEEK[(sel.getUTCDay() + 6) % 7]}요일`;
  const dayGames = byDate[selected] || [];

  const tabs = [
    { id: 'schedule', label: '경기 일정' },
    { id: 'tickets', label: '예매 안내' },
    { id: 'stadium', label: '홈구장' },
  ];
  const mapQuery = encodeURIComponent(team.stadium);

  return (
    <div>
      <div className="tabs" role="tablist" aria-label={`${team.name} 정보`}>
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            className="tab"
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'schedule' && (
        <div className="tab-panel stack" role="tabpanel" id="panel-schedule" aria-labelledby="tab-schedule">
          <section className="panel">
            <div className="week-nav">
              <button type="button" className="icon-btn" onClick={() => moveWeek(-1)} disabled={weekStart <= firstWeek} aria-label="이전 주">
                <ChevronLeft />
              </button>
              <strong className="num">{weekTitle}</strong>
              <button type="button" className="icon-btn" onClick={() => moveWeek(1)} disabled={weekStart >= lastWeek} aria-label="다음 주">
                <ChevronRight />
              </button>
            </div>
            <div className="days">
              {days.map((d) => (
                <button
                  key={d.iso}
                  type="button"
                  className={`day${d.weekend ? ' is-weekend' : ''}${d.hasGame ? ' has-game' : ''}${d.iso === selected ? ' is-selected' : ''}`}
                  onClick={() => setSelected(d.iso)}
                  aria-pressed={d.iso === selected}
                  aria-label={`${Number(d.iso.slice(5, 7))}월 ${d.num}일 ${d.label}요일${d.hasGame ? ', 경기 있음' : ''}`}
                >
                  <span className="day-num">{d.num}</span>
                  <span className="day-label">{d.label}</span>
                  <span className={`day-dot${d.hasGame ? '' : ' is-empty'}`} />
                </button>
              ))}
            </div>
            <div className="timeline">
              <div className="timeline-head">
                <strong>{selLabel}</strong>
                <span>{dayGames.length ? `${dayGames.length}경기` : '경기 없음'}</span>
              </div>
              {dayGames.length ? (
                dayGames.map((g) => (
                  <div key={g.id} style={{ display: 'contents' }}>
                    <div className="rail-time num">{g.time || '시간 미정'}</div>
                    <div className="games">
                      <GameCard game={g} perspective={team.slug} />
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ gridColumn: '1 / -1' }} className="empty">
                  이날은 {team.short} 경기가 없어요.
                </div>
              )}
            </div>
          </section>

          {showStatus ? (
            <div className="notice notice-info" role="note">
              <InfoIcon />
              <p>{statusNote} 지금 캘린더에 추가해 두면 새 일정이 자동으로 들어가요.</p>
            </div>
          ) : null}

          <section className="panel" aria-labelledby="season-title">
            <h2 id="season-title" className="section-title">
              시즌 전체 경기
            </h2>
            <p className="section-sub">반영된 경기 {games.length}개</p>
            <div className="season-list">
              {games.map((g) => (
                <div key={g.id} className="season-row">
                  <span className="when num">{g.dateLabel}</span>
                  <span>
                    <strong>vs {g.opponent}</strong> <span className="note">{g.stadiumShort} {g.timeLabel}</span>
                  </span>
                  <span className={g.isHome ? 'pill-home' : 'pill-away'}>{g.isHome ? '홈' : '원정'}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === 'tickets' && (
        <div className="tab-panel stack" role="tabpanel" id="panel-tickets" aria-labelledby="tab-tickets">
          <div className="ticket-card">
            <h3>{team.short} 홈경기 예매는 {team.ticketVendor}</h3>
            <p>
              프로야구 표는 보통 경기 7~10일 전에 열려요. 일반 예매와 회원 선예매 시각은 구단마다 달라서, 정확한 시간은 구단 공지로
              확인해 주세요.
            </p>
          </div>
          <section className="panel">
            <h2 className="section-title">바로 가기</h2>
            <div className="link-list">
              <a className="btn btn-primary btn-block" href={team.ticketUrl} target="_blank" rel="noopener noreferrer">
                <TicketIcon />
                {team.ticketVendor}에서 예매하기
              </a>
              <a className="btn btn-ghost btn-block" href={team.officialUrl} target="_blank" rel="noopener noreferrer">
                {team.name} 공식 홈페이지 공지 보기
              </a>
            </div>
            <p className="note" style={{ marginTop: 14 }}>
              예매처는 2026 시즌 기준이에요. 원정 경기는 상대 팀 홈구장의 예매처를 이용해요. 경기별 예매 오픈 알림은 구단별 규칙을
              확인한 뒤 추가할 예정이에요.
            </p>
          </section>
        </div>
      )}

      {tab === 'stadium' && (
        <div className="tab-panel stack" role="tabpanel" id="panel-stadium" aria-labelledby="tab-stadium">
          <section className="panel">
            <h2 className="section-title">{team.stadium}</h2>
            <p className="section-sub">{team.city}</p>
            <div className="link-list">
              <a className="btn btn-primary btn-block" href={`https://map.naver.com/p/search/${mapQuery}`} target="_blank" rel="noopener noreferrer">
                <MapPinIcon />
                네이버 지도에서 보기
              </a>
              <a className="btn btn-ghost btn-block" href={`https://map.kakao.com/?q=${mapQuery}`} target="_blank" rel="noopener noreferrer">
                카카오맵에서 보기
              </a>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
