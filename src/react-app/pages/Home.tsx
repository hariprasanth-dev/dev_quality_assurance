import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, TestTube, GitBranch, BookOpen, Star, Zap, Shield, Target } from 'lucide-react';
import Header from '@/react-app/components/Header';
import GlowCard from '@/react-app/components/GlowCard';
import AnimatedCounter from '@/react-app/components/AnimatedCounter';

export default function Home() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleItems(prev => {
        if (prev.length < 4) {
          return [...prev, prev.length];
        }
        clearInterval(timer);
        return prev;
      });
    }, 300);

    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: TestTube,
      title: 'Automated Testing',
      description: 'Comprehensive test suites with Jest, covering unit, integration, and e2e testing with 95%+ code coverage.',
      link: '/testing',
      color: 'blue',
      stats: '1,847 tests'
    },
    {
      icon: GitBranch,
      title: 'CI/CD Pipeline',
      description: 'Robust GitHub Actions workflows with automated builds, security scanning, and zero-downtime deployments.',
      link: '/cicd',
      color: 'green',
      stats: '2.3min deploy'
    },
    {
      icon: BookOpen,
      title: 'Documentation',
      description: 'Comprehensive technical documentation covering architecture, best practices, and implementation guides.',
      link: '/docs',
      color: 'purple',
      stats: '100% coverage'
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Enterprise-grade code quality with automated reviews, security scanning, and performance monitoring.',
      link: '/testing',
      color: 'orange',
      stats: '99.98% uptime'
    }
  ];

  const technologies = [
    { name: 'Jest', logo: '🧪' },
    { name: 'GitHub Actions', logo: '⚡' },
    { name: 'TypeScript', logo: '📘' },
    { name: 'React', logo: '⚛️' },
    { name: 'Node.js', logo: '🟢' },
    { name: 'Docker', logo: '🐳' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-20 px-4 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-blue-100/20 to-purple-100/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm border border-blue-200/50 text-blue-700 px-6 py-3 rounded-full text-sm font-medium mb-8 shadow-lg">
            <Star className="w-4 h-4" />
            <span>Premium Development Standards</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
              DevQuality
            </span>
            <br />
            <span className="text-gray-800">Pro</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
            Showcase of enterprise-grade automated testing and CI/CD excellence, 
            demonstrating the rigorous development practices that German companies value most.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link 
              to="/testing"
              className="group inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <TestTube className="w-5 h-5" />
              <span>Explore Testing</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link 
              to="/cicd"
              className="group inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <GitBranch className="w-5 h-5" />
              <span>View CI/CD</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                <AnimatedCounter end={95} suffix="%" />
              </div>
              <div className="text-gray-600 font-medium">Test Coverage</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">
                <AnimatedCounter end={99.98} suffix="%" />
              </div>
              <div className="text-gray-600 font-medium">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">
                <AnimatedCounter end={2.3} suffix="min" />
              </div>
              <div className="text-gray-600 font-medium">Deploy Time</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-600 mb-2">
                <AnimatedCounter end={1847} />
              </div>
              <div className="text-gray-600 font-medium">Test Cases</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Development Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our comprehensive approach to software quality, automated testing, 
              and continuous deployment that meets the highest industry standards.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isVisible = visibleItems.includes(index);
              
              return (
                <div
                  key={index}
                  className={`transform transition-all duration-700 ${
                    isVisible 
                      ? 'translate-y-0 opacity-100' 
                      : 'translate-y-12 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <Link to={feature.link}>
                    <GlowCard glowColor={feature.color} className="p-6 h-full group cursor-pointer">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className={`p-3 rounded-lg transition-transform group-hover:scale-110 ${
                          feature.color === 'blue' && 'bg-blue-100 text-blue-600'
                        } ${
                          feature.color === 'green' && 'bg-green-100 text-green-600'
                        } ${
                          feature.color === 'orange' && 'bg-orange-100 text-orange-600'
                        } ${
                          feature.color === 'purple' && 'bg-purple-100 text-purple-600'
                        }`}>
                          <Icon className="w-6 h-6" />
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                        {feature.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                      
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                        <span className="text-sm font-medium text-gray-500">
                          {feature.stats}
                        </span>
                        <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                      </div>
                    </GlowCard>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">
            Technologies & Tools
          </h2>
          
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
            {technologies.map((tech, index) => (
              <div 
                key={index}
                className="flex flex-col items-center space-y-3 p-4 bg-white/60 rounded-lg hover:bg-white/80 transition-all duration-200 hover:scale-105"
              >
                <div className="text-4xl">{tech.logo}</div>
                <span className="text-sm font-medium text-gray-700">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-8">
            Quality Assurance Standards
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlowCard glowColor="blue" className="p-6">
              <div className="text-blue-600 mb-4">
                <Target className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Test-Driven Development
              </h3>
              <p className="text-gray-600 text-sm">
                Writing tests before implementation ensures robust, maintainable code with comprehensive coverage.
              </p>
            </GlowCard>
            
            <GlowCard glowColor="green" className="p-6">
              <div className="text-green-600 mb-4">
                <Zap className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Continuous Integration
              </h3>
              <p className="text-gray-600 text-sm">
                Automated builds and tests on every commit catch issues early and maintain code quality.
              </p>
            </GlowCard>
            
            <GlowCard glowColor="purple" className="p-6">
              <div className="text-purple-600 mb-4">
                <Shield className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Security First
              </h3>
              <p className="text-gray-600 text-sm">
                Integrated security scanning and vulnerability assessment in every deployment pipeline.
              </p>
            </GlowCard>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Explore Our Development Process?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Dive deep into our testing methodologies, CI/CD pipelines, and comprehensive documentation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/testing"
              className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <TestTube className="w-5 h-5" />
              <span>Start with Testing</span>
            </Link>
            
            <Link 
              to="/docs"
              className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/30 transition-all duration-200"
            >
              <BookOpen className="w-5 h-5" />
              <span>Read Documentation</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
