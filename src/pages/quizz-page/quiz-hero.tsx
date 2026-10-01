import PageHero from '../../components/PageHero'
import refQuizImg from '../../assets/imgs/ref-quiz-hue.png'

export default function QuizHero() {
  return (
    <PageHero
      title={<>ABUSE <span className="text-primary">QUIZ</span></>}
      description="Five game-day moments. Learn how to respect and protect the referee."
      image={refQuizImg}
      imageAlt="Referee thinking through a quiz at his desk"
      quiz
    />
  )
}
