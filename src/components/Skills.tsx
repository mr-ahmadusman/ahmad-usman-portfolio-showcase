
import React, { useEffect, useRef, useState } from 'react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedSkills, setAnimatedSkills] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLElement>(null);

  const skills = [
    { name: 'HTML/CSS', percentage: 90, icon: '🎨', color: 'from-orange-500 to-red-500' },
    { name: 'JavaScript', percentage: 85, icon: '⚡', color: 'from-yellow-500 to-orange-500' },
    { name: 'ReactJS', percentage: 80, icon: '⚛️', color: 'from-blue-500 to-cyan-500' },
    { name: 'PHP/Laravel', percentage: 75, icon: '🔧', color: 'from-purple-500 to-pink-500' },
    { name: 'MySQL', percentage: 70, icon: '🗄️', color: 'from-green-500 to-blue-500' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate skills with staggered delay
          skills.forEach((_, index) => {
            setTimeout(() => {
              setAnimatedSkills(prev => new Set([...prev, index]));
            }, index * 200);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className={`transition-all duration-1000 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient font-poppins">
              My Skills
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-4"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Here are the technologies I work with and my proficiency levels
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="group hover:scale-105 transition-all duration-300"
                >
                  <div className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-border/50">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl">{skill.icon}</span>
                        <h3 className="text-xl font-semibold text-foreground">
                          {skill.name}
                        </h3>
                      </div>
                      <span className="text-2xl font-bold text-primary">
                        {animatedSkills.has(index) ? skill.percentage : 0}%
                      </span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="relative">
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out relative`}
                          style={{
                            width: animatedSkills.has(index) ? `${skill.percentage}%` : '0%'
                          }}
                        >
                          {/* Animated shine effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                        </div>
                      </div>
                      
                      {/* Skill level indicator */}
                      <div className="flex justify-between mt-2 text-sm text-muted-foreground">
                        <span>Beginner</span>
                        <span>Intermediate</span>
                        <span>Advanced</span>
                      </div>
                    </div>

                    {/* Hover effect overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Skills Tags */}
            <div className="mt-12 text-center">
              <h3 className="text-xl font-semibold mb-6 text-foreground">Other Technologies</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {['Git & GitHub', 'Responsive Design', 'REST APIs', 'Bootstrap', 'Tailwind CSS', 'Node.js Basics'].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium hover:bg-primary/20 transition-colors duration-300 cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
