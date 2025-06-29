
import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: '20+', label: 'Projects Completed', icon: '🚀' },
    { number: '3+', label: 'Years Learning', icon: '📚' },
    { number: '5+', label: 'Technologies', icon: '💻' },
    { number: '100%', label: 'Dedication', icon: '⚡' },
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className={`transition-all duration-1000 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient font-poppins">
              About Me
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Image and Stats */}
            <div className="space-y-8">
              <div className="relative">
                <div className="w-full max-w-md mx-auto">
                  <img
                    src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&h=600&fit=crop"
                    alt="Ahmad working"
                    className="rounded-2xl shadow-2xl w-full object-cover"
                  />
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-xl">
                    CS
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <Card key={index} className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105 border-none bg-card/50 backdrop-blur-sm">
                    <CardContent className="p-0">
                      <div className="text-2xl mb-2">{stat.icon}</div>
                      <div className="text-2xl font-bold text-primary mb-1">{stat.number}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-foreground">
                  Hello! I'm Ahmad Usman 👋
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm a motivated Computer Science student with strong technical and communication skills. 
                  My goal is to become a professional full-stack developer and contribute to the tech industry.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Currently exploring advanced concepts in web development, I'm passionate about creating 
                  digital solutions that solve real-world problems. I believe in continuous learning and 
                  staying updated with the latest technologies.
                </p>
              </div>

              {/* Quick Facts */}
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-foreground">Quick Facts</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-primary text-xl">🎓</span>
                    <span className="text-muted-foreground">Computer Science Student at Riphah International University</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-primary text-xl">📍</span>
                    <span className="text-muted-foreground">Based in Lahore, Pakistan</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-primary text-xl">💡</span>
                    <span className="text-muted-foreground">Always excited to take on new challenges</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-primary text-xl">🚀</span>
                    <span className="text-muted-foreground">Looking for internship and collaboration opportunities</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
