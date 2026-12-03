import { Camera } from "lucide-react"
import personalImage from "../../assets/personal.jpg"
function HeroSection() {
    return (
      <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 px-4 py-10 md:px-8 md:py-16">
        <div>
      <h2 className="text-4xl font-bold text-gray-900 md:text-6xl">
      ESCAPE REALITY. 
      </h2>
      <h2 className="text-4xl font-bold text-red-900 md:text-6xl">
       FIND YOURSELF.
      </h2>
      <p className="mt-4 text-lg font-medium text-[#000000]">
         Discover stories, ideas, and inspiration to make your day more meaningful.
       </p>
      </div>
  
      <div className="flex items-center justify-center">
      <img
      src= {personalImage}
      alt = "Pawaret T."
      className="w-full h-auto max-h-[500px] object-contain rounded-2xl"
      />
      </div>
  
      
      {/* About Me */}
  <div className="flex flex-col gap-4">
    <div className="min-h-0 rounded-2xl border border-gray-200 bg-[#E0FFFF] p-4">
      <h2 className="text-lg font-bold text-gray-900">
        About Me
      </h2>
      <p className="mt-2 font-medium text-sm text-gray-600">
      Hi, I'm Pawaret! Welcome to my personal blog.
      I'm passionate about gaming, movies, anime, and entertainment. I enjoy exploring different stories, discovering new experiences, and want to share things that inspire me.
      This blog is a place where I share my interests, thoughts, and favorite moments. I hope you find something interesting and enjoyable here! 
     </p>
     <p className="mt-2 font-medium text-sm text-gray-600">
     Thanks for stopping by!
     </p>
    </div>
  
    {/* Social Links */}
    <div className="h-24 rounded-2xl border border-gray-200 bg-[#E0FFFF] p-4">
      <h2 className="text-lg font-bold text-gray-900">
        Follow Me
      </h2>
      <div className="flex items-center gap-2 mt-2">
      <Camera size={18} className="text-black" />
       <p className="font-medium text-sm text-gray-600">
       : save_5pt
       </p>
      </div>
    </div>
  </div>
       
  
  
    </section>
    )
  }
  export {HeroSection}