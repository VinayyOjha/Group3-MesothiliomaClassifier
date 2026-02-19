import ModelDashboard from "./components/ModelDashboard"
import Nav from "./components/Nav"
import { SectionSeparator } from "./components/Separator"

function App() {
  return (
    <div className="max-w-4xl mx-auto min-h-screen border border-black/20"> 
        <div className=""></div> 
        <Nav />
        <SectionSeparator />
        <ModelDashboard />
        <SectionSeparator />
    </div>
  )
}
export default App
