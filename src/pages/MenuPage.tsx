import Header from '../components/Header'
import Menu from '../components/Menu'
import Footer from '../components/Footer'

const MenuPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-20">
        <Menu />
      </main>
      <Footer />
    </div>
  )
}

export default MenuPage
