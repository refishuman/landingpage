import PageHero from '../components/PageHero'
import heroImage from '../assets/imgs/heroes/about.png'

export default function AboutPage() {
  return (
    <PageHero
      title={<>ABOUT <span className="text-primary">US</span></>}
      description="The human side of football. Meet the heart behind Ref is Human."
      image={heroImage}
      imageAlt="Young brown-haired creator of Ref is Human"
    />
  )
}
