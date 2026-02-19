import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import ModelDashboard from "./components/ModelDashboard"
import Nav from "./components/Nav"
import { SectionSeparator } from "./components/Separator"
import Abstract from "./components/Abstract"
import Dataset from "./components/DataSetSection"
import Members from "./components/Members"
import Conclusion from "./components/Conclusion"

function App() {
  const [activeSection, setActiveSection] = useState("Visualization")

  const renderSection = () => {
    switch (activeSection) {
      case "Abstract":
        return <Abstract />
      case "Dataset":
        return <Dataset />
      case "Models":
        return <div>Models Content</div>
      case "Visualization":
        return <ModelDashboard />
      case "Conclusion":
        return <Conclusion />
      case "Members":
        return <Members />
      default:
        return null
    }
  }

  return (
    <div className="max-w-4xl mx-auto min-h-screen font-mono border border-black/20">
      <Nav
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      <SectionSeparator />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35 }}
          className="p-6"
        >
          {renderSection()}
        </motion.div>
      </AnimatePresence>

      <SectionSeparator />
    </div>
  )
}

export default App
