import PageHero from '../components/PageHero'
import heroImage from '../assets/imgs/heroes/contact.png'

export default function ContactPage() {
  return (
    <PageHero
      title={<>GET IN <span className="text-primary">TOUCH</span></>}
      description="Have a question or a story to share? We’d love to hear from you."
      image={heroImage}
      imageAlt="Referee giving a thumbs up while reading emails at his computer"
    />
  )
}
