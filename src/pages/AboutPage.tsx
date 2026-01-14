import Header from '../components/Header'
import AboutText from '../components/AboutText'
import Footer from '../components/Footer'

const AboutPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-20">
        <AboutText />
      </main>
      <Footer />
    </div>
  )
}

export default AboutPage
