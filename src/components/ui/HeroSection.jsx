
import { Camera } from "lucide-react";
import personalImage from "../../assets/personal.jpg";

function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10 md:px-8 md:py-16">

      {/* Main Hero Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 rounded-2xl border border-[#58303D] bg-[#21151B]/90 p-6 md:p-8">

        {/* Hero Text */}
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-[#EDEBE8] md:text-6xl">
            ESCAPE REALITY.
          </h2>

          <h2 className="text-4xl font-bold text-[#EFA3A3] md:text-6xl">
            FIND YOURSELF.
          </h2>

          <p className="mt-4 text-lg font-medium text-[#D6C4C9]">
            Discover stories, ideas, and inspiration to make your day more meaningful.
          </p>
        </div>

        {/* Personal Image */}
        <div className="flex items-center justify-center">
          <img
            src={personalImage}
            alt="Pawaret T."
            className="w-full h-auto max-h-[500px] object-contain rounded-xl"
          />
        </div>

        {/* About Me + Follow Me */}
        <div className="flex flex-col gap-4">

          <div>
            <h2 className="text-lg font-bold text-[#EFA3A3]">
              About Me
            </h2>

            <p className="mt-2 font-medium text-sm text-[#D6C4C9]">
              Hi, I'm Pawaret! Welcome to my personal blog.
              I'm passionate about gaming, movies, anime, and entertainment. I enjoy exploring different stories, discovering new experiences, and want to share things that inspire me.
              This blog is a place where I share my interests, thoughts, and favorite moments. I hope you find something interesting and enjoyable here!
            </p>

            <p className="mt-2 font-medium text-sm text-[#D6C4C9]">
              Thanks for stopping by!
            </p>
          </div>

          {/* Social Links */}
          <div>
            <h2 className="text-lg font-bold text-[#EFA3A3]">
              Follow Me
            </h2>

            <div className="flex items-center gap-2 mt-2">
              <Camera size={18} className="text-[#EFA3A3]" />
              <p className="font-medium text-sm text-[#D6C4C9]">
                : save_5pt
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export { HeroSection };
