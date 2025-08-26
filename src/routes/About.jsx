import React from 'react';
import { Navbar } from '../Navbar.jsx';
import { TekarshFooter } from '../components/TekarshFooter.jsx';
import { useNavigate } from 'react-router-dom';

import {
  Users, Code, Database, Shield, Award, Globe, CheckCircle,
  ArrowRight, Heart, Lightbulb, Star, Building, MapPin,
  Calendar, Trophy, Briefcase, Target, Zap, Eye, Rocket
} from 'lucide-react';


export const About = () => {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { number: "378+", label: "Team Members", icon: Users },
    { number: "10+", label: "Years Experience", icon: Award },
    { number: "50+", label: "Projects Delivered", icon: Trophy },
    { number: "92.7%", label: "Client Retention", icon: Star }
  ];

  const services = [
    {
      icon: Code,
      title: "Software Development",
      description: "Custom software solutions built with cutting-edge technologies and industry best practices.",
      features: ["Full-stack Development", "Mobile Applications", "Cloud Solutions", "API Development"]
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Comprehensive testing services ensuring your software meets the highest quality standards.",
      features: ["Automated Testing", "Manual Testing", "Performance Testing", "Security Testing"]
    },
    {
      icon: Database,
      title: "Data Services",
      description: "Professional data processing and analysis services to support your business operations.",
      features: ["Data Processing", "Business Intelligence", "Data Migration", "Analytics"]
    }
  ];

  const values = [
    {
      icon: Eye,
      title: "Our Vision",
      description: "To be the leading software development partner that transforms businesses through innovative technology solutions and exceptional service delivery."
    },
    {
      icon: Target,
      title: "Our Mission",
      description: "We exist to help businesses unlock their potential through technology, delivering exceptional software solutions that drive growth and innovation."
    },
    {
      icon: Heart,
      title: "Our Values",
      description: "We believe in people-first culture, continuous innovation, uncompromising quality, and building lasting partnerships with our clients worldwide."
    }
  ];

  const team = [
    {
      name: "Development Team",
      count: "60+",
      description: "Elite engineers with 7+ years average experience",
      icon: Code,
      color: "from-blue-500 to-blue-600"
    },
    {
      name: "Quality Assurance",
      count: "26",
      description: "Dedicated QA professionals ensuring zero critical bugs",
      icon: Shield,
      color: "from-green-500 to-green-600"
    },
    {
      name: "Data Analytics",
      count: "318",
      description: "BPO specialists providing 24/7 data processing services",
      icon: Database,
      color: "from-purple-500 to-purple-600"
    },
    {
      name: "Leadership",
      count: "12",
      description: "Experienced leaders guiding innovation and growth",
      icon: Users,
      color: "from-orange-500 to-orange-600"
    }
  ];

  return (
    <div className="font-sans text-gray-900 scroll-smooth bg-white min-h-screen">
      {/* Navigation */}
      <div className="fixed top-0 w-full z-50">
        <Navbar onMenuClick={scrollToSection} />
      </div>

      {/* Hero Section - Ollyo Style */}
      <section className="pt-[85px] bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-gray-900 leading-tight">
                About{' '}
                <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">
                  Tekarsh
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                We are a team of passionate developers, designers, and innovators dedicated to transforming
                your ideas into exceptional digital experiences.
              </p>
              <button
                onClick={() => navigate('/contacts')}
                className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] hover:from-[#086660] hover:to-[#9DD99D] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 inline-flex items-center"
              >
                Let's Work Together
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </div>
            <div className="relative">
              <img
                src="Clients.jpg"
                alt="Tekarsh Team"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-3 rounded-lg">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">4.9/5</div>
                    <div className="text-sm text-gray-600">Client Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center p-8 bg-gray-50 rounded-2xl hover:shadow-lg transition-all duration-300">
                  <div className="flex justify-center mb-4">
                    <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-4 rounded-xl">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="py-20 px-6 lg:px-8" style={{ backgroundColor: '#FAF9F6' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Who We <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Are</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our foundation is built on clear vision, focused mission, and strong values that guide everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                  <div className="flex justify-center mb-6">
                    <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-6 rounded-2xl">
                      <IconComponent className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What We <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Do</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer comprehensive software development services tailored to your business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-4 rounded-xl mr-4">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-600 mr-3 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-6 lg:px-8" style={{ backgroundColor: '#FAF9F6' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the talented professionals who make our success possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => {
              const IconComponent = member.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <div className="flex justify-center mb-6">
                    <div className={`bg-gradient-to-r ${member.color} p-6 rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{member.count}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{member.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            Why Choose <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Tekarsh</span>
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-12">
            Based in Dhaka, Bangladesh, we serve clients across the globe. Our strategic location allows us to provide
            cost-effective solutions while maintaining the highest quality standards and building lasting partnerships.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="p-6">
              <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-4 rounded-xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Global Presence</h3>
              <p className="text-gray-600">Serving clients in 15+ countries worldwide</p>
            </div>
            <div className="p-6">
              <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-4 rounded-xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600">Round-the-clock availability for our clients</p>
            </div>
            <div className="p-6">
              <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-4 rounded-xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Innovation First</h3>
              <p className="text-gray-600">Cutting-edge solutions for modern challenges</p>
            </div>
          </div>

          <button
            onClick={() => navigate('/contacts')}
            className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] hover:from-[#086660] hover:to-[#9DD99D] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 inline-flex items-center"
          >
            Start Your Project
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <TekarshFooter />
    </div>
  );
};
