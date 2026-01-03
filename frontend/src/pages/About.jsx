import { Github, Linkedin, Twitter } from "lucide-react";

export default function About() {
  return (
    <div className="w-full max-w-5xl mx-auto pt-32 pb-12 px-6 flex flex-col md:flex-row items-center gap-12 min-h-screen">
      {/* Text Content */}
      <div className="flex-1 text-left animate-fade-in">
        <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-accent text-sm font-medium mb-6">
          Advanced AI Project
        </div>
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
          Bridging the <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-accent">
            Communication
          </span>{" "}
          Gap
        </h1>
        <p className="text-lg text-text-secondary leading-relaxed mb-8 max-w-xl">
          ASL Gesture Recognition is a cutting-edge final year project designed
          to assist the speech and hearing impaired. Using advanced Computer
          Vision and Deep Learning, we translate sign language gestures into
          text and speech in real-time.
        </p>

        {/* Project Credits */}
        <div className="mb-10 space-y-4">
          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/5 hover:border-accent/40 transition-colors group">
            <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">
              Tarees
            </h3>
            <p className="text-sm text-gray-400">
              ML/AI Engineer & Backend Developer
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Core architecture, Neural Networks, and API development.
            </p>
          </div>
          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/5 hover:border-accent/40 transition-colors group">
            <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">
              Farhan
            </h3>
            <p className="text-sm text-gray-400">
              Frontend Developer & AI Researcher
            </p>
            <p className="text-xs text-gray-500 mt-2">
              UI/UX Design, React integration, and Dataset curation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-10">
          <div className="p-4 bg-bg-secondary rounded-xl border border-white/5">
            <h3 className="text-xl font-bold mb-1">95%</h3>
            <p className="text-sm text-text-secondary">Accuracy Rate</p>
          </div>
          <div className="p-4 bg-bg-secondary rounded-xl border border-white/5">
            <h3 className="text-xl font-bold mb-1">Real-time</h3>
            <p className="text-sm text-text-secondary">Processing</p>
          </div>
        </div>

        <div className="flex gap-4">
          <button className="px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition">
            View Documentation
          </button>
          <div className="flex gap-2 items-center px-4">
            <Github className="text-gray-400 hover:text-white cursor-pointer transition" />
            <Linkedin className="text-gray-400 hover:text-white cursor-pointer transition" />
            <Twitter className="text-gray-400 hover:text-white cursor-pointer transition" />
          </div>
        </div>
      </div>

      {/* Visual / Image Section */}
      <div
        className="flex-1 relative animate-fade-in"
        style={{ animationDelay: "0.2s" }}
      >
        <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-bg-secondary">
          {/* Abstract Code/AI representation using CSS/Divs since I don't have a new image handy. 
                 Or could use a placeholder url if allowed, but safer to build a nice CSS graphic or use the user's uploaded image if relevant. 
                 The user just said "put data related to project". I'll make a nice gradient card.
             */}
          <div className="aspect-[4/5] bg-gradient-to-br from-gray-900 to-black p-8 flex flex-col justify-end">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 z-20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-bold">
                  AI
                </div>
                <div>
                  <div className="font-bold">Neural Network</div>
                  <div className="text-xs text-gray-400">
                    Processing Gestures
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-2 bg-white/20 rounded-full w-full overflow-hidden">
                  <div className="h-full bg-accent w-[90%]"></div>
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Confidence</span>
                  <span>98.2%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Decorative Glow */}
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent/20 rounded-full blur-[100px] -z-10"></div>
      </div>
    </div>
  );
}
