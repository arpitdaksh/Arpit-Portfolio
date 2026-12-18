import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import EducationExperience from '@/components/sections/EducationExperience'
import AchievementsLeadership from '@/components/sections/AchievementsLeadership'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <EducationExperience />
      <AchievementsLeadership />
      <Contact />
    </div>
  )
}
