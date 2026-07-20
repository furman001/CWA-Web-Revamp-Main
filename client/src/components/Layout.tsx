import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Github, Twitter, Linkedin, Youtube } from "lucide-react";
import { useState } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Mentorship", href: "/mentorship" },
    { label: "Courses", href: "/courses" },
    { label: "Blog", href: "/blog" },
    { label: "Talks", href: "/talks" },
    { label: "About", href: "/about" },
  ];

  return (
    <div className="min-h-screen bg-void-black text-white font-sans selection:bg-neon-cyan selection:text-void-black flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-void-black/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-md flex items-center justify-center text-void-black font-mono font-bold text-lg group-hover:scale-110 transition-transform">
                CA
              </div>
              <span className="font-mono font-bold text-lg tracking-tight group-hover:text-neon-cyan transition-colors">
                CodeWithAhsan
              </span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a className="text-sm font-medium text-gray-400 hover:text-white transition-colors relative group">
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-cyan group-hover:w-full transition-all duration-300" />
                </a>
              </Link>
            ))}
          </nav>

          {/* CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              className="hidden md:flex border-neon-green text-neon-green hover:bg-neon-green hover:text-void-black font-mono text-xs uppercase tracking-wider"
            >
              <Youtube className="w-4 h-4 mr-2" />
              Subscribe
            </Button>
            
            <button 
              className="md:hidden text-white hover:text-neon-cyan transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-void-black">
            <nav className="flex flex-col p-4 gap-4">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <a 
                    className="text-lg font-medium text-gray-400 hover:text-neon-cyan transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </Link>
              ))}
              <Button 
                className="w-full bg-neon-green text-void-black hover:bg-neon-green/90 font-mono"
              >
                Subscribe on YouTube
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-void-black py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-gradient-to-br from-neon-cyan to-neon-purple rounded flex items-center justify-center text-void-black font-mono font-bold text-xs">
                  CA
                </div>
                <span className="font-mono font-bold text-lg">CodeWithAhsan</span>
              </div>
              <p className="text-gray-400 text-sm max-w-md">
                Empowering developers to build the future. Tutorials, mentorship, and deep dives into modern web technologies.
              </p>
            </div>
            
            <div>
              <h4 className="font-mono font-bold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Courses</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Mentorship</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Community</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono font-bold text-white mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors"><Github className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors"><Linkedin className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-neon-cyan transition-colors"><Youtube className="w-5 h-5" /></a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-mono">
            <p>&copy; {new Date().getFullYear()} Muhammad Ahsan Ayaz. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
