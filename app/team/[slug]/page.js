import Link from 'next/link';
import { notFound } from 'next/navigation';
import SubscribeButtons from '../../../components/SubscribeButtons';
import TeamTabs from '../../../components/TeamTabs';
import { ChevronLeft } from '../../../components/Icons';
import { season, teams, teamBySlug, gamesForTeam } from '../../../lib/data.mjs';

export const dynamicParams = false;

export function generateStaticParams() {
  return teams.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const team = teamBySlug[slug];
  if (!team) return {};
  const title = `${team.name} ${season.season} 경기 일정 캘린더`;
  const description = `${team.name} ${season.season} 시즌 경기 일정을 아이폰·갤럭시 캘린더에 추가하세요. 홈구장 ${team.stadium}, 예매처 ${team.ticketVendor}. 비공식 팬 서비스.`;
  return {
    title,
    description,
    alternates: { canonical: `/team/${slug}/` },
    openGraph: { title: `${title} | 직관캘린더`, description, url: `/team/${slug}/` },
  };
}

export default async function TeamPage({ params }) {
  const { slug } = await params;
  const team = teamBySlug[slug];
  if (!team) notFound();
  const games = gamesForTeam(slug);
  const host = new URL(process.env.SITE_URL || season.siteUrl).host;

  return (
    <div className="shell">
      <Link href="/#teams" className="back">
        <ChevronLeft />
        다른 구단 고르기
      </Link>

      <div className="team-layout">
        <aside className="team-hero" aria-label={`${team.name} 기본 정보`}>
          <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="team-name">
              <span className="team-dot" style={{ background: team.color }} aria-hidden="true" />
              <h1>{team.name}</h1>
            </div>
            <dl className="facts">
              <dt>연고지</dt>
              <dd>{team.city}</dd>
              <dt>홈구장</dt>
              <dd>{team.stadium}</dd>
              <dt>예매처</dt>
              <dd>{team.ticketVendor}</dd>
              <dt>{season.season} 시즌</dt>
              <dd>{season.gamesPerTeam}경기, 3월 20일 개막</dd>
            </dl>
          </div>
          <SubscribeButtons slug={team.slug} teamName={team.short} defaultHost={host} />
        </aside>

        <TeamTabs
          team={team}
          games={games}
          openingDay={season.openingDay}
          statusNote={season.scheduleStatusNote}
          showStatus={season.scheduleStatus !== 'complete'}
        />
      </div>
    </div>
  );
}
