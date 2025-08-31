import { useEffect, useState } from 'react';
import { GitBranch, Play, CheckCircle, Zap, Shield, Rocket } from 'lucide-react';
import Header from '@/react-app/components/Header';
import GlowCard from '@/react-app/components/GlowCard';
import AnimatedCounter from '@/react-app/components/AnimatedCounter';

export default function CICD() {
  const [activeStep, setActiveStep] = useState(0);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 5);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleCards(prev => {
        if (prev.length < 4) {
          return [...prev, prev.length];
        }
        clearInterval(timer);
        return prev;
      });
    }, 300);

    return () => clearInterval(timer);
  }, []);

  const pipelineSteps = [
    { name: 'Code Commit', icon: GitBranch, status: 'completed' },
    { name: 'Build', icon: Play, status: activeStep >= 1 ? 'completed' : 'pending' },
    { name: 'Test', icon: CheckCircle, status: activeStep >= 2 ? 'completed' : 'pending' },
    { name: 'Security Scan', icon: Shield, status: activeStep >= 3 ? 'completed' : 'pending' },
    { name: 'Deploy', icon: Rocket, status: activeStep >= 4 ? 'completed' : 'pending' }
  ];

  const features = [
    {
      icon: Zap,
      title: 'Automated Builds',
      description: 'Lightning-fast builds triggered by every commit with intelligent caching',
      color: 'blue',
      metrics: ['2.3 min avg build time', '99.8% success rate', '500+ builds/day']
    },
    {
      icon: Shield,
      title: 'Security Integration',
      description: 'Automated security scanning and vulnerability detection in every pipeline',
      color: 'green',
      metrics: ['Zero-day detection', 'OWASP compliance', '24/7 monitoring']
    },
    {
      icon: CheckCircle,
      title: 'Quality Gates',
      description: 'Comprehensive quality checks ensuring only tested code reaches production',
      color: 'purple',
      metrics: ['95% code coverage', 'Automated reviews', 'Performance benchmarks']
    },
    {
      icon: Rocket,
      title: 'Blue-Green Deployment',
      description: 'Zero-downtime deployments with automatic rollback capabilities',
      color: 'orange',
      metrics: ['0-second downtime', 'Instant rollback', 'A/B testing ready']
    }
  ];

  const yamlConfig = `name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run test:coverage
      - run: npm run lint
      - run: npm run type-check
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3

  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Security audit
        run: npm audit --audit-level high
      - name: SAST scan
        uses: github/codeql-action/analyze@v2

  deploy:
    needs: [test, security]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - name: Deploy to production
        run: |
          echo "Deploying to production..."
          npm run deploy:prod`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <GitBranch className="w-4 h-4" />
            <span>DevOps Excellence</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-6">
            CI/CD Pipeline
            <br />
            <span className="text-gray-800">Automation</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
            Experience our sophisticated continuous integration and deployment pipeline that 
            automates testing, security scanning, and deployment processes for rapid, reliable software delivery.
          </p>

          {/* Pipeline Visualization */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex items-center justify-between p-6 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 shadow-lg">
              {pipelineSteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === activeStep;
                const isCompleted = step.status === 'completed';
                
                return (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                    <div className={`relative p-3 rounded-full transition-all duration-300 ${
                      isCompleted 
                        ? 'bg-green-100 text-green-600 scale-110' 
                        : isActive 
                        ? 'bg-blue-100 text-blue-600 scale-110 animate-pulse' 
                        : 'bg-gray-100 text-gray-400'
                    }`}>
                      <Icon className="w-6 h-6" />
                      {isCompleted && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full" />
                      )}
                    </div>
                    <span className={`text-sm font-medium ${
                      isCompleted ? 'text-green-600' : isActive ? 'text-blue-600' : 'text-gray-400'
                    }`}>
                      {step.name}
                    </span>
                    
                    {index < pipelineSteps.length - 1 && (
                      <div className={`absolute top-6 left-1/2 w-20 h-0.5 transition-colors duration-300 ${
                        isCompleted ? 'bg-green-300' : 'bg-gray-200'
                      }`} style={{ transform: 'translateX(50%)' }} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                <AnimatedCounter end={2.3} suffix=" min" />
              </div>
              <div className="text-gray-600">Avg Deploy Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                <AnimatedCounter end={99.8} suffix="%" />
              </div>
              <div className="text-gray-600">Pipeline Success</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                <AnimatedCounter end={847} />
              </div>
              <div className="text-gray-600">Daily Deployments</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">
                <AnimatedCounter end={0} suffix=" downtime" />
              </div>
              <div className="text-gray-600">This Month</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Pipeline Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isVisible = visibleCards.includes(index);
              
              return (
                <div
                  key={index}
                  className={`transform transition-all duration-500 ${
                    isVisible 
                      ? 'translate-y-0 opacity-100' 
                      : 'translate-y-8 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <GlowCard glowColor={feature.color} className="p-6 h-full">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`p-3 rounded-lg ${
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
                      <h3 className="text-xl font-semibold text-gray-800">
                        {feature.title}
                      </h3>
                    </div>
                    
                    <p className="text-gray-600 mb-6">
                      {feature.description}
                    </p>
                    
                    <div className="space-y-2">
                      {feature.metrics.map((metric, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm text-gray-600">{metric}</span>
                        </div>
                      ))}
                    </div>
                  </GlowCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* YAML Configuration */}
      <section className="py-16 px-4 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-white mb-8">
            GitHub Actions Configuration
          </h2>
          
          <GlowCard className="p-0 overflow-hidden">
            <div className="bg-gray-900 text-green-400 p-6 font-mono text-sm overflow-x-auto">
              <pre className="whitespace-pre-wrap">
                <code>{yamlConfig}</code>
              </pre>
            </div>
          </GlowCard>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            CI/CD Benefits
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Faster time to market with automated pipelines',
              'Reduced deployment risks through testing',
              'Consistent and repeatable deployments',
              'Early detection of integration issues',
              'Improved code quality and reliability',
              'Enhanced team collaboration and productivity'
            ].map((benefit, index) => (
              <div 
                key={index}
                className="flex items-center space-x-3 p-4 bg-white/60 rounded-lg border border-gray-200"
              >
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
