import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal, Code, Cpu } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-white/10">
      {/* Background Grid & Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-void-black via-transparent to-void-black"></div>
      
      {/* Animated Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-[128px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-[128px] animate-pulse delay-1000"></div>

      <div className="container mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neon-green/30 bg-neon-green/10 text-neon-green text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green"></span>
            </span>
            New Course: Angular Pro Patterns
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            Build with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-neon-purple animate-gradient-x">
              Precision
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
            Master modern web development with Muhammad Ahsan Ayaz. 
            Google Developer Expert, Angular GDE, and Principal Engineer.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button className="h-12 px-8 bg-white text-void-black hover:bg-gray-200 font-bold text-base rounded-none border-l-4 border-neon-cyan">
              Start Learning
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" className="h-12 px-8 border-white/20 text-white hover:bg-white/10 font-mono text-base rounded-none">
              View Mentorship
            </Button>
          </div>

          <div className="pt-8 flex items-center gap-8 text-gray-500 font-mono text-sm">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-neon-purple" />
              <span>100+ Tutorials</span>
            </div>
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-neon-cyan" />
              <span>50k+ Students</span>
            </div>
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-neon-green" />
              <span>15+ Years Exp</span>
            </div>
          </div>
        </div>

        {/* Visual Element / Code Block */}
        <div className="relative hidden lg:block">
          <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-lg blur opacity-30"></div>
          <div className="relative bg-void-black border border-white/10 rounded-lg p-6 shadow-2xl">
            <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-2 text-xs text-gray-500 font-mono">ahsan.tsx</span>
            </div>
            
            <pre className="font-mono text-sm leading-relaxed">
              <code className="block">
                <span className="text-neon-purple">const</span> <span className="text-neon-cyan">Developer</span> = {"{"}
                {"\n"}  name: <span className="text-neon-green">"Muhammad Ahsan Ayaz"</span>,
                {"\n"}  role: <span className="text-neon-green">"Principal Engineer"</span>,
                {"\n"}  skills: [
                {"\n"}    <span className="text-neon-green">"Angular"</span>,
                {"\n"}    <span className="text-neon-green">"React"</span>,
                {"\n"}    <span className="text-neon-green">"Node.js"</span>,
                {"\n"}    <span className="text-neon-green">"Architecture"</span>
                {"\n"}  ],
                {"\n"}  mission: <span className="text-neon-purple">async</span> () {"=>"} {"{"}
                {"\n"}    <span className="text-neon-purple">await</span> <span className="text-neon-cyan">empowerCommunity</span>();
                {"\n"}    <span className="text-neon-purple">return</span> <span className="text-neon-green">"Future Built"</span>;
                {"\n"}  {"}"}
                {"\n"}{"}"}
              </code>
            </pre>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-void-black border border-neon-cyan p-4 rounded-lg shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-neon-cyan/20 flex items-center justify-center">
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="GDE" className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-mono">Certified</div>
                <div className="font-bold text-white">Google Developer Expert</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
