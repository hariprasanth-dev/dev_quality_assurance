import { useEffect, useState } from 'react';
import { CheckCircle, Code, Shield, Zap, Target, Brain, Clock } from 'lucide-react';
import Header from '@/react-app/components/Header';
import GlowCard from '@/react-app/components/GlowCard';
import AnimatedCounter from '@/react-app/components/AnimatedCounter';

export default function Testing() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleItems(prev => {
        if (prev.length < 6) {
          return [...prev, prev.length];
        }
        clearInterval(timer);
        return prev;
      });
    }, 200);

    return () => clearInterval(timer);
  }, []);

  const testingFeatures = [
    {
      icon: Code,
      title: 'Unit Testing',
      description: 'Comprehensive Jest test suites with 95%+ code coverage',
      color: 'blue',
      stats: { value: 847, label: 'Tests Written' }
    },
    {
      icon: Shield,
      title: 'Integration Testing',
      description: 'End-to-end API testing with automated test data generation',
      color: 'green',
      stats: { value: 142, label: 'API Endpoints' }
    },
    {
      icon: Zap,
      title: 'Performance Testing',
      description: 'Load testing and performance monitoring with benchmarks',
      color: 'orange',
      stats: { value: 99.9, label: '% Uptime' }
    },
    {
      icon: Target,
      title: 'Regression Testing',
      description: 'Automated regression suites preventing breaking changes',
      color: 'purple',
      stats: { value: 328, label: 'Scenarios' }
    },
    {
      icon: Brain,
      title: 'AI-Powered Testing',
      description: 'Machine learning assisted test case generation',
      color: 'blue',
      stats: { value: 1250, label: 'Auto-Generated' }
    },
    {
      icon: Clock,
      title: 'Real-time Monitoring',
      description: 'Continuous testing in production environments',
      color: 'green',
      stats: { value: 24, label: 'Hours/Day' }
    }
  ];

  const codeExample = `// Jest Unit Test Example
describe('UserService', () => {
  test('should create user with valid data', async () => {
    const userData = {
      email: 'test@example.com',
      name: 'John Doe'
    };
    
    const result = await userService.create(userData);
    
    expect(result).toHaveProperty('id');
    expect(result.email).toBe(userData.email);
    expect(result.createdAt).toBeInstanceOf(Date);
  });
  
  test('should throw error for invalid email', async () => {
    const invalidData = {
      email: 'invalid-email',
      name: 'John Doe'
    };
    
    await expect(userService.create(invalidData))
      .rejects.toThrow('Invalid email format');
  });
});`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <CheckCircle className="w-4 h-4" />
            <span>Testing Excellence</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Automated Testing
            <br />
            <span className="text-gray-800">Suite</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
            Discover our comprehensive testing methodology that ensures code quality, 
            reliability, and maintainability through automated test suites and continuous validation.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                <AnimatedCounter end={95} suffix="%" />
              </div>
              <div className="text-gray-600">Code Coverage</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                <AnimatedCounter end={1847} />
              </div>
              <div className="text-gray-600">Test Cases</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                <AnimatedCounter end={23} suffix="s" />
              </div>
              <div className="text-gray-600">Avg Test Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">
                <AnimatedCounter end={99.98} suffix="%" />
              </div>
              <div className="text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testing Features */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Testing Methodologies
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testingFeatures.map((feature, index) => {
              const Icon = feature.icon;
              const isVisible = visibleItems.includes(index);
              
              return (
                <div
                  key={index}
                  className={`transform transition-all duration-500 ${
                    isVisible 
                      ? 'translate-y-0 opacity-100' 
                      : 'translate-y-8 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <GlowCard glowColor={feature.color} className="p-6 h-full">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`p-2 rounded-lg ${
                        feature.color === 'blue' && 'bg-blue-100 text-blue-600'
                      } ${
                        feature.color === 'green' && 'bg-green-100 text-green-600'
                      } ${
                        feature.color === 'orange' && 'bg-orange-100 text-orange-600'
                      } ${
                        feature.color === 'purple' && 'bg-purple-100 text-purple-600'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-800">
                        {feature.title}
                      </h3>
                    </div>
                    
                    <p className="text-gray-600 mb-6">
                      {feature.description}
                    </p>
                    
                    <div className="mt-auto pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          {feature.stats.label}
                        </span>
                        <span className={`text-2xl font-bold ${
                          feature.color === 'blue' && 'text-blue-600'
                        } ${
                          feature.color === 'green' && 'text-green-600'
                        } ${
                          feature.color === 'orange' && 'text-orange-600'
                        } ${
                          feature.color === 'purple' && 'text-purple-600'
                        }`}>
                          <AnimatedCounter 
                            end={feature.stats.value} 
                            suffix={feature.stats.value < 100 ? '' : ''} 
                          />
                        </span>
                      </div>
                    </div>
                  </GlowCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Code Example */}
      <section className="py-16 px-4 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-white mb-8">
            Testing Code Example
          </h2>
          
          <GlowCard className="p-0 overflow-hidden">
            <div className="bg-gray-900 text-green-400 p-6 font-mono text-sm overflow-x-auto">
              <pre className="whitespace-pre-wrap">
                <code>{codeExample}</code>
              </pre>
            </div>
          </GlowCard>
        </div>
      </section>

      {/* Best Practices */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Testing Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Write tests before implementation (TDD)',
              'Maintain high code coverage (>90%)',
              'Use descriptive test names and assertions',
              'Mock external dependencies effectively',
              'Implement continuous testing in CI/CD',
              'Regular test maintenance and refactoring'
            ].map((practice, index) => (
              <div 
                key={index}
                className="flex items-center space-x-3 p-4 bg-white/60 rounded-lg border border-gray-200"
              >
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-gray-700">{practice}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
