import Link from 'next/link';
import { CalendarIcon } from './Icons';

export function Header() {
  return (
    <header className="shell topbar">
      <Link href="/" className="brand" aria-label="직관캘린더 처음 화면">
        <span className="brand-mark">
          <CalendarIcon width={19} height={19} />
        </span>
        <span>직관캘린더</span>
        <span className="brand-domain">ikbo.co.kr</span>
      </Link>
      <nav className="topnav" aria-label="주요 메뉴">
        <Link href="/#teams">구단 고르기</Link>
        <Link href="/guide/">추가 방법</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="shell footer">
      <p>직관캘린더는 KBO 및 각 구단과 관계없는 비공식 팬 서비스입니다. 구단 로고와 상표는 사용하지 않습니다.</p>
      <p>경기 일정은 KBO 발표를 바탕으로 정리하며, 경기 시간과 예매 정보는 반드시 KBO와 구단 공식 공지로 다시 확인해 주세요.</p>
      <p>회원가입 없이 쓰고, 개인정보를 받지 않습니다. 일정 오류 제보는 <a href="https://github.com/jansssss/ikbo/issues">GitHub</a>로 알려 주세요.</p>
    </footer>
  );
}
