import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-8">
            <span className="text-neon-cyan">//</span> About Me
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div className="col-span-1">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-lg blur opacity-50"></div>
                <img 
                  src="https://github.com/codewithahsan.png" 
                  alt="Muhammad Ahsan Ayaz" 
                  className="relative rounded-lg w-full border border-white/10 bg-void-black"
                />
              </div>
              
              <div className="mt-8 space-y-4">
                <div className="p-4 border border-white/10 rounded bg-white/5">
                  <h3 className="text-neon-green font-mono text-sm mb-1">Location</h3>
                  <p className="text-gray-300">Stockholm, Sweden</p>
                </div>
                <div className="p-4 border border-white/10 rounded bg-white/5">
                  <h3 className="text-neon-purple font-mono text-sm mb-1">Role</h3>
                  <p className="text-gray-300">Principal Engineer</p>
                </div>
              </div>
            </div>
            
            <div className="col-span-1 md:col-span-2 space-y-6 text-lg text-gray-400 leading-relaxed">
              <p>
                <strong className="text-white">Hello! I'm Muhammad Ahsan Ayaz.</strong> I'm a Software Architect, Author, and Google Developer Expert (GDE) in Angular.
              </p>
              <p>
                I love helping the developer community by sharing my knowledge through blog posts, videos, and talks. I have over 10 years of experience building large-scale web applications and leading engineering teams.
              </p>
              <p>
                Currently, I work as a Principal Engineer, where I focus on frontend architecture, performance optimization, and developer experience. I'm also the author of the "Angular Cookbook" (Packt Publishing).
              </p>
              <p>
                My mission is to empower developers to build better software and advance their careers. Whether you're just starting out or looking to master advanced concepts, I'm here to help.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-8">
            <span className="text-neon-purple">//</span> Achievements
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Google Developer Expert", desc: "Recognized by Google for expertise in Angular and web technologies." },
              { title: "Published Author", desc: "Author of 'Angular Cookbook', a comprehensive guide to modern Angular development." },
              { title: "International Speaker", desc: "Speaker at major tech conferences including ng-conf, AngularConnect, and more." },
              { title: "Community Leader", desc: "Founder of Code with Ahsan, helping thousands of developers learn and grow." }
            ].map((item, i) => (
              <Card key={i} className="bg-void-black border border-white/10">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
