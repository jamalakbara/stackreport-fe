import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Zap } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Zap className="h-4 w-4" />
            Marketing Metrics Dashboard
          </div>

          <h1 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Unified Marketing Insights
          </h1>

          <p className="text-xl text-slate-600 dark:text-slate-400">
            Connect your Meta and TikTok ad accounts to get real-time performance
            metrics, compare campaigns, and make data-driven decisions.
          </p>

          <div className="flex gap-4 justify-center pt-4">
            <Link href="/login">
              <Button size="lg" className="h-12 px-8">
                Get Started
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline" className="h-12 px-8">
                Create Account
              </Button>
            </Link>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
          <Card className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-slate-200/50 dark:border-slate-700/50">
            <CardHeader>
              <BarChart3 className="h-10 w-10 text-blue-500 mb-2" />
              <CardTitle>Cross-Platform Analytics</CardTitle>
              <CardDescription>
                View Meta and TikTok campaign data in one unified dashboard
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-slate-200/50 dark:border-slate-700/50">
            <CardHeader>
              <TrendingUp className="h-10 w-10 text-green-500 mb-2" />
              <CardTitle>Real-Time Metrics</CardTitle>
              <CardDescription>
                Track impressions, clicks, spend, and ROAS as they happen
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-slate-200/50 dark:border-slate-700/50">
            <CardHeader>
              <Zap className="h-10 w-10 text-purple-500 mb-2" />
              <CardTitle>Export Reports</CardTitle>
              <CardDescription>
                Generate PDF and CSV reports for stakeholders
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </main>
  );
}
