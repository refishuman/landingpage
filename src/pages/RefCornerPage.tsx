import PageHero from '../components/PageHero'
import heroImage from '../assets/imgs/heroes/ref-corner.png'

export default function RefCornerPage() {
  return (
    <PageHero
      title={<>REF <span className="text-primary">CORNER</span></>}
      description="Connect, share experiences, and support fellow referees."
      image={heroImage}
      imageAlt="Two referee friends enjoying a conversation"
    />
  )
}
