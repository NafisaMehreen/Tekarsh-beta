import React, { useState } from 'react';
import { Navbar } from '../Navbar.jsx';
import { TekarshFooter } from '../components/TekarshFooter.jsx';
import { useNavigate } from 'react-router-dom';
import {
    Briefcase, MapPin, Clock, Users, Heart, Coffee, Laptop,
    GraduationCap, TrendingUp, Award, Shield, Zap, ArrowRight,
    Search, Filter, ChevronDown, Building, Globe, Target,
    CheckCircle, Star, Calendar, DollarSign
} from 'lucide-react';

export const Career = () => {
    const navigate = useNavigate();
    const [selectedDepartment, setSelectedDepartment] = useState('All');
    const [selectedLocation, setSelectedLocation] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const scrollToSection = (id) => {
        const section = document.getElementById(id);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const departments = ['All', 'Engineering', 'Quality Assurance', 'Data Processing', 'Client Services', 'Operations'];
    const locations = ['All', 'Remote', 'Dhaka', 'Chittagong', 'Sylhet'];

    const jobOpenings = [
        {
            id: 1,
            title: "Senior Full Stack Developer",
            department: "Engineering",
            location: "Remote",
            type: "Full-time",
            experience: "3-5 years",
            salary: "$50,000 - $70,000",
            description: "Join our engineering team to build scalable web applications using modern technologies.",
            requirements: ["React.js", "Node.js", "MongoDB", "AWS"],
            posted: "2 days ago"
        }
    ];

    const benefits = [
        {
            icon: Heart,
            title: "Health & Wellness",
            description: "Comprehensive health insurance and wellness programs for you and your family."
        },
        {
            icon: Laptop,
            title: "Remote Work",
            description: "Flexible remote work options with modern equipment and technology support."
        },
        {
            icon: GraduationCap,
            title: "Learning & Development",
            description: "Continuous learning opportunities, training programs, and conference attendance."
        },
        {
            icon: Coffee,
            title: "Work-Life Balance",
            description: "Flexible hours, unlimited PTO, and a culture that values personal time."
        },
        {
            icon: TrendingUp,
            title: "Career Growth",
            description: "Clear career progression paths and mentorship programs for professional development."
        },
        {
            icon: Award,
            title: "Recognition & Rewards",
            description: "Performance bonuses, employee recognition programs, and achievement celebrations."
        }
    ];

    const companyValues = [
        {
            icon: Target,
            title: "Excellence",
            description: "We strive for excellence in everything we do, delivering quality solutions that exceed expectations."
        },
        {
            icon: Users,
            title: "Collaboration",
            description: "We believe in the power of teamwork and foster a collaborative environment where everyone contributes."
        },
        {
            icon: Zap,
            title: "Innovation",
            description: "We embrace new technologies and innovative approaches to solve complex challenges."
        },
        {
            icon: Shield,
            title: "Integrity",
            description: "We conduct business with honesty, transparency, and ethical practices in all our interactions."
        }
    ];

    const stats = [
        { number: "100+", label: "Team Members", icon: Users },
        { number: "15+", label: "Countries", icon: Globe },
        { number: "98%", label: "Employee Satisfaction", icon: Star },
        { number: "5+", label: "Years Experience", icon: Calendar }
    ];

    const filteredJobs = jobOpenings.filter(job => {
        const matchesDepartment = selectedDepartment === 'All' || job.department === selectedDepartment;
        const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;
        const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesDepartment && matchesLocation && matchesSearch;
    });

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
                                <Briefcase className="w-4 h-4 mr-2" />
                                Join Our Team
                            </div>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-gray-900 leading-tight">
                                Build Your{' '}
                                <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">
                                    Career
                                </span>
                            </h1>
                            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                                Join a dynamic team of innovators and help shape the future of technology while growing your career in a supportive environment.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={() => scrollToSection('jobs')}
                                    className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] hover:from-[#086660] hover:to-[#9DD99D] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
                                >
                                    View Open Positions
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => scrollToSection('culture')}
                                    className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 hover:text-gray-900 font-semibold px-8 py-4 rounded-xl transition-all duration-300"
                                >
                                    Learn About Our Culture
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

            {/* Job Openings Section */}
            <section id="jobs" className="py-20 px-6 lg:px-8" style={{ backgroundColor: '#ECFFDC' }}>
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Open <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Positions</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Discover exciting career opportunities and join our team of talented professionals making a difference in technology.
                        </p>
                    </div>

                    {/* Search and Filter */}
                    <div className="bg-white rounded-2xl p-8 shadow-lg mb-12">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search jobs..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#097969] focus:border-transparent"
                                />
                            </div>
                            <div className="relative">
                                <select
                                    value={selectedDepartment}
                                    onChange={(e) => setSelectedDepartment(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#097969] focus:border-transparent appearance-none"
                                >
                                    {departments.map(dept => (
                                        <option key={dept} value={dept}>{dept}</option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                            </div>
                            <div className="relative">
                                <select
                                    value={selectedLocation}
                                    onChange={(e) => setSelectedLocation(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#097969] focus:border-transparent appearance-none"
                                >
                                    {locations.map(location => (
                                        <option key={location} value={location}>{location}</option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                            </div>
                            <button className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] text-white px-6 py-3 rounded-lg hover:from-[#086660] hover:to-[#9DD99D] transition-all duration-300 flex items-center justify-center">
                                <Filter className="w-5 h-5 mr-2" />
                                Filter Jobs
                            </button>
                        </div>
                    </div>

                    {/* Job Listings */}
                    <div className="space-y-6">
                        {filteredJobs.map((job) => (
                            <div key={job.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h3 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h3>
                                                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                                                    <div className="flex items-center">
                                                        <Building className="w-4 h-4 mr-1" />
                                                        {job.department}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <MapPin className="w-4 h-4 mr-1" />
                                                        {job.location}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <Clock className="w-4 h-4 mr-1" />
                                                        {job.type}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <GraduationCap className="w-4 h-4 mr-1" />
                                                        {job.experience}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <DollarSign className="w-4 h-4 mr-1" />
                                                        {job.salary}
                                                    </div>
                                                </div>
                                            </div>
                                            <span className="text-sm text-gray-500">{job.posted}</span>
                                        </div>
                                        <p className="text-gray-600 mb-4 leading-relaxed">{job.description}</p>
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {job.requirements.map((req, index) => (
                                                <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                                                    {req}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="lg:ml-8 mt-4 lg:mt-0">
                                        <button
                                            onClick={() => navigate('/contacts')}
                                            className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] hover:from-[#086660] hover:to-[#9DD99D] text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 transform group-hover:scale-105 inline-flex items-center"
                                        >
                                            Apply Now
                                            <ArrowRight className="ml-2 w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredJobs.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-xl text-gray-600">No jobs found matching your criteria. Try adjusting your filters.</p>
                        </div>
                    )}
                </div>
            </section>
            {/* Company Culture Section */}
            <section id="culture" className="py-20 px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Our <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Culture</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            We foster an inclusive, innovative, and collaborative environment where every team member can thrive and make a meaningful impact.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {companyValues.map((value, index) => {
                            const IconComponent = value.icon;
                            return (
                                <div key={index} className="text-center group">
                                    <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-6 rounded-2xl mb-6 inline-block group-hover:scale-110 transition-transform duration-300">
                                        <IconComponent className="w-10 h-10 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 px-6 lg:px-8" style={{ backgroundColor: '#ECFFDC' }}>
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Employee <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Benefits</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            We believe in taking care of our team members with comprehensive benefits and perks that support both professional and personal growth.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {benefits.map((benefit, index) => {
                            const IconComponent = benefit.icon;
                            return (
                                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                                    <div className="flex items-center mb-6">
                                        <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-4 rounded-xl mr-4 group-hover:scale-110 transition-transform duration-300">
                                            <IconComponent className="w-8 h-8 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900">{benefit.title}</h3>
                                    </div>
                                    <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Why Join Us Section */}
            <section className="py-20 px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
                                Why Join <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Tekarsh</span>
                            </h2>
                            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                                Be part of a growing company that values innovation, collaboration, and personal development while making a real impact in the technology industry.
                            </p>
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-2 rounded-lg flex-shrink-0">
                                        <TrendingUp className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">Career Growth</h3>
                                        <p className="text-gray-600">Clear advancement paths and mentorship programs to accelerate your professional development.</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-2 rounded-lg flex-shrink-0">
                                        <Globe className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">Global Impact</h3>
                                        <p className="text-gray-600">Work on projects that serve clients worldwide and make a meaningful difference in their businesses.</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-2 rounded-lg flex-shrink-0">
                                        <Users className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">Amazing Team</h3>
                                        <p className="text-gray-600">Collaborate with talented professionals who are passionate about technology and innovation.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <img
                                src="Clients.jpg"
                                alt="Team at Work"
                                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                            />
                            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-lg">
                                <div className="flex items-center space-x-3">
                                    <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-3 rounded-lg">
                                        <Star className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-900">98% Satisfaction</div>
                                        <div className="text-sm text-gray-600">Employee Rating</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Application Process Section */}
            <section className="py-20 px-6 lg:px-8" style={{ backgroundColor: '#ECFFDC' }}>
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Application <span className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] bg-clip-text text-transparent">Process</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Our streamlined application process is designed to be transparent and efficient, helping us find the right fit for both you and our team.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="text-center relative">
                            <div className="flex justify-center mb-6">
                                <div className="relative">
                                    <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-6 rounded-2xl">
                                        <Search className="w-10 h-10 text-white" />
                                    </div>
                                    <div className="absolute -top-2 -right-2 bg-white border-4 border-gray-100 rounded-full w-8 h-8 flex items-center justify-center">
                                        <span className="text-sm font-bold text-gray-900">1</span>
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Apply Online</h3>
                            <p className="text-gray-600 leading-relaxed">Submit your application through our online portal with your resume and cover letter.</p>
                        </div>

                        <div className="text-center relative">
                            <div className="flex justify-center mb-6">
                                <div className="relative">
                                    <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-6 rounded-2xl">
                                        <CheckCircle className="w-10 h-10 text-white" />
                                    </div>
                                    <div className="absolute -top-2 -right-2 bg-white border-4 border-gray-100 rounded-full w-8 h-8 flex items-center justify-center">
                                        <span className="text-sm font-bold text-gray-900">2</span>
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Initial Review</h3>
                            <p className="text-gray-600 leading-relaxed">Our HR team reviews your application and qualifications against the job requirements.</p>
                        </div>

                        <div className="text-center relative">
                            <div className="flex justify-center mb-6">
                                <div className="relative">
                                    <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-6 rounded-2xl">
                                        <Users className="w-10 h-10 text-white" />
                                    </div>
                                    <div className="absolute -top-2 -right-2 bg-white border-4 border-gray-100 rounded-full w-8 h-8 flex items-center justify-center">
                                        <span className="text-sm font-bold text-gray-900">3</span>
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Interview Process</h3>
                            <p className="text-gray-600 leading-relaxed">Participate in technical and cultural fit interviews with our team members.</p>
                        </div>

                        <div className="text-center relative">
                            <div className="flex justify-center mb-6">
                                <div className="relative">
                                    <div className="bg-gradient-to-r from-[#097969] to-[#AFE1AF] p-6 rounded-2xl">
                                        <Award className="w-10 h-10 text-white" />
                                    </div>
                                    <div className="absolute -top-2 -right-2 bg-white border-4 border-gray-100 rounded-full w-8 h-8 flex items-center justify-center">
                                        <span className="text-sm font-bold text-gray-900">4</span>
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Welcome Aboard</h3>
                            <p className="text-gray-600 leading-relaxed">Join our team and start your onboarding journey with comprehensive training and support.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6 lg:px-8 bg-gradient-to-r from-[#097969] to-[#AFE1AF] relative overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-10"></div>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                        Ready to Start Your Journey?
                    </h2>
                    <p className="text-xl text-white/90 mb-8 leading-relaxed">
                        Join our team of innovators and help shape the future of technology while building an amazing career.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => scrollToSection('jobs')}
                            className="bg-white text-gray-900 hover:bg-gray-100 font-bold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
                        >
                            Browse Open Positions
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </button>
                        <button
                            onClick={() => navigate('/contacts')}
                            className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold px-8 py-4 rounded-xl transition-all duration-300"
                        >
                            Contact HR Team
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <TekarshFooter />
        </div>
    );
};