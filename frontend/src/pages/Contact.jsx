import { Mail, User, MessageSquare, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="w-full max-w-4xl mx-auto pt-32 pb-12 px-6 min-h-screen flex flex-col items-center animate-fade-in">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Get in{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">
            Touch
          </span>
        </h1>
        <p className="text-text-secondary text-lg max-w-xl mx-auto">
          Have questions about our research or want to collaborate? Send us a
          message below.
        </p>
      </div>

      <div className="w-full max-w-md bg-bg-secondary/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/20 rounded-full blur-[50px] pointer-events-none"></div>

        <form className="space-y-6 relative z-10">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 pl-1">
              Name
            </label>
            <div className="relative">
              <User
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                size={18}
              />
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-black/20 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 pl-1">
              Email
            </label>
            <div className="relative">
              <Mail
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                size={18}
              />
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-black/20 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2 pl-1">
              Message
            </label>
            <div className="relative">
              <MessageSquare
                className="absolute left-3 top-4 text-gray-500"
                size={18}
              />
              <textarea
                rows="4"
                placeholder="How can we help?"
                className="w-full bg-black/20 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
              ></textarea>
            </div>
          </div>

          <button
            type="button"
            className="w-full bg-accent hover:bg-accent-hover text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-accent/25"
          >
            Send Message <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
