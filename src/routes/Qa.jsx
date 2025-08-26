import React from 'react';
import { Navbar } from '../Navbar.jsx';
import { TekarshFooter } from '../components/TekarshFooter.jsx';
import { useNavigate } from 'react-router-dom';
import {
  Shield, Bug, CheckCircle, Target, Users, Monitor,
  ArrowRight, TestTube, Search, FileCheck,
  Clock, Award, Lightbulb, Layers, Rocket
} from 'lucide-react';

export const Qa = () => {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      icon: TestTube,
      title: "Automated Testing",
      description: "Comprehensive automated testing solutions that ensure consistent quality and faster release cycles.",
      features: ["Unit Testing", "Integration Testing", "Regression Testing", "Performance Testing"],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Search,
      title: "Manual Testing",
      description: "Thorough manual testing by experienced QA engineers to catch issues that automation might miss.",
      features: ["Functional Testing", "Usability Testing", "Exploratory Testing", "User Acceptance Testing"],
      color: "from-green-500 to-green-600"
    },
    {
      icon: Shield,
      title: "Security Testing",
      description: "Comprehensive security assessments to protect your applications from vulnerabilities and threats.",
      features: ["Vulnerability Assessment", "Penetration Testing", "Security Audits", "Compliance Testing"],
      color: "from-red-500 to-red-600"
    },
    {
      icon: Monitor,
      title: "Performance Testing",
      description: "Load and performance testing to ensure your applications can handle real-world usage scenarios.",
      features: ["Load Testing", "Stress Testing", "Volume Testing", "Scalability Testing"],
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: FileCheck,
      title: "Test Planning & Strategy",
      description: "Comprehensive test planning and strategy development tailored to your project requirements.",
      features: ["Test Strategy", "Test Planning", "Risk Assessment", "Quality Metrics"],
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: Bug,
      title: "Bug Tracking & Reporting",
      description: "Detailed bug tracking and comprehensive reporting to ensure all issues are identified and resolved.",
      features: ["Bug Documentation", "Issue Tracking", "Quality Reports", "Test Metrics"],
      color: "from-teal-500 to-teal-600"
    }
  ];

  const process = [
    {
      step: "01",
      title: "Requirement Analysis",
      description: "We analyze your project requirements and develop a comprehensive testing strategy tailored to your needs.",
      icon: Lightbulb
    },
    {
      step: "02",
      title: "Test Planning",
      description: "Our team creates detailed test plans, test cases, and testing schedules to ensure thorough coverage.",
      icon: Layers
    },
    {
      step: "03",
      title: "Test Execution",
      description: "We execute both automated and manual tests, continuously monitoring and reporting on quality metrics.",
      icon: TestTube
    },
    {
      step: "04",
      title: "Quality Assurance",
      description: "Final quality assurance and sign-off to ensure your software meets the highest standards before release.",
      icon: Rocket
    }
  ];



  const stats = [
    { number: "99.9%", label: "Bug Detection Rate", icon: Target },
    { number: "24/7", label: "Testing Support", icon: Clock },
    { number: "100%", label: "Client Satisfaction", icon: Award },
    { number: "Zero", label: "Critical Bugs", icon: Shield }
  ];

  return (
    <div className="font-sans text-gray-900 scroll-smooth bg-white min-h-screen">
      {/* Navigation */}
      <div className="fixed top-0 w-full z-50">
        <Navbar onMenuClick={scrollToSection} />
      </div>

      {/* Hero Section - Vivasoft Style */}
      <section className="pt-[85px] bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#097969] to-[#AFE1AF] rounded-full text-white font-medium mb-6">
                <Shield className="w-4 h-4 mr-2" />
                Quality Assurance Services
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-gray-900 leading-tight">
                Quality{' '}
                <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">
                  Assurance
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                Ensure your software meets the highest standards with our comprehensive QA testing services and quality assurance solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/contacts')}
                  className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] hover:from-[#086660] hover:to-[#9DD99D] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
                >
                  Start Testing
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 hover:text-gray-900 font-semibold px-8 py-4 rounded-xl transition-all duration-300"
                >
                  View Services
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] rounded-2xl p-8 shadow-2xl">
                <div className="bg-white rounded-xl p-6">
                  <div className="grid grid-cols-2 gap-4">
                    {stats.map((stat, index) => {
                      const IconComponent = stat.icon;
                      return (
                        <div key={index} className="text-center p-4">
                          <div className="flex justify-center mb-2">
                            <IconComponent className="w-6 h-6 text-gray-600" />
                          </div>
                          <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                          <div className="text-sm text-gray-600">{stat.label}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 lg:px-8" style={{ backgroundColor: '#FAF9F6' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive quality assurance services to ensure your software meets the highest standards of quality and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <div className="flex items-center mb-6">
                    <div className={`bg-gradient-to-r ${service.color} p-4 rounded-xl mr-4 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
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

      {/* Process Section */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our QA <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a proven methodology that ensures comprehensive testing and quality assurance throughout your project lifecycle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="text-center relative">
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-6 rounded-2xl">
                        <IconComponent className="w-10 h-10 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 bg-white border-4 border-gray-100 rounded-full w-8 h-8 flex items-center justify-center">
                        <span className="text-sm font-bold text-gray-900">{step.step}</span>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-[#097969] to-[#AFE1AF] transform -translate-x-1/2"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>



      {/* Why Choose Us Section */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
                Why Choose <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Tekarsh QA</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Our commitment to quality and security sets us apart, ensuring your software meets the highest standards before release.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-2 rounded-lg flex-shrink-0">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Zero Critical Bugs</h3>
                    <p className="text-gray-600">Our rigorous testing processes ensure zero critical bugs reach production.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-2 rounded-lg flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">24/7 Testing Support</h3>
                    <p className="text-gray-600">Round-the-clock testing support to meet your project deadlines.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-2 rounded-lg flex-shrink-0">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Expert QA Team</h3>
                    <p className="text-gray-600">Experienced QA engineers with deep expertise in testing methodologies.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="Clients.jpg"
                alt="QA Team"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-3 rounded-lg">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">99.9% Accuracy</div>
                    <div className="text-sm text-gray-600">Bug Detection Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-8 bg-gradient-to-r from-[#097969] to-[#AFE1AF] relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Ready to Ensure Quality?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Let's discuss your testing requirements and ensure your software meets the highest quality standards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/contacts')}
              className="bg-white text-gray-900 hover:bg-gray-100 font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
            >
              Start Testing Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button
              onClick={() => navigate('/about')}
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold px-8 py-4 rounded-xl transition-all duration-300"
            >
              Learn More About Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <TekarshFooter />
    </div>
  );
};