// 경기 카드: 홈 경기는 핑크, 원정은 보라, 관점이 없을 땐 인디고
export default function GameCard({ game, perspective }) {
  let tone = 'is-neutral';
  let tag = game.note || '';
  if (perspective) {
    tone = game.home === perspective ? 'is-home' : '';
    tag = game.home === perspective ? '홈' : '원정';
  }
  return (
    <article className={`game ${tone}`}>
      <div className="game-top">
        <span className="num">{game.timeLabel}</span>
        {tag ? <span className="game-tag">{tag}</span> : null}
      </div>
      <p className="game-match">
        {game.awayName} vs {game.homeName}
      </p>
      <p className="game-place">{game.stadium}</p>
    </article>
  );
}
