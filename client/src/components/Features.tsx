import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Users, Video, Mic, ArrowUpRight } from "lucide-react";

const features = [
  {
    title: "Mentorship",
    description: "One-on-one guidance to accelerate your career growth and master complex engineering concepts.",
    icon: Users,
    color: "text-neon-cyan",
    gradient: "from-neon-cyan/20 to-transparent"
  },
  {
    title: "Courses",
    description: "In-depth video courses covering Angular, React, System Design, and modern web architecture.",
    icon: BookOpen,
    color: "text-neon-purple",
    gradient: "from-neon-purple/20 to-transparent"
  },
  {
    title: "YouTube Content",
    description: "Weekly tutorials, live coding sessions, and tech talks for the developer community.",
    icon: Video,
    color: "text-neon-green",
    gradient: "from-neon-green/20 to-transparent"
  },
  {
    title: "Public Speaking",
    description: "International speaker at conferences sharing insights on web performance and scalability.",
    icon: Mic,
    color: "text-white",
    gradient: "from-white/20 to-transparent"
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-void-black relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="text-neon-cyan">//</span> Expertise
          </h2>
          <p className="text-gray-400 max-w-2xl text-lg">
            Sharing knowledge through multiple channels to help you become a world-class engineer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-void-black border border-white/10 hover:border-white/30 transition-all duration-300 group relative overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-b ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 ${feature.color}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl font-bold text-white flex items-center justify-between">
                  {feature.title}
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
              
              {/* Bottom Gradient Bar */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient.replace('/20', '')} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
