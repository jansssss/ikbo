import Link from 'next/link';
import CalendarAddresses from '../../components/CalendarAddresses';
import { season, teams } from '../../lib/data.mjs';

export const metadata = {
  title: '캘린더 추가 방법',
  description: '아이폰과 갤럭시(구글 캘린더)에 응원팀 KBO 경기 일정을 추가하는 방법을 순서대로 안내합니다.',
  alternates: { canonical: '/guide/' },
};

export default function GuidePage() {
  return (
    <div className="shell">
      <h1 className="page-title">캘린더 추가 방법</h1>
      <p className="hero-lead" style={{ marginTop: 8 }}>
        한 번만 추가하면 그다음부터는 일정이 자동으로 들어와요. 쓰시는 휴대폰에 맞는 방법을 따라 해 주세요.
      </p>

      <div className="guide-grid">
        <section className="panel" aria-labelledby="iphone-title">
          <h2 id="iphone-title" className="section-title">
            아이폰
          </h2>
          <ol className="guide-steps">
            <li>
              <Link href="/#teams">응원팀</Link> 페이지에서 &lsquo;아이폰 캘린더에 추가&rsquo;를 누릅니다.
            </li>
            <li>&lsquo;구독&rsquo;을 묻는 창이 뜨면 &lsquo;구독&rsquo;을 누릅니다.</li>
            <li>캘린더 이름과 색을 확인하고 &lsquo;추가&rsquo;를 누르면 끝이에요.</li>
          </ol>
        </section>

        <section className="panel" aria-labelledby="galaxy-title">
          <h2 id="galaxy-title" className="section-title">
            갤럭시와 구글 캘린더
          </h2>
          <ol className="guide-steps">
            <li>
              <Link href="/#teams">응원팀</Link> 페이지에서 &lsquo;구글·갤럭시 캘린더에 추가&rsquo;를 누릅니다. 구글 캘린더 화면이 열려요.
            </li>
            <li>구글 계정으로 로그인한 상태에서 캘린더 추가를 확인합니다.</li>
            <li>휴대폰의 구글 캘린더나 삼성 캘린더에서 새로 생긴 캘린더가 켜져 있는지 확인합니다.</li>
          </ol>
          <p className="note" style={{ marginTop: 14 }}>
            버튼이 잘 안 될 때는 컴퓨터에서 구글 캘린더를 열고, 왼쪽 &lsquo;다른 캘린더&rsquo;의 + 버튼에서 &lsquo;URL로 추가&rsquo;를 고른 뒤 아래 주소를
            붙여 넣으세요.
          </p>
        </section>
      </div>

      <section className="panel" style={{ marginTop: 24 }} aria-labelledby="address-title">
        <h2 id="address-title" className="section-title">
          구단별 캘린더 주소
        </h2>
        <p className="section-sub">구글 캘린더의 &lsquo;URL로 추가&rsquo;에 붙여 넣는 주소예요.</p>
        <CalendarAddresses teams={teams} defaultOrigin={new URL(process.env.SITE_URL || season.siteUrl).origin} />
      </section>

      <section className="panel faq" aria-labelledby="faq-title">
        <h2 id="faq-title" className="section-title">
          자주 묻는 질문
        </h2>
        <details>
          <summary>일정이 바뀌면 다시 추가해야 하나요?</summary>
          <p>아니요. 한 번 추가한 캘린더는 휴대폰이 주기적으로 새 일정을 받아 와요. 아이폰은 보통 빨리 반영되고, 구글 캘린더는 몇 시간에서 하루까지 걸릴 수 있어요.</p>
        </details>
        <details>
          <summary>경기 시간이 &lsquo;시간 미정&rsquo;으로 나와요.</summary>
          <p>KBO가 경기 시간을 확정하기 전이라 하루 종일 일정으로 표시돼요. 시간이 정해지면 자동으로 그 시간에 맞춰 바뀝니다.</p>
        </details>
        <details>
          <summary>그만 받고 싶어요.</summary>
          <p>캘린더 앱의 캘린더 목록에서 해당 캘린더의 정보를 열고 삭제(구독 해지)하면 돼요. 다른 일정에는 영향이 없어요.</p>
        </details>
        <details>
          <summary>KBO나 구단의 공식 서비스인가요?</summary>
          <p>아니요. 직관캘린더는 야구팬이 만든 비공식 서비스예요. 경기 시간과 예매 정보는 반드시 공식 공지로 다시 확인해 주세요.</p>
        </details>
        <details>
          <summary>개인정보를 수집하나요?</summary>
          <p>아니요. 회원가입이 없고, 이름이나 연락처 같은 개인정보를 받지 않아요.</p>
        </details>
      </section>
    </div>
  );
}
