import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, FileText, Search, Swords, TrendingUp } from "lucide-react";
import Link from "next/link";

const tools = [
  {
    title: "Sentiment Analysis",
    description: "Analyze customer feedback, reviews, and social media.",
    href: "/sentiment-analysis",
    icon: <Search className="h-6 w-6" />,
  },
  {
    title: "Competitive Benchmarking",
    description: "Compare your products against competitors.",
    href: "/competitive-benchmarking",
    icon: <Swords className="h-6 w-6" />,
  },
  {
    title: "Trend Prediction",
    description: "Forecast market shifts with AI-driven insights.",
    href: "/trend-prediction",
    icon: <TrendingUp className="h-6 w-6" />,
  },
  {
    title: "Report Generation",
    description: "Create executive summaries and reports automatically.",
    href: "/report-generation",
    icon: <FileText className="h-6 w-6" />,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome to Foresight AI</h1>
        <p className="text-muted-foreground mt-1">
          Your AI-powered business intelligence co-pilot.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {tools.map((tool) => (
          <Link href={tool.href} key={tool.href} className="group">
            <Card className="h-full transition-all group-hover:border-primary group-hover:shadow-lg group-hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-medium">
                  {tool.title}
                </CardTitle>
                <div className="text-primary">{tool.icon}</div>
              </CardHeader>
              <div className="p-6 pt-0">
                <p className="text-sm text-muted-foreground">
                  {tool.description}
                </p>
                <div className="flex items-center pt-4 font-medium text-primary">
                    Start Analyzing <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
