import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, BarChart, BrainCircuit, Search, Users } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '@/components/icons';

const features = [
  {
    icon: <Search className="h-8 w-8 text-primary" />,
    title: 'Consumer Sentiment Analysis',
    description: 'Process social media, feedback, and reviews to identify customer sentiments and emerging trends.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Competitive Benchmarking',
    description: 'Compare competitor strategies and product features using automated document analysis.',
  },
  {
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: 'Trend Prediction',
    description: 'Utilize LLM pattern recognition to forecast market shifts for marketing, product, and business teams.',
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: 'Automated Reporting',
    description: 'Generate readable executive summaries, charts, and recommendations tailored to your data.',
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">Foresight AI</span>
          </Link>
          <Link href="/dashboard">
            <Button>
              Go to App <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 sm:py-32">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Unlock Business Intelligence with <br />
            <span className="text-primary">AI-Powered Analysis</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
            Foresight AI is a platform where you input queries or upload datasets and receive comprehensive analyses powered by LLMs.
          </p>
          <div className="mt-10">
            <Link href="/dashboard">
                <Button size="lg">
                    Get Started for Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
            </Link>
          </div>
        </section>

        <section id="features" className="bg-card py-20 sm:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                A New Era of Business Intelligence
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Harness the power of AI to make smarter, data-driven decisions.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div key={feature.title} className="text-center">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mx-auto">
                    {feature.icon}
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Foresight AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
