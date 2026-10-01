import { IconArrowRight, IconBook2, IconBrain, IconExternalLink, IconPlayerPlay } from '@tabler/icons-react'
import { Link } from 'react-router'
import PageHero from '../components/PageHero'
import heroImage from '../assets/imgs/heroes/education.png'

const sections = [
  { id: 'learn-the-game', title: 'LEARN THE GAME', Icon: IconBook2, color: 'text-accent' },
  { id: 'mental-health', title: 'MENTAL HEALTH', Icon: IconBrain, color: 'text-danger' },
  { id: 'abuse-videos', title: 'ABUSE VIDEOS', Icon: IconPlayerPlay, color: 'text-info' },
]

const resourceClass = 'flex h-full flex-col gap-3 rounded-lg border border-border bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary'
const headingClass = 'font-(family-name:--font-heading) text-2xl font-bold'

function ResourceCard({ title, description, href, label }: { title: string; description: string; href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={resourceClass}>
      <p className="text-xs font-medium text-text-muted">{label}</p>
      <h3 className={headingClass}>{title}</h3>
      <p className="flex-1 text-sm text-text-soft">{description}</p>
      <span className="flex items-center justify-between gap-2 pt-2 text-sm font-medium text-primary">
        Explore resource <IconExternalLink size={20} aria-hidden="true" />
        <span className="sr-only"> (opens in a new tab)</span>
      </span>
    </a>
  )
}

export default function EducationPage() {
  return (
    <>
      <PageHero
        title={<>EDUCATIONAL <span className="text-primary">HUB</span></>}
        description="Learn the game. Support referees. Protect football."
        image={heroImage}
        imageAlt="Referee wearing goggles and studying a football rulebook"
      />
      <div className="flex w-full flex-col gap-8 px-4 py-6 sm:px-6 lg:gap-10 lg:px-8">
        <nav aria-label="Education sections" className="grid gap-3 sm:grid-cols-3">
          {sections.map(({ id, title, Icon, color }) => (
            <Link key={id} to={`/education#${id}`} className="group flex items-center gap-3 rounded-lg border border-border bg-surface p-4 transition hover:border-primary hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary">
              <Icon stroke={1.5} className={`size-8 shrink-0 ${color}`} aria-hidden="true" />
              <span className="font-(family-name:--font-heading) text-xl font-semibold">{title}</span>
              <IconArrowRight size={20} className="ml-auto shrink-0 text-primary" aria-hidden="true" />
            </Link>
          ))}
        </nav>

        <section id="learn-the-game" tabIndex={-1} aria-labelledby="learn-title" className="flex scroll-mt-6 flex-col gap-4 rounded-lg focus-visible:outline-2 focus-visible:outline-primary">
          <div className="flex items-center gap-3">
            <IconBook2 className="size-9 shrink-0 text-accent" stroke={1.5} aria-hidden="true" />
            <h2 id="learn-title" className={headingClass}>LEARN THE GAME</h2>
          </div>
          <p className="max-w-3xl text-text-soft">From the basics to the official laws, get to know the game from the referee’s point of view.</p>
          <div className="grid gap-4 md:grid-cols-3">
            <ResourceCard title="Football, made simple" description="Start with The IFAB’s plain-language guide to football rules." href="https://www.footballrules.com/" label="THE BASICS · THE IFAB" />
            <ResourceCard title="Laws of the Game" description="Explore the official laws, downloadable documents, and guidance for match officials." href="https://www.theifab.com/laws-of-the-game-documents/" label="OFFICIAL RESOURCE · THE IFAB" />
            <Link to="/quiz" className={resourceClass}>
              <p className="text-xs font-medium text-text-muted">PUT IT INTO PRACTICE</p>
              <h3 className={headingClass}>Respect is part of the game</h3>
              <p className="flex-1 text-sm text-text-soft">Work through five game-day moments and think about how your actions affect the referee.</p>
              <span className="flex items-center justify-between gap-2 pt-2 text-sm font-medium text-primary">Take the abuse quiz <IconArrowRight size={20} aria-hidden="true" /></span>
            </Link>
          </div>
        </section>

        <section id="mental-health" tabIndex={-1} aria-labelledby="mental-title" className="flex scroll-mt-6 flex-col gap-4 rounded-lg focus-visible:outline-2 focus-visible:outline-primary">
          <div className="flex items-center gap-3">
            <IconBrain className="size-9 shrink-0 text-danger" stroke={1.5} aria-hidden="true" />
            <h2 id="mental-title" className={headingClass}>MENTAL HEALTH</h2>
          </div>
          <p className="max-w-3xl text-text-soft">The person behind the whistle matters. Explore support and connections beyond match day.</p>
          <div className="grid gap-4 md:grid-cols-2">
            <ResourceCard title="Support for referees" description="Ref Support UK offers advice and a community dedicated to supporting grassroots match officials." href="https://refsupport.co.uk/" label="REF SUPPORT UK · ADVICE & COMMUNITY" />
            <ResourceCard title="Mental Health Champions" description="Read about The FA’s peer-support initiative for grassroots referees in England." href="https://www.thefa.com/news/2021/feb/03/mental-health-champions-grassroots-referees-20210203" label="THE FA · PEER SUPPORT" />
          </div>
        </section>

        <section id="abuse-videos" tabIndex={-1} aria-labelledby="videos-title" className="flex scroll-mt-6 flex-col gap-4 rounded-lg focus-visible:outline-2 focus-visible:outline-primary">
          <div className="flex items-center gap-3">
            <IconPlayerPlay className="size-9 shrink-0 text-info" stroke={1.5} aria-hidden="true" />
            <h2 id="videos-title" className={headingClass}>ABUSE VIDEOS</h2>
          </div>
          <p className="max-w-3xl text-text-soft">Stories from the original resource collection: the impact of abuse, and the people speaking up for referees.</p>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { id: 'ToB_t4sIiKo', tag: 'GRASSROOTS FOOTBALL', title: 'Referees speak about safety', description: 'BBC News coverage of the fears facing grassroots match officials.' },
              { id: 'aNx8o_HZcpk', tag: 'THE HUMAN IMPACT', title: 'Why referees walk away', description: 'A look at referee shortages and behaviour on the sidelines.' },
              { id: 'HRv2zZ97jpc', tag: 'SPEAKING UP', title: 'Standing up to bullying', description: 'A referee’s efforts to challenge bullying and make a difference.' },
            ].map(video => (
              <a key={video.id} href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" className={resourceClass}>
                <div className="flex h-28 items-center justify-center rounded-lg border border-border bg-info/10 text-info"><IconPlayerPlay size={44} stroke={1.5} aria-hidden="true" /></div>
                <p className="text-xs font-medium text-text-muted">{video.tag}</p>
                <h3 className={headingClass}>{video.title}</h3>
                <p className="flex-1 text-sm text-text-soft">{video.description}</p>
                <span className="flex items-center justify-between gap-2 pt-2 text-sm font-medium text-primary">Watch on YouTube <IconExternalLink size={20} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
