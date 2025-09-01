import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Code, Shield, Users, Database, ChevronDown, Menu, X } from 'lucide-react';

export const Navbar = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [menuItems, setMenuItems] = useState([
    { label: "Home", isActive: true },
    { label: "About", isActive: false },
    { label: "Services", isActive: false },
    { label: "Career", isActive: false },
  ]);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const serviceItems = [
    {
      label: "Software Development",
      icon: Code,
      color: "text-teal-500",
      route: "/software-development"
    },
    {
      label: "Quality Assurance",
      icon: Shield,
      color: "text-pink-500",
      route: "/quality-assurance"
    },
    {
      label: "Client Services",
      icon: Users,
      color: "text-purple-500",
      route: "/client-services"
    },
    {
      label: "Data processing",
      icon: Database,
      color: "text-blue-500",
      route: "/data-processing"
    },
  ];

  // Update active state based on current route
  useEffect(() => {
    setMenuItems((items) =>
      items.map((item) => ({
        ...item,
        isActive:
          (item.label === "Home" && location.pathname === "/") ||
          (item.label === "About" && location.pathname === "/about") ||
          (item.label === 'Services' && (
            location.pathname === '/software-development' ||
            location.pathname === '/quality-assurance' ||
            location.pathname === '/client-services' ||
            location.pathname === '/data-processing'
          )) ||
          (item.label === "Career" && location.pathname === "/career")
      }))
    );
  }, [location.pathname]);

  // Close dropdown and mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleClick = (label) => {
    if (label === "Services") {
      setIsDropdownOpen(!isDropdownOpen);
      return;
    }

    // Handle navigation
    if (label === "Home") {
      navigate('/');
    } else if (label === "About") {
      navigate('/about');
    } else if (label === "Career") {
      navigate('/career');
    } else {
      if (onMenuClick) onMenuClick(label.toLowerCase());
    }

    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
  };

  const handleServiceClick = (serviceItem) => {
    navigate(serviceItem.route);
    setIsDropdownOpen(false);
    setIsMobileDropdownOpen(false);
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setIsDropdownOpen(false);
    setIsMobileDropdownOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full h-[85px] z-50 bg-white/20 backdrop-blur-md border-b border-white/20 shadow-lg shadow-black/5">
      <div className="max-w-[1600px] mx-auto relative flex items-center h-full px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <img
          className="w-[150px] sm:w-[180px] lg:w-[200px] h-[60px] sm:h-[70px] lg:h-[85px] object-cover cursor-pointer"
          alt="Tekarsh Logo"
          src="logo.png"
          onClick={() => navigate('/')}
        />

        {/* Desktop Navigation - Absolutely Centered */}
        <nav className="hidden lg:block absolute left-1/2 transform -translate-x-1/2">
          <ul className="flex items-center gap-6 xl:gap-8">
            {menuItems.map((item, index) => (
              <li key={index} className="relative" ref={item.label === "Services" ? dropdownRef : null}>
                <button
                  className={`font-medium text-lg xl:text-xl cursor-pointer hover:text-[#2aa45f] transition flex items-center gap-1 min-h-[44px] px-2 ${item.isActive ? 'text-[#249d58]' : 'text-black'
                    }`}
                  onClick={() => handleClick(item.label)}
                >
                  {item.label}
                  {item.label === "Services" && (
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''} ${item.isActive ? 'text-[#249d58]' : 'text-black'
                      }`} />
                  )}
                </button>

                {/* Desktop Dropdown Menu for Services */}
                {item.label === "Services" && isDropdownOpen && (
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50">
                    <div className="py-3">
                      {serviceItems.map((service, serviceIndex) => {
                        const IconComponent = service.icon;
                        return (
                          <button
                            key={serviceIndex}
                            onClick={() => handleServiceClick(service)}
                            className="w-full flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-all duration-200 text-left group min-h-[44px]"
                          >
                            <div className={`p-2 rounded-lg bg-gray-100 shadow-sm group-hover:shadow-md group-hover:bg-gray-200 transition-all duration-200`}>
                              <IconComponent className={`w-5 h-5 ${service.color}`} />
                            </div>
                            <span className="font-medium text-gray-700 text-base group-hover:text-gray-900 transition-colors">
                              {service.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact Us Button - Desktop */}
        <div className="hidden lg:block ml-auto">
          <button
            onClick={() => navigate('/contacts')}
            className="bg-gradient-to-r from-[#097969]/80 to-[#AFE1AF]/80 backdrop-blur-sm hover:from-[#097969]/90 hover:to-[#AFE1AF]/90 text-white font-semibold px-6 py-3 rounded-lg border border-white/20 shadow-lg transition-all duration-300 transform hover:scale-105 min-h-[44px]"
          >
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden ml-auto p-2 rounded-lg hover:bg-white/10 backdrop-blur-sm border border-white/20 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6 text-black" />
          ) : (
            <Menu className="w-6 h-6 text-black" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          className="lg:hidden absolute top-full left-0 w-full bg-white/10 backdrop-blur-xl border-t border-white/20 shadow-2xl"
        >
          <nav className="py-4">
            <ul className="space-y-2">
              {menuItems.map((item, index) => (
                <li key={index}>
                  {item.label === "Services" ? (
                    <div>
                      <button
                        className={`w-full flex items-center justify-between px-6 py-3 text-left transition min-h-[44px] hover:bg-white/10 font-medium ${item.isActive ? 'text-[#249d58]' : 'text-gray-800'
                          }`}
                        onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
                      >
                        <span className="text-lg">{item.label}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isMobileDropdownOpen ? 'rotate-180' : ''} ${item.isActive ? 'text-[#249d58]' : 'text-black'
                          }`} />
                      </button>

                      {/* Mobile Services Submenu */}
                      {isMobileDropdownOpen && (
                        <div className="bg-white/5 backdrop-blur-sm border-t border-white/20">
                          {serviceItems.map((service, serviceIndex) => {
                            const IconComponent = service.icon;
                            return (
                              <button
                                key={serviceIndex}
                                onClick={() => handleServiceClick(service)}
                                className="w-full flex items-center gap-4 px-8 py-3 hover:bg-white/10 transition-all duration-200 text-left min-h-[44px]"
                              >
                                <div className={`p-2 rounded-lg bg-white/20 backdrop-blur-sm shadow-sm`}>
                                  <IconComponent className={`w-4 h-4 ${service.color}`} />
                                </div>
                                <span className="font-medium text-gray-800 text-base">
                                  {service.label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      className={`w-full text-left px-6 py-3 transition min-h-[44px] hover:bg-white/10 font-medium ${item.isActive ? 'text-[#249d58]' : 'text-gray-800'
                        }`}
                      onClick={() => handleClick(item.label)}
                    >
                      <span className="text-lg">{item.label}</span>
                    </button>
                  )}
                </li>
              ))}
            </ul>

            {/* Contact Us Button - Mobile */}
            <div className="px-6 py-4 border-t border-white/20">
              <button
                onClick={() => {
                  navigate('/contacts');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-gradient-to-r from-[#097969]/80 to-[#AFE1AF]/80 backdrop-blur-sm hover:from-[#097969]/90 hover:to-[#AFE1AF]/90 text-white font-semibold px-6 py-3 rounded-lg border border-white/20 shadow-lg transition-all duration-300 min-h-[44px]"
              >
                Contact Us
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;