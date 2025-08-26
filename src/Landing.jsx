import React from 'react';
import { Navbar } from './Navbar.jsx';
import { HeroSection } from './components/ui/hero-section.jsx';
import { Particles } from './components/ui/particles.jsx';

import { TekarshFooter } from './components/TekarshFooter.jsx';
import { TestimonialsMarquee } from './components/testimonials-marquee.jsx';

import { useNavigate } from 'react-router-dom';
import { Zap, Shield, BarChart, Lightbulb, Settings, Code, Database, CheckCircle, Users, Utensils, GraduationCap, DollarSign } from 'lucide-react';


export const Landing = () => {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    <div className="font-sans text-gray-900 scroll-smooth bg-white min-h-screen">

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50" role="navigation" aria-label="Main navigation">
        <Navbar onMenuClick={scrollToSection} />
      </nav>

      {/* Main Content */}
      <main role="main">
        {/* Hero Section */}
        <section aria-labelledby="hero-title" className="pt-[85px]">
          <HeroSection
            title="From Vision to Reality"
            subtitle="Transform your ideas into powerful, scalable solutions"
            description="A fully integrated software development company delivering the highest quality custom software, elite QA, and partner-centric client services."
            primaryAction="Let's Talk"
            onPrimaryClick={() => navigate('/contacts')}
            features={[
              {
                icon: <Zap className="w-5 h-5 text-primary" />,
                text: "High Performance"
              },
              {
                icon: <Shield className="w-5 h-5 text-primary" />,
                text: "Secure & Reliable"
              },
              {
                icon: <BarChart className="w-5 h-5 text-primary" />,
                text: "Scalable Solutions"
              }
            ]}
          />
        </section>
      </main>

      <div className='flex justify-center py-6'>
        <div className="md:px-100 text-center bg-white border-b-2 border-green-800"></div>
      </div>

      {/* Innovate and Optimize Section */}
      <section className="px-6 md:px-16 py-20 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Empowering Innovation */}
            <div className="relative">
              <Particles
                className="absolute inset-0"
                quantity={30}
                color="#22c55e"
                vx={0.1}
                vy={-0.1}
              />
              <div className="relative z-10 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-6">
                  <div className="p-3 bg-green-100 rounded-full mr-4">
                    <Lightbulb className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                    Empowering <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent font-bold">Innovation</span>
                  </h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  We build cutting-edge technology that solves real-world challenges and fuels scalable growth.
                </p>
              </div>
            </div>

            {/* Optimizing Operations */}
            <div className="relative">
              <Particles
                className="absolute inset-0"
                quantity={30}
                color="#3b82f6"
                vx={-0.1}
                vy={0.1}
              />
              <div className="relative z-10 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-6">
                  <div className="p-3 bg-blue-100 rounded-full mr-4">
                    <Settings className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                    Optimizing <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent font-bold">Operations</span>
                  </h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  We provide essential back-office services that streamline processes, enhance efficiency, and free you to focus on your core mission.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="flex flex-col md:flex-row items-center px-6 md:px-15 py-10 space-y-6 md:space-y-0 md:space-x-10 mt-20"
        style={{ backgroundColor: '#FAF9F6' }}
      >
        <div className="flex-1 space-y-4">
          <h3 className="text-5xl font-bold text-gray-900">
            Crafting cool things with{' '}
            <span className="bg-gradient-to-r from-[#097969] to-[#50C878] bg-clip-text text-transparent font-bold">great people</span>
          </h3>
          <p className="mt-6 mb-6 text-gray-700">
            At Tekarsh we power up with technology. We believe in teamwork,
            innovation, and dedication to craft extraordinary solutions for our
            clients. Our commitment and expertise drive us to exceed
            expectations every time.
          </p>
          <button
            onClick={() => navigate('/about')}
            className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] hover:from-[#086660] hover:to-[#9DD99D] text-white flex items-center justify-center transition-all duration-300 transform hover:scale-105 text-lg font-bold w-32 h-12 rounded-lg"
          >
            About us
          </button>

          <div className="grid grid-cols-3 gap-4 mt-4 text-gray-900">
            <div>
              <h4 className="mt-7 text-xl font-bold">100%</h4>
              <p className="text-sm">In-house & Independent</p>
            </div>
            <div>
              <h4 className="mt-7 text-xl font-bold">90%</h4>
              <p className="text-sm">Employee Retention</p>
            </div>
            <div>
              <h4 className="mt-7 text-xl font-bold">4.6/5</h4>
              <p className="text-sm">Glassdoor Rating</p>
            </div>
          </div>
        </div>
        <div className="mt-20 flex-1">
          <img
            src="Clients.jpg"
            alt="Team Image"
            className="rounded-xl shadow-lg"
          />
        </div>
      </section>

      {/* Our Team Section */}
      <section className="px-6 md:px-16 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Core Strength: The <span className="text-green-700">Tekarsh Team</span>
            </h2>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* Developers */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 group">
              <div className="bg-green-500 p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Code className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Developers</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Elite Engineers in Dhaka, rigorously screened for excellence.
              </p>
            </div>

            {/* BPO Data Analysts */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 group">
              <div className="bg-blue-500 p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Database className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">BPO Data Analysts</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Dedicated professionals ensuring high-quality service.
              </p>
            </div>

            {/* Quality Assurance */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 group">
              <div className="bg-purple-500 p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quality Assurance</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Relentless QA Engineers, guaranteeing software integrity.
              </p>
            </div>

            {/* Lean Leadership */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 group">
              <div className="bg-orange-500 p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Lean Leadership</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Cultivating top talent, fostering seamless global team unity.
              </p>
            </div>
          </div>

          {/* Industry Focus */}
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-8">Industry Focus</h3>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8">

              {/* Restaurant Tech */}
              <div className="flex items-center space-x-3 bg-red-50 px-6 py-4 rounded-full hover:bg-red-100 transition-colors duration-300">
                <div className="p-2 bg-red-500 rounded-full">
                  <Utensils className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-semibold text-gray-800">Restaurant Tech</span>
              </div>

              {/* EdTech */}
              <div className="flex items-center space-x-3 bg-indigo-50 px-6 py-4 rounded-full hover:bg-indigo-100 transition-colors duration-300">
                <div className="p-2 bg-indigo-500 rounded-full">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-semibold text-gray-800">EdTech</span>
              </div>

              {/* FinTech */}
              <div className="flex items-center space-x-3 bg-emerald-50 px-6 py-4 rounded-full hover:bg-emerald-100 transition-colors duration-300">
                <div className="p-2 bg-emerald-500 rounded-full">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-semibold text-gray-800">FinTech</span>
              </div>

            </div>
          </div>
        </div>
      </section>


      <section id="tech-stack" className="py-20 overflow-hidden" style={{ backgroundColor: '#FAF9F6' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              <span className="bg-gradient-to-r from-[#097969] to-[#50C878] bg-clip-text text-transparent">Our</span> Tech Stack
            </h2>
            <p className="text-lg md:text-xl text-gray-700">Battle‑tested technologies we use to ship reliable, scalable software.</p>
          </div>

          {/* Continuous Scrolling Tech Stack - BrainStation-23 Style */}
          <div className="relative">
            {/* Row 1 - Left to Right */}
            <div className="flex animate-scroll-left mb-8">
              {[
                'React', 'Next.js', 'Angular', 'Node.js', 'TypeScript', 'Python',
                'PostgreSQL', 'DynamoDB', 'AWS', 'Java', 'Docker', '.NET', 'JavaScript',
                'React', 'Next.js', 'Angular', 'Node.js', 'TypeScript', 'Python',
                'PostgreSQL', 'DynamoDB', 'AWS', 'Java', 'Docker', '.NET', 'JavaScript'
              ].map((tech, idx) => (
                <div
                  key={`left-${idx}`}
                  className="flex-shrink-0 mx-4 px-6 py-3 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
                >
                  <span className="text-gray-800 font-medium whitespace-nowrap text-sm md:text-base">
                    {tech}
                  </span>
                </div>
              ))}
            </div>

            {/* Row 2 - Right to Left */}
            <div className="flex animate-scroll-right mb-8">
              {[
                'Flutter', 'React Native', 'Vue.js', 'Spring Boot', 'MySQL',
                'Azure', 'Express.js', 'Tailwind CSS', 'MySQL', 'Ruby on Rails',
                'Flutter', 'React Native', 'Vue.js', 'Spring Boot', 'MySQL',
                'Azure', 'Express.js', 'Tailwind CSS', 'MySQL', 'Ruby on Rails'
              ].map((tech, idx) => (
                <div
                  key={`right-${idx}`}
                  className="flex-shrink-0 mx-4 px-6 py-3 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
                >
                  <span className="text-gray-800 font-medium whitespace-nowrap text-sm md:text-base">
                    {tech}
                  </span>
                </div>
              ))}
            </div>

            {/* Row 3 - Left to Right (Slower) */}
            {/* <div className="flex animate-scroll-left-slow">
              {[
                , 
                'Gatsby', 'Strapi', 'Prisma', 'Supabase', 'Vercel', 'Netlify',
                'Ruby on Rails', 'Symfony', 'FastAPI', 'NestJS', 'Svelte', 'Nuxt.js',
                'Gatsby', 'Strapi', 'Prisma', 'Supabase', 'Vercel', 'Netlify'
              ].map((tech, idx) => (
                <div
                  key={`left-slow-${idx}`}
                  className="flex-shrink-0 mx-4 px-6 py-3 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
                >
                  <span className="text-gray-700 font-medium whitespace-nowrap text-sm md:text-base">
                    {tech}
                  </span>
                </div>
              ))}
            </div> */}
          </div>
        </div>
      </section>

      {/* Testimonials moved from About page */}
      <TestimonialsMarquee />



      {/* Footer */}
      <TekarshFooter />
    </div>
  );
};
