import { useState } from 'react';
import { BookOpen, Code, FileText, GitBranch, Settings, ChevronRight, Search, Download } from 'lucide-react';
import Header from '@/react-app/components/Header';
import GlowCard from '@/react-app/components/GlowCard';

export default function Docs() {
  const [activeSection, setActiveSection] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      icon: BookOpen,
      content: {
        title: 'Project Overview',
        description: 'Comprehensive documentation for DevQuality Pro - showcasing automated testing and CI/CD excellence.',
        subsections: [
          {
            title: 'Architecture',
            content: `Our application follows a modern full-stack architecture built with:

• Frontend: React 19 with TypeScript
• Backend: Hono framework on Cloudflare Workers
• Database: Cloudflare D1 (SQLite)
• Testing: Jest with comprehensive test suites
• CI/CD: GitHub Actions with automated pipelines
• Deployment: Cloudflare Workers with zero downtime

The architecture emphasizes:
- Scalability and performance
- Security and reliability
- Maintainability and code quality
- Automated testing and deployment`
          },
          {
            title: 'Design Principles',
            content: `Our development follows key principles:

1. Test-Driven Development (TDD)
   - Write tests before implementation
   - Maintain 95%+ code coverage
   - Comprehensive unit and integration tests

2. Continuous Integration/Deployment
   - Automated builds on every commit
   - Security scanning and quality gates
   - Zero-downtime deployments

3. Code Quality Standards
   - TypeScript for type safety
   - ESLint and Prettier for consistency
   - Automated code reviews
   - Performance monitoring`
          }
        ]
      }
    },
    {
      id: 'testing',
      title: 'Testing Guide',
      icon: Code,
      content: {
        title: 'Testing Documentation',
        description: 'Complete guide to our automated testing strategy and implementation.',
        subsections: [
          {
            title: 'Unit Testing',
            content: `Jest Configuration and Best Practices:

// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/test/setup.ts'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/test/**/*'
  ],
  coverageThreshold: {
    global: {
      branches: 90,
      functions: 90,
      lines: 90,
      statements: 90
    }
  }
};

Testing Strategies:
• Component testing with React Testing Library
• Hook testing with @testing-library/react-hooks
• API testing with supertest
• Snapshot testing for UI consistency`
          },
          {
            title: 'Integration Testing',
            content: `End-to-End Testing Strategy:

• Database integration tests
• API endpoint testing
• Cross-browser compatibility
• Performance benchmarking
• Security vulnerability scanning

Example Integration Test:
describe('User Registration Flow', () => {
  test('should register new user successfully', async () => {
    const userData = { email: 'test@example.com', name: 'Test User' };
    const response = await request(app)
      .post('/api/users')
      .send(userData)
      .expect(201);
    
    expect(response.body).toMatchObject({
      id: expect.any(String),
      email: userData.email,
      name: userData.name
    });
  });
});`
          }
        ]
      }
    },
    {
      id: 'cicd',
      title: 'CI/CD Pipeline',
      icon: GitBranch,
      content: {
        title: 'CI/CD Documentation',
        description: 'Detailed guide to our continuous integration and deployment processes.',
        subsections: [
          {
            title: 'GitHub Actions Workflow',
            content: `Pipeline Configuration:

name: CI/CD Pipeline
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
      - run: npm ci
      - run: npm run test:coverage
      - run: npm run lint
      - run: npm run type-check

Pipeline Stages:
1. Code Quality Checks
2. Automated Testing
3. Security Scanning
4. Build Process
5. Deployment`
          },
          {
            title: 'Deployment Strategy',
            content: `Blue-Green Deployment Process:

• Zero-downtime deployments
• Automatic rollback capabilities
• Health checks and monitoring
• A/B testing support
• Gradual traffic shifting

Deployment Environments:
- Development: Feature branch deploys
- Staging: Integration testing
- Production: Main branch deploys

Monitoring and Alerting:
- Real-time performance metrics
- Error tracking and reporting
- Uptime monitoring
- Security event logging`
          }
        ]
      }
    },
    {
      id: 'api',
      title: 'API Reference',
      icon: FileText,
      content: {
        title: 'API Documentation',
        description: 'Complete API reference with endpoints, authentication, and examples.',
        subsections: [
          {
            title: 'Authentication',
            content: `API Authentication using Mocha Users Service:

import { getUserId } from '@getmocha/users-service';

// Middleware for protected routes
const authMiddleware = async (c: Context, next: Next) => {
  const userId = await getUserId(c.req);
  if (!userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  c.set('userId', userId);
  await next();
};

// Usage in routes
app.get('/api/protected', authMiddleware, async (c) => {
  const userId = c.get('userId');
  return c.json({ message: 'Access granted', userId });
});`
          },
          {
            title: 'Endpoints',
            content: `Core API Endpoints:

GET /api/health
- Health check endpoint
- Returns: { status: 'ok', timestamp: string }

POST /api/users
- Create new user
- Body: { email: string, name: string }
- Returns: User object with id

GET /api/users/:id
- Get user by ID
- Returns: User object or 404

PUT /api/users/:id
- Update user
- Body: Partial user object
- Returns: Updated user object

DELETE /api/users/:id
- Delete user
- Returns: 204 No Content`
          }
        ]
      }
    },
    {
      id: 'deployment',
      title: 'Deployment',
      icon: Settings,
      content: {
        title: 'Deployment Guide',
        description: 'Step-by-step deployment instructions and configuration.',
        subsections: [
          {
            title: 'Environment Setup',
            content: `Development Environment Setup:

1. Clone the repository
   git clone <repository-url>
   cd devquality-pro

2. Install dependencies
   npm install

3. Environment configuration
   cp .env.example .env.local
   # Configure required environment variables

4. Database setup
   npm run db:migrate

5. Start development server
   npm run dev

Required Environment Variables:
- MOCHA_USERS_SERVICE_API_KEY
- MOCHA_USERS_SERVICE_API_URL
- DATABASE_URL (for D1 database)`
          },
          {
            title: 'Production Deployment',
            content: `Production Deployment Process:

1. Build the application
   npm run build

2. Run tests
   npm test

3. Deploy to Cloudflare Workers
   npm run deploy

Cloudflare Configuration:
- Workers: Serverless runtime
- D1: SQLite database
- R2: Object storage (if needed)
- Pages: Static asset hosting

Monitoring Setup:
- Health check endpoints
- Error tracking with Sentry
- Performance monitoring
- Log aggregation`
          }
        ]
      }
    }
  ];

  const activeContent = sections.find(s => s.id === activeSection)?.content;

  const filteredSections = sections.filter(section =>
    section.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    section.content.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <BookOpen className="w-4 h-4" />
            <span>Technical Documentation</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-6">
            Documentation
            <br />
            <span className="text-gray-800">Hub</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Comprehensive technical documentation covering architecture, testing strategies, 
            CI/CD processes, and deployment procedures.
          </p>

          {/* Search */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>
      </section>

      {/* Documentation Content */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <GlowCard glowColor="purple" className="p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  Documentation Sections
                </h3>
                
                <nav className="space-y-2">
                  {filteredSections.map((section) => {
                    const Icon = section.icon;
                    const isActive = section.id === activeSection;
                    
                    return (
                      <button
                        key={section.id}
                        onClick={() => setActiveSection(section.id)}
                        className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                          isActive 
                            ? 'bg-purple-100 text-purple-700 border border-purple-200' 
                            : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                        }`}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="font-medium">{section.title}</span>
                        <ChevronRight className={`w-4 h-4 ml-auto transition-transform ${
                          isActive ? 'rotate-90' : ''
                        }`} />
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <button className="w-full flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium">
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                </div>
              </GlowCard>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {activeContent && (
                <GlowCard className="p-8">
                  <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800 mb-4">
                      {activeContent.title}
                    </h1>
                    <p className="text-lg text-gray-600">
                      {activeContent.description}
                    </p>
                  </div>

                  <div className="space-y-8">
                    {activeContent.subsections.map((subsection, index) => (
                      <div key={index}>
                        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                          {subsection.title}
                        </h2>
                        <div className="prose prose-lg max-w-none">
                          <pre className="whitespace-pre-wrap bg-gray-50 p-6 rounded-lg border text-sm font-mono text-gray-700 leading-relaxed">
                            {subsection.content}
                          </pre>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-200">
                    <button
                      onClick={() => {
                        const currentIndex = sections.findIndex(s => s.id === activeSection);
                        if (currentIndex > 0) {
                          setActiveSection(sections[currentIndex - 1].id);
                        }
                      }}
                      className="flex items-center space-x-2 text-purple-600 hover:text-purple-700 disabled:text-gray-400 disabled:cursor-not-allowed"
                      disabled={sections.findIndex(s => s.id === activeSection) === 0}
                    >
                      <ChevronRight className="w-4 h-4 rotate-180" />
                      <span>Previous</span>
                    </button>
                    
                    <button
                      onClick={() => {
                        const currentIndex = sections.findIndex(s => s.id === activeSection);
                        if (currentIndex < sections.length - 1) {
                          setActiveSection(sections[currentIndex + 1].id);
                        }
                      }}
                      className="flex items-center space-x-2 text-purple-600 hover:text-purple-700 disabled:text-gray-400 disabled:cursor-not-allowed"
                      disabled={sections.findIndex(s => s.id === activeSection) === sections.length - 1}
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </GlowCard>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
