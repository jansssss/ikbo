import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="shell" style={{ padding: '48px 20px' }}>
      <div className="panel" style={{ maxWidth: 520 }}>
        <h1 className="section-title">찾는 페이지가 없어요</h1>
        <p className="section-sub">주소가 바뀌었거나 아직 준비되지 않은 페이지예요. 처음 화면에서 응원팀을 다시 골라 주세요.</p>
        <Link className="btn btn-primary" href="/" style={{ marginTop: 18 }}>
          처음 화면으로
        </Link>
      </div>
    </div>
  );
}
