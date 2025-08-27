import React from 'react';
import { Navbar } from '../Navbar.jsx';
import { TekarshFooter } from '../components/TekarshFooter.jsx';
import { useNavigate } from 'react-router-dom';
import {
  HeadphonesIcon, Calculator, Users, MessageSquare, Phone, Mail,
  CheckCircle, Clock, Target, Shield, ArrowRight, Award,
  Lightbulb, Layers, Rocket, FileText, BarChart, DollarSign,
  TrendingUp, Settings, Database, Zap
} from 'lucide-react';

export const ClientServices = () => {
  const navigate = useNavigate();
  
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      icon: HeadphonesIcon,
      title: "Customer Support Services",
      description: "Comprehensive customer support solutions that enhance user satisfaction and drive business growth through exceptional service delivery.",
      features: [
        "24/7 Multi-channel Support",
        "Live Chat & Phone Support", 
        "Email & Ticket Management",
        "Customer Satisfaction Tracking",
        "Escalation Management",
        "Knowledge Base Development",
        "CRM Integration",
        "Performance Analytics"
      ],
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Calculator,
      title: "QuickBooks & Accounting Services",
      description: "Professional accounting and bookkeeping services using QuickBooks and other leading financial software to maintain accurate financial records.",
      features: [
        "QuickBooks Setup & Configuration",
        "Daily Transaction Recording",
        "Financial Statement Preparation",
        "Tax Preparation Support",
        "Accounts Payable/Receivable",
        "Payroll Processing",
        "Financial Reporting",
        "Compliance Management"
      ],
      color: "from-green-500 to-green-600"
    },
    {
      icon: Users,
      title: "Client Relationship Management",
      description: "Strategic client relationship management services that foster long-term partnerships and drive customer retention through personalized engagement.",
      features: [
        "Client Onboarding",
        "Relationship Building",
        "Account Management",
        "Client Retention Strategies",
        "Feedback Collection",
        "Success Metrics Tracking",
        "Upselling & Cross-selling",
        "Client Communication"
      ],
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: MessageSquare,
      title: "Communication Management",
      description: "Professional communication management services ensuring consistent, clear, and effective client interactions across all touchpoints.",
      features: [
        "Multi-channel Communication",
        "Response Time Management",
        "Message Templates",
        "Communication Workflows",
        "Quality Assurance",
        "Language Support",
        "Brand Voice Consistency",
        "Communication Analytics"
      ],
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: FileText,
      title: "Documentation & Reporting",
      description: "Comprehensive documentation and reporting services that provide insights, maintain records, and support decision-making processes.",
      features: [
        "Process Documentation",
        "Performance Reports",
        "Client Reports",
        "Compliance Documentation",
        "Standard Operating Procedures",
        "Training Materials",
        "Quality Metrics",
        "Custom Dashboards"
      ],
      color: "from-teal-500 to-teal-600"
    },
    {
      icon: Settings,
      title: "Process Optimization",
      description: "Strategic process optimization services that streamline operations, reduce costs, and improve efficiency across all client service functions.",
      features: [
        "Workflow Analysis",
        "Process Automation",
        "Efficiency Improvements",
        "Cost Reduction Strategies",
        "Quality Enhancement",
        "Performance Monitoring",
        "Continuous Improvement",
        "Best Practice Implementation"
      ],
      color: "from-red-500 to-red-600"
    }
  ];

  const process = [
    {
      step: "01",
      title: "Client Assessment",
      description: "We conduct a thorough assessment of your client service needs and current processes to identify opportunities for improvement.",
      icon: Lightbulb
    },
    {
      step: "02", 
      title: "Service Design",
      description: "Our team designs customized client service solutions tailored to your business requirements and customer expectations.",
      icon: Layers
    },
    {
      step: "03",
      title: "Implementation",
      description: "We implement the designed solutions with careful attention to quality, training, and seamless integration with your existing systems.",
      icon: Rocket
    },
    {
      step: "04",
      title: "Ongoing Support",
      description: "Continuous monitoring, optimization, and support to ensure your client services consistently exceed expectations.",
      icon: Target
    }
  ];

  const technologies = [
    { name: "QuickBooks", category: "Accounting" },
    { name: "Salesforce", category: "CRM" },
    { name: "Zendesk", category: "Support" },
    { name: "HubSpot", category: "CRM" },
    { name: "Freshdesk", category: "Support" },
    { name: "Slack", category: "Communication" },
    { name: "Microsoft Teams", category: "Communication" },
    { name: "Zoom", category: "Video Calls" },
    { name: "Intercom", category: "Live Chat" },
    { name: "NetSuite", category: "ERP" },
    { name: "Xero", category: "Accounting" },
    { name: "Sage", category: "Accounting" }
  ];

  const stats = [
    { number: "24/7", label: "Support Coverage", icon: Clock },
    { number: "98%", label: "Client Satisfaction", icon: Award },
    { number: "50K+", label: "Tickets Resolved", icon: CheckCircle },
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
                <Users className="w-4 h-4 mr-2" />
                Client Services
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-gray-900 leading-tight">
                Client{' '}
                <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">
                  Services
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                Comprehensive customer support, QuickBooks accounting, and client relationship management services that drive satisfaction and business growth.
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
      <section id="services" className="py-20 px-6 lg:px-8" style={{ backgroundColor: '#ECFFDC' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive client services designed to enhance customer satisfaction, streamline operations, and drive business growth.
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
              Our Client Service <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a proven methodology that ensures exceptional client service delivery and continuous improvement throughout your engagement.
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
      <section className="py-20 px-6 lg:px-8" style={{ backgroundColor: '#ECFFDC' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tools We <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Use</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We leverage industry-leading tools and platforms to deliver exceptional client services and maintain the highest standards of quality.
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
                Our commitment to excellence in client services ensures your customers receive the best support while you focus on growing your business.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-2 rounded-lg flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">24/7 Support Coverage</h3>
                    <p className="text-gray-600">Round-the-clock support ensures your clients always receive timely assistance when they need it.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-2 rounded-lg flex-shrink-0">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">98% Client Satisfaction</h3>
                    <p className="text-gray-600">Our proven track record of client satisfaction demonstrates our commitment to service excellence.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-2 rounded-lg flex-shrink-0">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Secure & Compliant</h3>
                    <p className="text-gray-600">All client data and financial information is handled with the highest security and compliance standards.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="Clients.jpg"
                alt="Client Services Team"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-3 rounded-lg">
                    <HeadphonesIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">50K+ Tickets</div>
                    <div className="text-sm text-gray-600">Successfully Resolved</div>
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
            Ready to Enhance Your Client Services?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Let's discuss your client service needs and create solutions that exceed your customers' expectations.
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