import { motion } from "motion/react";
import { 
  Twitter, 
  ChevronRight, 
  Terminal, 
  Users, 
  Layout, 
  ShieldCheck, 
  PenTool, 
  ExternalLink,
  MessageSquare,
  Globe
} from "lucide-react";

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  const skills = [
    { name: "Content Architecture", icon: <PenTool className="w-4 h-4" />, color: "bg-cyan-400" },
    { name: "Community Moderation", icon: <Users className="w-4 h-4" />, color: "bg-blue-500" },
    { name: "UI/UX Design", icon: <Layout className="w-4 h-4" />, color: "bg-cyan-400" },
    { name: "Web3 Ecosystem Support", icon: <Globe className="w-4 h-4" />, color: "bg-blue-500" },
    { name: "Full-Stack Development", icon: <Terminal className="w-4 h-4" />, color: "bg-cyan-400" },
    { name: "Conflict Resolution", icon: <ShieldCheck className="w-4 h-4" />, color: "bg-blue-500" },
  ];

  return (
    <div className="relative min-h-screen selection:bg-cyan-500/30">
      {/* Background Orbs */}
      <div className="orb orb-1 w-[400px] h-[400px] bg-cyan-400 -top-24 -left-24 animate-orb" />
      <div className="orb orb-2 w-[300px] h-[300px] bg-blue-500 bottom-0 right-0 animate-orb" style={{ animationDelay: '2s' }} />
      <div className="orb orb-3 w-[250px] h-[250px] bg-purple-500 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10" />

      <motion.div 
        className="max-w-6xl mx-auto px-6 py-12 lg:h-screen lg:flex lg:flex-col lg:justify-between relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.header variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start gap-4">
          <div className="space-y-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
              Harrison <span className="text-gradient">Chukwuemeka</span>
            </h1>
            <p className="text-cyan-400 font-medium tracking-[0.2em] uppercase text-[10px] md:text-xs">
              Digital Architect & Web3 Advocate
            </p>
          </div>
          <div className="flex gap-4">
            <div className="glass px-4 py-2 text-xs font-semibold border border-cyan-900/30 text-cyan-100 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Available for Hire
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="grid grid-cols-1 md:grid-cols-12 gap-8 flex-grow my-12">
          {/* Left Column */}
          <div className="md:col-span-12 lg:col-span-5 flex flex-col gap-8">
            <motion.div variants={itemVariants} className="glass p-8 flex-1 flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <MessageSquare size={80} />
              </div>
              <h3 className="text-cyan-400 text-xs font-bold uppercase mb-4 tracking-wider flex items-center gap-2">
                <ChevronRight size={14} />
                About Me
              </h3>
              <p className="text-lg leading-relaxed text-gray-300">
                I am a dedicated digital professional specializing in content strategy, 
                community growth, and modern web development. I bridge the gap between 
                technical infrastructure and human engagement within the Web3 ecosystem.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-cyan-400/80">
                <span>#Web3</span>
                <span>#Community</span>
                <span>#Design</span>
                <span>#Development</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass p-6 flex items-center justify-between border-cyan-500/20 glow group hover:border-cyan-500/40 transition-colors">
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Direct Access</span>
                <span className="text-xl font-bold">Connect on X</span>
              </div>
              <a 
                href="https://x.com/ZZD8_" 
                target="_blank" 
                rel="noreferrer"
                className="bg-cyan-500 hover:bg-cyan-400 text-black rounded-full p-4 transition-all hover:scale-110 active:scale-95 shadow-lg shadow-cyan-500/20"
              >
                <Twitter className="w-6 h-6 fill-current" />
              </a>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="md:col-span-12 lg:col-span-7 grid grid-rows-1 lg:grid-rows-2 gap-8">
            {/* Expertise Grid */}
            <motion.div variants={itemVariants} className="glass p-8">
              <h3 className="text-cyan-400 text-xs font-bold uppercase mb-6 tracking-wider flex items-center gap-2">
                <ChevronRight size={14} />
                Core Expertise
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
                {skills.map((skill, index) => (
                  <div key={index} className="flex items-center space-x-4 group">
                    <div className={`${skill.color} p-2 rounded-lg text-black group-hover:scale-110 transition-transform`}>
                      {skill.icon}
                    </div>
                    <span className="text-gray-200 text-sm md:text-base font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Experience Card */}
            <motion.div variants={itemVariants} className="glass p-8 relative overflow-hidden group">
              <h3 className="text-cyan-400 text-xs font-bold uppercase mb-6 tracking-wider flex items-center gap-2">
                <ChevronRight size={14} />
                Featured Experience
              </h3>
              <div className="space-y-6">
                <div className="border-l-2 border-cyan-500/30 pl-6 relative">
                  <div className="absolute w-3 h-3 bg-cyan-500 rounded-full -left-[7px] top-2 glow" />
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xl font-bold">OneBullEx</h4>
                    <span className="text-[10px] bg-white/5 border border-white/10 px-2 py-1 rounded text-gray-400 uppercase">Past Role</span>
                  </div>
                  <p className="text-sm text-cyan-400 font-semibold mb-3">Community Moderator</p>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-lg">
                    Managed high-volume discussions, enforced safety protocols, and 
                    maintained platform integrity for an evolving Web3 user base. 
                    Ensured a safe, welcoming, and productive environment.
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 opacity-[0.03] font-black text-8xl md:text-9xl select-none group-hover:opacity-[0.05] transition-opacity">
                WORK
              </div>
            </motion.div>
          </div>
        </main>

        {/* Footer */}
        <motion.footer variants={itemVariants} className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-8 gap-4 text-gray-500 text-[10px] tracking-widest uppercase">
          <p>© 2026 Harrison Chukwuemeka — Digital Portfolio</p>
          <div className="flex space-x-8">
            <span className="hover:text-cyan-400 transition-colors cursor-default">Design</span>
            <span className="hover:text-cyan-400 transition-colors cursor-default">Content</span>
            <span className="hover:text-cyan-400 transition-colors cursor-default">Moderation</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <ExternalLink size={12} />
            <a href="https://x.com/ZZD8_" target="_blank" rel="noreferrer" className="hover:text-cyan-200 transition-colors">XZZD8_</a>
          </div>
        </motion.footer>
      </motion.div>
    </div>
  );
}
