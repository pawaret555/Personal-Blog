import {  Briefcase, GitBranch, Globe  } from "lucide-react"

function Footer() {
  return (
    <footer className="bg-[#EDEBE8] px-4 py-8 md:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        <div className="flex items-center gap-4">
          <p className="text-sm text-gray-800">
            Get in touch
          </p>

          <Briefcase size={18} className="text-black" />
          <GitBranch size={18} className="text-black" />
          <Globe size={18} className="text-black" />
        </div>

        <a
          href="#"
          className="text-sm text-gray-800 underline"
        >
          Home page
        </a>

      </div>
    </footer>
  )
}

export { Footer }
