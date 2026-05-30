import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FloatingContact from '../components/FloatingContact'

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-brand-charcoal">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}

export default MainLayout
