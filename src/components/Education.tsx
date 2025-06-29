
import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

const Education = () => {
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

  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "Riphah International University",
      location: "Lahore, Pakistan",
      period: "2021 - Present",
      status: "In Progress",
      description: "Currently pursuing my degree with focus on software development, data structures, algorithms, and modern web technologies.",
      gpa: "3.7/4.0",
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Database Management Systems",
        "Web Development",
        "Software Engineering",
        "Computer Networks"
      ],
      achievements: [
        "Dean's List (2 semesters)",
        "Web Development Club Member",
        "Hackathon Participant",
      ]
    }
  ];

  const certifications = [
    {
      title: "React.js Complete Course",
      provider: "Coursera",
      date: "2023",
      icon: "⚛️"
    },
    {
      title: "JavaScript ES6+ Certification",
      provider: "freeCodeCamp",
      date: "2023",
      icon: "🟨"
    },
    {
      title: "Responsive Web Design",
      provider: "freeCodeCamp",
      date: "2022",
      icon: "🎨"
    },
    {
      title: "Git & GitHub Fundamentals",
      provider: "Udemy",
      date: "2022",
      icon: "🔧"
    }
  ];

  return (
    <section ref={sectionRef} id="education" className="py-20">
      <div className="container mx-auto px-6">
        <div className={`transition-all duration-1000 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient font-poppins">
              Education
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-4"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              My academic journey and continuous learning path
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Main Education */}
            <div className="mb-16">
              {education.map((edu, index) => (
                <Card key={index} className="mb-8 border-none shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-3 gap-8">
                      {/* Left Column - Main Info */}
                      <div className="md:col-span-2">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold text-foreground mb-2">
                              {edu.degree}
                            </h3>
                            <h4 className="text-xl text-primary font-semibold mb-1">
                              {edu.institution}
                            </h4>
                            <p className="text-muted-foreground mb-2">
                              📍 {edu.location}
                            </p>
                            <div className="flex items-center space-x-4">
                              <span className="text-muted-foreground">📅 {edu.period}</span>
                              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium dark:bg-green-900 dark:text-green-300">
                                {edu.status}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">{edu.gpa}</div>
                            <div className="text-sm text-muted-foreground">GPA</div>
                          </div>
                        </div>

                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {edu.description}
                        </p>

                        {/* Achievements */}
                        <div className="mb-6">
                          <h5 className="font-semibold text-foreground mb-3">🏆 Achievements</h5>
                          <div className="space-y-2">
                            {edu.achievements.map((achievement, i) => (
                              <div key={i} className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-primary rounded-full"></div>
                                <span className="text-muted-foreground">{achievement}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right Column - Relevant Coursework */}
                      <div>
                        <h5 className="font-semibold text-foreground mb-4">📚 Relevant Coursework</h5>
                        <div className="space-y-2">
                          {edu.coursework.map((course, i) => (
                            <div
                              key={i}
                              className="px-3 py-2 bg-muted rounded-lg text-sm text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors duration-200"
                            >
                              {course}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
                Certifications & Online Learning
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {certifications.map((cert, index) => (
                  <Card
                    key={index}
                    className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:scale-105 border-none bg-card/50"
                  >
                    <CardContent className="p-0">
                      <div className="text-4xl mb-4">{cert.icon}</div>
                      <h4 className="font-semibold text-foreground mb-2 leading-tight">
                        {cert.title}
                      </h4>
                      <p className="text-sm text-primary font-medium mb-1">
                        {cert.provider}
                      </p>
                      <p className="text-xs text-muted-foreground">{cert.date}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Learning Philosophy */}
            <div className="mt-16 text-center">
              <Card className="p-8 bg-gradient-to-r from-primary/10 to-purple-500/10 border-none">
                <CardContent className="p-0">
                  <h3 className="text-xl font-semibold mb-4 text-foreground">
                    🌱 Continuous Learning
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    "I believe in lifelong learning and staying updated with the latest technologies. 
                    Every day is an opportunity to learn something new and improve my skills as a developer."
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
