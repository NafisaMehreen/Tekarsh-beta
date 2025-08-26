import React from 'react';
import { Navbar } from '../Navbar.jsx';
import { TekarshFooter } from '../components/TekarshFooter.jsx';
import { useNavigate } from 'react-router-dom';
import {
  FileText, Users, ChefHat, TrendingUp, HeadphonesIcon, Calculator,
  Database, CheckCircle, Clock, Target, Shield, Zap, ArrowRight,
  BarChart, FileSpreadsheet, Lightbulb, Layers, Rocket, Award
} from 'lucide-react';

export const Dataprocess = () => {
  const navigate = useNavigate();
  
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      icon: FileText,
      title: "Invoice Processing",
      description: "Streamlined invoice processing ensuring accuracy and timely payments through efficient back-office solutions.",
      features: ["Automated Processing", "Data Validation", "Payment Tracking", "Accuracy Guaranteed"],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: ChefHat,
      title: "Menu Building",
      description: "Creating and managing effective menus for food service clients, optimized for user appeal and operational efficiency.",
      features: ["Menu Design", "Item Categorization", "Pricing Optimization", "User Experience Focus"],
      color: "from-green-500 to-green-600"
    },
    {
      icon: Users,
      title: "Recipes & Onboarding",
      description: "Supporting culinary platforms with organized recipe management and facilitating seamless user onboarding.",
      features: ["Recipe Management", "User Onboarding", "Content Organization", "Platform Support"],
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: TrendingUp,
      title: "Lead Generation",
      description: "Driving growth for technology service clients through effective lead generation strategies and back-office support.",
      features: ["Growth Strategies", "Lead Qualification", "Data Mining", "Back-office Support"],
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: HeadphonesIcon,
      title: "Customer Support",
      description: "Reliable back-office customer support services ensuring efficient handling of inquiries and enhanced user satisfaction.",
      features: ["24/7 Support", "Query Resolution", "User Satisfaction", "Multi-channel Support"],
      color: "from-teal-500 to-teal-600"
    },
    {
      icon: Calculator,
      title: "QuickBooks Entries",
      description: "Accurate and timely QuickBooks entries maintaining organized financial records for seamless accounting operations.",
      features: ["Financial Records", "Accurate Entries", "Data Organization", "Compliance Management"],
      color: "from-red-500 to-red-600"
    }
  ];

  const process = [
    {
      step: "01",
      title: "Data Collection",
      description: "We gather and organize your data from various sources, ensuring completeness and accuracy from the start.",
      icon: Lightbulb
    },
    {
      step: "02", 
      title: "Processing & Validation",
      description: "Our team processes your data using proven methodologies and validates accuracy at every step.",
      icon: Layers
    },
    {
      step: "03",
      title: "Quality Assurance",
      description: "Rigorous quality checks ensure 99.9% accuracy before delivering processed data to your systems.",
      icon: CheckCircle
    },
    {
      step: "04",
      title: "Delivery & Support",
      description: "We deliver processed data in your preferred format and provide ongoing support for continuous operations.",
      icon: Rocket
    }
  ];

  const technologies = [
    { name: "QuickBooks", category: "Accounting" },
    { name: "Excel", category: "Spreadsheet" },
    { name: "Google Sheets", category: "Cloud" },
    { name: "Salesforce", category: "CRM" },
    { name: "Slack", category: "Communication" },
    { name: "Trello", category: "Task Management" },
  ];

  const stats = [
    { number: "10K+", label: "Invoices Processed", icon: FileText },
    { number: "500+", label: "Menus Built", icon: ChefHat },
    { number: "1M+", label: "Data Entries", icon: Database },
    { number: "99.9%", label: "Accuracy Rate", icon: Target }
  ];

  return (
    <div className="font-sans text-gray-900 scroll-smooth bg-white min-h-screen">
      {/* Navigation */}
      <div className="fixed top-0 w-full z-50">
        <Navbar onMenuClick={scrollToSection} />
      </div>

      {/* Hero Section */}
      <section className="pt-[85px] bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#097969] to-[#AFE1AF] rounded-full text-white font-medium mb-6">
                <Database className="w-4 h-4 mr-2" />
                Data Processing Services
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-gray-900 leading-tight">
                Data{' '}
                <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">
                  Processing
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                Streamlined invoice processing, lead generation, menu building, onboarding support, and accurate QuickBooks entries.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/contacts')}
                  className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] hover:from-[#086660] hover:to-[#9DD99D] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
                >
                  Get Started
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
              Comprehensive data processing services tailored to streamline your operations and enhance business efficiency.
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
              Our Data Processing <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a proven methodology that ensures accurate data processing and quality delivery throughout your project lifecycle.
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

      {/* Technologies Section */}
      <section className="py-20 px-6 lg:px-8" style={{ backgroundColor: '#FAF9F6' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tools We <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Use</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We leverage industry-leading tools and platforms to ensure efficient and accurate data processing.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {technologies.map((tech, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="text-lg font-bold text-gray-900 mb-2">{tech.name}</div>
                <div className="text-sm text-gray-600">{tech.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
                Why Choose <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Tekarsh</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Our expertise in data processing ensures accuracy, efficiency, and reliability for your business operations with industry-leading quality standards.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-2 rounded-lg flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">99.9% Accuracy Rate</h3>
                    <p className="text-gray-600">Rigorous quality control processes ensure exceptional accuracy in all data processing tasks.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-2 rounded-lg flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Timely Delivery</h3>
                    <p className="text-gray-600">We understand deadlines and consistently deliver projects on time without compromising quality.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-2 rounded-lg flex-shrink-0">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Data Security</h3>
                    <p className="text-gray-600">Robust security measures protect your sensitive business data and maintain confidentiality.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="Clients.jpg"
                alt="Data Processing Team"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-3 rounded-lg">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">10K+ Projects</div>
                    <div className="text-sm text-gray-600">Successfully Completed</div>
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
            Ready to Streamline Your Data Processing?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Let's discuss your data processing needs and create efficient solutions that drive your business forward.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/contacts')}
              className="bg-white text-gray-900 hover:bg-gray-100 font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
            >
              Get Started Today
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