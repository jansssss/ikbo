'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CalendarIcon, DownloadIcon } from './Icons';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

// 접속한 주소(ikbo.co.kr 또는 github.io)에 맞춰 구독 주소를 만듭니다.
export default function SubscribeButtons({ slug, teamName, defaultHost }) {
  const [host, setHost] = useState(defaultHost);

  useEffect(() => {
    setHost(window.location.host);
  }, []);

  const path = `${BASE}/cal/${slug}.ics`;
  const webcal = `webcal://${host}${path}`;
  const google = `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcal)}`;

  return (
    <div className="subscribe">
      <div className="subscribe-card">
        <h2>{teamName} 일정을 내 캘린더에</h2>
        <p className="note">한 번 추가해 두면 일정이 채워지거나 바뀔 때 자동으로 반영돼요.</p>
        <a className="btn btn-primary btn-block" href={webcal}>
          <CalendarIcon />
          아이폰 캘린더에 추가
        </a>
        <a className="btn btn-ghost btn-block" href={google} target="_blank" rel="noopener noreferrer">
          구글·갤럭시 캘린더에 추가
        </a>
        <p className="note">
          갤럭시는 구글 캘린더를 거쳐 연결돼요. 처음이라면 <Link href="/guide/">추가 방법</Link>을 먼저 봐 주세요. 구글 캘린더는
          바뀐 일정이 몇 시간 늦게 반영될 수 있어요.
        </p>
        <a className="note" href={path} download={`${slug}.ics`} style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
          <DownloadIcon width={16} height={16} />
          캘린더 파일(.ics) 내려받기
        </a>
      </div>
    </div>
  );
}
