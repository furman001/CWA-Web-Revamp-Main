import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import Features from "@/components/Features";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Features />
      
      {/* Newsletter Section */}
      <section className="py-24 border-t border-white/10 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(188,19,254,0.1)_0%,transparent_70%)]"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join the <span className="text-neon-green">Community</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8">
            Get the latest tutorials, articles, and course updates delivered straight to your inbox. No spam, just code.
          </p>
          
          <form className="max-w-md mx-auto flex gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-neon-cyan transition-colors"
            />
            <button className="bg-neon-cyan text-void-black font-bold px-6 py-3 rounded hover:bg-neon-cyan/90 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
}
