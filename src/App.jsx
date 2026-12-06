import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import Routes from "@/pages/Routes"

const App = () => {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <div className="min-h-screen bg-white">
      <Routes />
    </div>
  )
}

export default App