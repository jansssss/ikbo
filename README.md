# 직관캘린더 (ikbo.co.kr)

응원팀을 고르면 KBO 정규시즌 경기 일정이 휴대폰 캘린더에 들어가는 비공식 팬 서비스입니다.
기획 내용은 [PLAN.md](PLAN.md)에 있습니다.

## 폴더 구성

| 경로 | 내용 |
|---|---|
| `data/schedule-2027.csv` | 경기 일정. 이 파일만 고치면 사이트와 캘린더가 함께 바뀝니다 |
| `data/teams.json` | 구단 이름, 홈구장, 예매처, 공식 홈페이지 |
| `data/season.json` | 개막일, 일정 반영 상태, 시즌 안내 문구 |
| `scripts/build-calendars.mjs` | 빌드 전에 구단별 캘린더(`public/cal/*.ics`)와 sitemap을 만듭니다 |
| `app/` | 페이지 (메인, 구단별, 추가 방법) |
| `components/` | 화면 조각 (D-day 링, 경기 카드, 탭 등) |
| `.github/workflows/deploy.yml` | main에 올리면 GitHub Pages로 자동 배포 |

## 일정 고치는 법

`data/schedule-2027.csv`에 한 줄이 한 경기입니다.

```csv
date,time,away,home,stadium,note
2027-03-20,14:00,kiwoom,kia,광주,개막전
```

- `time`을 비워 두면 '시간 미정'으로, 캘린더에는 하루 종일 일정으로 들어갑니다.
- 팀 코드: `kia samsung lg doosan kt ssg lotte nc hanwha kiwoom`
- 같은 날 같은 대진이 두 줄이면 더블헤더로 처리됩니다.
- 모든 경기를 반영했다면 `data/season.json`의 `scheduleStatus`를 `complete`로 바꿔 안내 문구를 숨깁니다.

## 내 컴퓨터에서 보기

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # out/ 폴더에 정적 사이트 생성
```

## 배포 (GitHub Pages)

1. 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿉니다. 처음 한 번만 하면 됩니다.
2. 이후 main 브랜치에 올라갈 때마다 자동으로 배포됩니다. Actions 탭에서 진행 상황을 볼 수 있습니다.
3. 도메인 연결 전 주소: `https://jansssss.github.io/ikbo/`

## ikbo.co.kr 도메인 연결

1. 도메인 업체 관리 화면의 DNS 설정에서 다음을 넣습니다.
   - A 레코드 (호스트 `@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - CNAME 레코드 (호스트 `www`): `jansssss.github.io`
2. 저장소 **Settings → Pages → Custom domain**에 `ikbo.co.kr`을 넣고 저장합니다.
3. GitHub 계정 **Settings → Pages → Add a domain**에서 `ikbo.co.kr`의 소유를 확인합니다. 안내하는 TXT 레코드를 DNS에 추가하면 됩니다. 다른 사람이 이 도메인을 가로채 쓰는 것을 막아 줍니다.
4. 인증서가 발급되면(보통 몇 분~하루) **Enforce HTTPS**를 켭니다.
5. Actions 탭에서 배포를 한 번 다시 실행합니다. 기본 경로가 `/ikbo`에서 빈 값으로 바뀌어야 하기 때문입니다.

## 지켜야 할 선

- KBO·구단 로고, 엠블럼, 선수 사진을 쓰지 않습니다.
- 개인정보를 받지 않습니다. 비밀번호나 API 키를 저장소에 올리지 않습니다(공개 저장소입니다).
- 베팅 요소와 자동 예매 기능은 넣지 않습니다.
