import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main className="relative">
      <div id="home"></div>
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-dark-surface border-t border-dark-border py-8">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Dark. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </footer>
    </main>
  )
}

