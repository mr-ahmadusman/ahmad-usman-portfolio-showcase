
import React from 'react';
import { Button } from '@/components/ui/button';
import TypeWriter from '@/components/TypeWriter';

const Hero = () => {
  const handleDownloadCV = () => {
    // Create a dummy CV download - in real app, this would link to actual CV
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'Ahmad_Usman_CV.pdf';
    link.click();
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-bounce-slow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-bounce-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-bounce-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          {/* Left Side - Profile Photo */}
          <div className="flex justify-center lg:justify-center animate-fade-in-up order-2 lg:order-1">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] mx-auto rounded-full bg-gradient-to-br from-primary to-purple-600 p-1 animate-glow">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
                  alt="Ahmad Usman"
                  className="w-full h-full rounded-full object-cover animate-float"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 lg:w-20 lg:h-20 bg-green-500 rounded-full border-4 border-background flex items-center justify-center animate-pulse">
                <span className="text-white text-2xl lg:text-3xl">👋</span>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="text-center lg:text-left animate-fade-in-up order-1 lg:order-2" style={{ animationDelay: '0.3s' }}>
            {/* Name with Typing Animation */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold mb-6 font-poppins min-h-[1.2em]">
              <TypeWriter 
                text="Ahmad Usman" 
                speed={150}
                className="text-gradient"
              />
            </h1>
            
            <h2 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold mb-8 text-muted-foreground">
              Web Developer & Computer Science Student
            </h2>

            {/* Description */}
            <p className="text-base md:text-lg lg:text-xl xl:text-2xl mb-10 text-muted-foreground leading-relaxed max-w-2xl">
              Passionate about building beautiful and functional websites that make a difference in people's lives.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start items-center">
              <Button
                onClick={handleDownloadCV}
                size="lg"
                className="gradient-bg hover:shadow-xl transition-all duration-300 hover:scale-105 font-semibold text-lg lg:text-xl px-10 py-4 lg:px-12 lg:py-5"
              >
                <svg className="w-5 h-5 lg:w-6 lg:h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-4-4m4 4l4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Download CV
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105 font-semibold text-lg lg:text-xl px-10 py-4 lg:px-12 lg:py-5"
              >
                Let's Talk
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 lg:w-8 lg:h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
