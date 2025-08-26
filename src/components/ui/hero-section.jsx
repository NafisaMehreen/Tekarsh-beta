import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, Code, Database, Cloud } from 'lucide-react';

export const HeroSection = ({
  title = "Build something amazing",
  subtitle = "Create powerful applications with modern tools",
  description = "Transform your ideas into reality with our comprehensive development platform.",
  primaryAction = "Get Started",
  secondaryAction = "Learn More",
  onPrimaryClick,
  onSecondaryClick,
  features = []
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="py-20 sm:py-24 lg:py-32 min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-green-50">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Geometric Shapes - More visible and bouncy */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-green-400/40 to-blue-400/40 rounded-full blur-lg animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-gradient-to-r from-purple-400/40 to-pink-400/40 rounded-full blur-lg animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/6 w-20 h-20 bg-gradient-to-r from-yellow-400/40 to-orange-400/40 rounded-full blur-lg animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/3 right-1/3 w-28 h-28 bg-gradient-to-r from-cyan-400/40 to-teal-400/40 rounded-full blur-lg animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-16 h-16 bg-gradient-to-r from-rose-400/40 to-red-400/40 rounded-full blur-lg animate-float" style={{ animationDelay: '0.8s' }} />

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(34, 197, 94, 0.3) 1px, transparent 0)`,
            backgroundSize: '70px 70px',
            animation: 'grid-move 20s linear infinite'
          }} />
        </div>

        {/* Floating Tech Icons */}
        <div className="absolute top-20 left-20 animate-float" style={{ animationDelay: '0s' }}>
          <div className="p-3 bg-green-500/10 rounded-lg backdrop-blur-sm border border-green-500/20">
            <Code className="w-6 h-6 text-green-500" />
          </div>
        </div>
        <div className="absolute top-32 right-32 animate-float" style={{ animationDelay: '1s' }}>
          <div className="p-3 bg-blue-500/10 rounded-lg backdrop-blur-sm border border-blue-500/20">
            <Database className="w-6 h-6 text-blue-500" />
          </div>
        </div>
        <div className="absolute bottom-32 left-32 animate-float" style={{ animationDelay: '2s' }}>
          <div className="p-3 bg-purple-500/10 rounded-lg backdrop-blur-sm border border-purple-500/20">
            <Cloud className="w-6 h-6 text-purple-500" />
          </div>
        </div>
        <div className="absolute bottom-20 right-20 animate-float" style={{ animationDelay: '0.5s' }}>
          <div className="p-3 bg-orange-500/10 rounded-lg backdrop-blur-sm border border-orange-500/20">
            <Sparkles className="w-6 h-6 text-orange-500" />
          </div>
        </div>

        {/* Mouse-following gradient */}
        <div
          className="absolute w-96 h-96 bg-gradient-radial from-green-400/20 via-blue-400/10 to-transparent rounded-full blur-3xl pointer-events-none transition-all duration-300 ease-out"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Main Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-fade-in-up leading-tight" style={{ animationDelay: '0.1s' }}>
          {title === "From Vision to Reality" ? (
            <>
              From Vision to <span className="bg-gradient-to-r from-[#AFE1AF] to-[#50C878] bg-clip-text text-transparent">Reality</span>
            </>
          ) : (
            title
          )}
        </h1>

        {/* Subtitle with typewriter effect */}
        <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-muted-foreground mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {subtitle}
        </h2>

        {/* Description */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          {description}
        </p>

        {/* Enhanced Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={onPrimaryClick}
            className="bg-gradient-to-r from-[#AFE1AF] to-[#50C878] hover:from-[#9DD99D] hover:to-[#45B56D] text-white font-bold group flex items-center justify-center text-lg px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-green-500/25"
            aria-label={`${primaryAction} button`}
          >
            {primaryAction}
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          {secondaryAction && onSecondaryClick && (
            <button
              onClick={onSecondaryClick}
              className="bg-gradient-to-r from-[#AFE1AF] to-[#50C878] hover:from-[#9DD99D] hover:to-[#45B56D] text-white font-semibold flex items-center justify-center text-lg px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              aria-label={`${secondaryAction} button`}
            >
              {secondaryAction}
            </button>
          )}
        </div>

        {/* Enhanced Features */}
        {features.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            {features.map((feature, index) => (
              <div key={index} className="group flex items-center justify-center space-x-3 text-muted-foreground p-4 rounded-xl bg-white/50 backdrop-blur-sm border border-gray-200/50 hover:bg-white/70 transition-all duration-300 hover:scale-105">
                <div className="p-2 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-lg group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <span className="font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-green-400/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSection;