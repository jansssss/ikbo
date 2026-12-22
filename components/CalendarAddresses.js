'use client';

import { useEffect, useState } from 'react';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

// 구글 캘린더 'URL로 추가'에 붙여 넣을 주소 목록
export default function CalendarAddresses({ teams, defaultOrigin }) {
  const [origin, setOrigin] = useState(defaultOrigin);
  const [copied, setCopied] = useState('');

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const copy = async (slug, url) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(slug);
      setTimeout(() => setCopied(''), 2000);
    } catch {
      setCopied('');
    }
  };

  return (
    <div className="addr-list">
      {teams.map((t) => {
        const url = `${origin}${BASE}/cal/${t.slug}.ics`;
        return (
          <div key={t.slug} className="addr-row">
            <strong>{t.name}</strong>
            <button type="button" className="chip addr-copy" onClick={() => copy(t.slug, url)}>
              {copied === t.slug ? '복사됨' : '주소 복사'}
            </button>
            <code className="addr-url">{url}</code>
          </div>
        );
      })}
    </div>
  );
}
