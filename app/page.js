import Link from 'next/link';
import Countdown from '../components/Countdown';
import GameCard from '../components/GameCard';
import { ClockIcon } from '../components/Icons';
import { season, teams, openingGames } from '../lib/data.mjs';

const WEEK = ['월', '화', '수', '목', '금', '토', '일'];

// 개막일이 들어 있는 주(월~일)를 그립니다.
function openingWeek(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const base = new Date(Date.UTC(y, m - 1, d));
  const mondayOffset = (base.getUTCDay() + 6) % 7;
  return WEEK.map((label, i) => {
    const day = new Date(Date.UTC(y, m - 1, d - mondayOffset + i));
    return { label, num: day.getUTCDate(), iso: day.toISOString().slice(0, 10), weekend: i >= 5 };
  });
}

export default function HomePage() {
  const week = openingWeek(season.openingDay);
  const [, om, od] = season.openingDay.split('-').map(Number);
  const openingLabel = `${om}월 ${od}일 토요일`;

  return (
    <div className="shell">
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <h1 id="hero-title">
            응원팀 경기를
            <br />
            내 휴대폰 캘린더로
          </h1>
          <p className="hero-lead">
            팀만 고르면 {season.season} 시즌 일정이 아이폰·갤럭시 캘린더에 들어가요. 비로 미뤄진 경기처럼 일정이 바뀌면 캘린더도
            따라 바뀝니다.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#teams">
              응원팀 고르기
            </a>
            <Link className="btn btn-ghost" href="/guide/">
              추가 방법 보기
            </Link>
          </div>
        </div>
        <div className="stage">
          <Countdown
            openingDay={season.openingDay}
            openingLabel={openingLabel}
            initialNow={Date.now()}
          />
        </div>
      </section>

      <div className="stack">
        <div className="home-grid">
          <section id="teams" className="panel area-teams" aria-labelledby="teams-title">
            <h2 id="teams-title" className="section-title">
              응원팀을 고르세요
            </h2>
            <p className="section-sub">구단마다 홈구장과 예매처가 달라요. 팀을 누르면 일정과 예매 안내를 한곳에서 볼 수 있어요.</p>
            <div className="team-grid">
              {teams.map((t) => (
                <Link key={t.slug} href={`/team/${t.slug}/`} className="team-btn">
                  <span className="team-dot" style={{ background: t.color }} aria-hidden="true" />
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.stadium}</small>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className="panel area-opening" aria-labelledby="opening-title">
            <h2 id="opening-title" className="section-title">
              {om}월 {od}일 개막전
            </h2>
            <p className="section-sub">KBO가 발표한 5개 구장 개막전이에요. 경기 시간은 확정되는 대로 반영해요.</p>
            <div className="days" aria-hidden="true">
              {week.map((d) => {
                const selected = d.iso === season.openingDay;
                return (
                  <div
                    key={d.iso}
                    className={`day${d.weekend ? ' is-weekend' : ''}${selected ? ' is-selected has-game' : ''}`}
                  >
                    <span className="day-num">{d.num}</span>
                    <span className="day-label">{d.label}</span>
                  </div>
                );
              })}
            </div>
            <div className="timeline">
              <div className="timeline-head">
                <strong>{openingLabel}</strong>
                <span>{openingGames.length}경기</span>
              </div>
              <div className="rail-time">
                시간
                <br />
                미정
              </div>
              <div className="games">
                {openingGames.map((g) => (
                  <GameCard key={g.id} game={g} />
                ))}
              </div>
            </div>
          </section>

          <section className="panel area-steps" aria-labelledby="how-title">
            <h2 id="how-title" className="section-title">
              이렇게 쓰면 돼요
            </h2>
            <div className="steps">
              <div className="step">
                <span className="step-num">1</span>
                <div>
                  <h3>응원팀 고르기</h3>
                  <p>위에서 팀을 누르면 시즌 일정과 예매처, 구장 정보가 보여요.</p>
                </div>
              </div>
              <div className="step">
                <span className="step-num">2</span>
                <div>
                  <h3>내 캘린더에 추가</h3>
                  <p>아이폰은 버튼 한 번, 갤럭시는 처음 한 번만 안내대로 연결하면 돼요.</p>
                </div>
              </div>
              <div className="step">
                <span className="step-num">3</span>
                <div>
                  <h3>그다음은 자동</h3>
                  <p>일정이 추가되거나 바뀌면 이미 넣어 둔 캘린더에 저절로 반영돼요.</p>
                </div>
              </div>
            </div>
          </section>
        </div>



        <div className="notice" role="note">
          <ClockIcon />
          <div>
            {season.facts.map((f) => (
              <p key={f}>{f}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
