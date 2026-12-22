// ikbo 로고: 야구공 속 새(시그니처)와 ikbo 글자.
// i의 점이 통통 튀며 정보를 찾고, 새는 고개를 들어 따라본 뒤 눈을 깜빡이며, o의 야구공이 반 바퀴 굴러요.
// 움직임은 globals.css의 .ik-* 규칙이 맡고, '동작 줄이기' 설정에서는 멈춥니다.
// 도형 좌표는 디자인 캔버스의 로고에서 그대로 옮겼으니 손으로 고치지 마세요.
export default function Logo({ className }) {
  return (
    <svg className={className} width="125.78" height="36" viewBox="-3 4 559 160" aria-hidden="true" focusable="false" style={{ display: 'block', overflow: 'visible' }}>
      <g transform="translate(73 89) scale(1.30357)">
        <circle cx="0" cy="0" r="56" fill="#4e5bf0" />
        <g fill="none" stroke="#eef1ff" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-53.7 -5.64Q-15.28 -21.03 11.23 -52.82M52.82 -11.23Q29.93 21.75 5.64 53.7" strokeWidth="5.5" />
        </g>
        <g fill="#eef1ff">
          <circle cx="-1" cy="15" r="22.5" />
          <circle cx="17" cy="-12" r="13.5" />
          <path d="M29.87 -7.92L20.45 21.8L-15.53 -2.18L8.28 -22.31ZM-10.86 35.22L-59.45 53.53L-22.14 22.7L-1 15Z" />
        </g>
        <path d="M9 1Q5 23 -17 27" fill="none" stroke="#4e5bf0" strokeWidth="6" strokeLinecap="round" />
        <g className="ik-head">
          <circle cx="17" cy="-12" r="30" fill="none" />
          <path d="M17 -12L23.34 -23.92L37.67 -22.08L30.29 -9.66Z" fill="#eef1ff" />
          <circle className="ik-eye" cx="21.5" cy="-15.5" r="4.6" fill="#4e5bf0" />
        </g>
      </g>
      <g transform="translate(182 0)">
        <path d="M48 8L74 8L74 160L48 160ZM48.16 143.44L96.94 60L127.06 60L70.61 156.56ZM100.09 93.88L135.35 160L105.88 160L77.14 106.12ZM148 8L174 8L174 160L148 160Z" fill="currentColor" />
        <circle cx="200" cy="110" r="39" fill="none" stroke="currentColor" strokeWidth="26" />
        <rect className="ik-stem" x="0" y="60" width="26" height="100" fill="currentColor" />
        <g className="ik-hop">
          <circle className="ik-sq" cx="13" cy="28" r="15" fill="#4e5bf0" />
        </g>
        <circle cx="319" cy="110" r="39" fill="none" stroke="#4e5bf0" strokeWidth="26" />
        <g className="ik-spin">
          <g transform="translate(319 110)" fill="none" stroke="#4e5bf0" strokeWidth="6" strokeLinecap="round">
            <path d="M-23.21 -15.66Q-0.94 0.34 -7.72 26.92M23.21 15.66Q0.94 -0.34 7.72 -26.92" />
          </g>
        </g>
      </g>
    </svg>
  );
}
