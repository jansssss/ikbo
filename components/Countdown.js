'use client';

import { useEffect, useState } from 'react';
import { BellIcon } from './Icons';

const DAY = 24 * 60 * 60 * 1000;

// 한국 시간 자정 기준으로 남은 날짜 계산
function kstMidnight(dateStr) {
  return new Date(`${dateStr}T00:00:00+09:00`).getTime();
}

// 링은 D-100부터 개막일까지 차오릅니다.
function compute(openingDay, now) {
  const open = kstMidnight(openingDay);
  const start = open - 100 * DAY;
  const kstToday = kstMidnight(new Date(now + 9 * 3600 * 1000).toISOString().slice(0, 10));
  const daysLeft = Math.round((open - kstToday) / DAY);
  const progress = Math.min(1, Math.max(0, (kstToday - start) / (open - start)));
  return { daysLeft, progress };
}

export default function Countdown({ openingDay, openingLabel, initialNow }) {
  const [now, setNow] = useState(initialNow);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const { daysLeft, progress } = compute(openingDay, now);
  const r = 120;
  const circ = 2 * Math.PI * r;
  const started = daysLeft < 0;
  const value = started ? '시즌 중' : daysLeft === 0 ? 'D-DAY' : `D-${daysLeft}`;

  return (
    <div className="countdown">
      <div className="countdown-head">
        <span>2027 정규시즌</span>
        <span>팀당 144경기</span>
      </div>
      <div className="ring">
        <svg viewBox="0 0 280 280" role="img" aria-label={started ? '2027 시즌이 진행 중이에요' : `개막까지 ${daysLeft}일 남았어요`}>
          <defs>
            <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8b95ff" />
              <stop offset="100%" stopColor="#4652e6" />
            </linearGradient>
          </defs>
          <circle cx="140" cy="140" r={r} fill="none" stroke="#eef1ff" strokeWidth="18" />
          <circle
            cx="140"
            cy="140"
            r={r}
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth="18"
            strokeLinecap="round"
            strokeDasharray={`${circ * (started ? 1 : Math.max(progress, 0.02))} ${circ}`}
          />
        </svg>
        <div className="ring-center">
          <span className="ring-caption">
            <BellIcon width={16} height={16} />
            {started ? '플레이볼' : '개막까지'}
          </span>
          <span className="ring-value num">{value}</span>
          <span className="ring-date">{openingLabel}</span>
        </div>
      </div>
      <div className="countdown-foot">
        <span className="chip">개막전 5경기</span>
        <a className="chip chip-strong" href="#teams">
          내 팀 일정 받기
        </a>
      </div>
    </div>
  );
}
