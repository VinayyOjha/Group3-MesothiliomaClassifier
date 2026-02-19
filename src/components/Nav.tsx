interface NavProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

const Nav = ({ activeSection, setActiveSection }: NavProps) => {
  const items = [
    "Abstract",
    "Visualization",
    "Dataset",
    "Conclusion",
    "Members",
  ]

  return (
    <div className="w-full pt-6 px-6">
      <div className="
        grid grid-cols-2 gap-y-2 gap-x-4 text-sm
        sm:flex sm:flex-wrap sm:gap-2
      ">
        {items.map((item, index) => (
          <div key={item} className="flex items-center gap-2">
            <span
              onClick={() => setActiveSection(item)}
              className={`cursor-pointer transition-all duration-200
                ${
                  activeSection === item
                    ? "text-blue-500 underline underline-offset-4"
                    : "text-blue-400 hover:text-gray-400"
                }`}
            >
              {item}
            </span>

            {/* Show // only on desktop */}
            {index !== items.length - 1 && (
              <span className="hidden sm:inline">//</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Nav
