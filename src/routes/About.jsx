import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Navbar } from '../Navbar.jsx';
import { TekarshFooter } from '../components/TekarshFooter.jsx';
import { useNavigate } from 'react-router-dom';

import {
  Users, Code, Database, Shield, Award, Globe, CheckCircle,
  ArrowRight, Heart, Lightbulb, Star, Building, MapPin,
  Calendar, Trophy, Briefcase, Target, Zap, Eye, Rocket
} from 'lucide-react';

// Styled Components for What We Do Section
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
`;

const ServicesSection = styled.section`
  padding: 5rem 1.5rem;
  background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 80%, rgba(9, 121, 105, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(175, 225, 175, 0.1) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 4rem;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const Title = styled.h2`
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  color: #1f2937;
  margin-bottom: 1.5rem;
  line-height: 1.2;

  .gradient-text {
    background: linear-gradient(135deg, #097969 0%, #AFE1AF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: #6b7280;
  max-width: 48rem;
  margin: 0 auto;
  line-height: 1.7;
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const ServiceCard = styled.div`
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 1.5rem;
  padding: 2.5rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  animation: ${fadeInUp} 0.8s ease-out;
  animation-delay: ${props => props.delay || '0s'};
  animation-fill-mode: both;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #097969, #AFE1AF);
    transform: scaleX(0);
    transition: transform 0.4s ease;
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
    
    &::before {
      transform: scaleX(1);
    }
  }

  &:hover .service-icon {
    animation: ${pulse} 1s ease-in-out infinite;
  }

  &:hover .service-features {
    transform: translateY(0);
    opacity: 1;
  }
`;

const ServiceHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const IconWrapper = styled.div`
  background: linear-gradient(135deg, #097969 0%, #AFE1AF 100%);
  padding: 1rem;
  border-radius: 1rem;
  margin-right: 1rem;
  box-shadow: 0 8px 25px rgba(9, 121, 105, 0.3);
  transition: all 0.3s ease;
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
`;

const ServiceDescription = styled.p`
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 1rem;
`;

const FeaturesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  transform: translateY(10px);
  opacity: 0.8;
  transition: all 0.3s ease;
`;

const FeatureItem = styled.li`
  display: flex;
  align-items: center;
  margin-bottom: 0.75rem;
  font-size: 0.9rem;
  color: #4b5563;

  &:last-child {
    margin-bottom: 0;
  }

  .check-icon {
    color: #10b981;
    margin-right: 0.75rem;
    flex-shrink: 0;
  }
`;

const FloatingElement = styled.div`
  position: absolute;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(9, 121, 105, 0.1), rgba(175, 225, 175, 0.1));
  animation: ${float} 6s ease-in-out infinite;
  z-index: 0;

  &:nth-child(1) {
    top: 10%;
    left: 10%;
    animation-delay: 0s;
  }

  &:nth-child(2) {
    top: 60%;
    right: 10%;
    animation-delay: 2s;
  }

  &:nth-child(3) {
    bottom: 20%;
    left: 20%;
    animation-delay: 4s;
  }
`;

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

      {/* Services Section - Styled Components */}
      <ServicesSection>
        <FloatingElement />
        <FloatingElement />
        <FloatingElement />
        
        <Container>
          <SectionHeader>
            <Title>
              What We <span className="gradient-text">Do</span>
            </Title>
            <Subtitle>
              We offer comprehensive software development services tailored to your business needs, 
              combining innovation with reliability to deliver exceptional results.
            </Subtitle>
          </SectionHeader>

          <ServicesGrid>
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <ServiceCard key={index} delay={`${index * 0.2}s`}>
                  <ServiceHeader>
                    <IconWrapper className="service-icon">
                      <IconComponent size={32} color="white" />
                    </IconWrapper>
                    <ServiceTitle>{service.title}</ServiceTitle>
                  </ServiceHeader>
                  
                  <ServiceDescription>{service.description}</ServiceDescription>
                  
                  <FeaturesList className="service-features">
                    {service.features.map((feature, featureIndex) => (
                      <FeatureItem key={featureIndex}>
                        <CheckCircle className="check-icon" size={16} />
                        <span>{feature}</span>
                      </FeatureItem>
                    ))}
                  </FeaturesList>
                </ServiceCard>
              );
            })}
          </ServicesGrid>
        </Container>
      </ServicesSection>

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
