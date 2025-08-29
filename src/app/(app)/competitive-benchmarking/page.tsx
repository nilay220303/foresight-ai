"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { performCompetitiveBenchmarking } from "@/lib/actions";
import type { FormState } from "@/lib/types";
import { Loader2, Swords, CheckCircle, BarChart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { BenchmarkCompetitorStrategiesOutput } from "@/ai/flows/benchmark-competitor-strategies";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Swords className="mr-2 h-4 w-4" />}
      Benchmark Now
    </Button>
  );
}

const sampleData = {
  competitor1: `Global coffee chain known for consistent quality and wide variety of espresso-based drinks and pastries. Strong brand recognition and a robust loyalty program. Focuses on a 'third place' experience, with comfortable seating and WiFi. Strengths: Brand power, consistency, large marketing budget. Weaknesses: Higher price point, sometimes perceived as impersonal.`,
  competitor2: `Independent coffee shop focused on single-origin, ethically sourced beans roasted in-house. Offers pour-over and other manual brewing methods. Cultivates a strong community feel with local events and partnerships. Strengths: High-quality, unique product, strong local following, perceived authenticity. Weaknesses: Limited scale, less brand awareness outside the local area.`,
  product: `Our product is a new line of premium, ready-to-drink canned cold brew coffees. We use specialty-grade, ethically sourced beans and a unique cold-brewing process that results in a smoother, less acidic coffee. We are targeting busy professionals who want high-quality coffee on the go. Our packaging is minimalist and eco-friendly.`,
};

export default function CompetitiveBenchmarkingPage() {
  const initialState: FormState<BenchmarkCompetitorStrategiesOutput> = { message: "" };
  const [state, formAction] = useActionState(performCompetitiveBenchmarking, initialState);
  const [competitor1, setCompetitor1] = useState("");
  const [competitor2, setCompetitor2] = useState("");
  const [productDesc, setProductDesc] = useState("");
  const { toast } = useToast();

  const loadSampleData = () => {
    setCompetitor1(sampleData.competitor1);
    setCompetitor2(sampleData.competitor2);
    setProductDesc(sampleData.product);
  };

  useEffect(() => {
    if (state.message && state.errors) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Competitive Benchmarking</h1>
          <p className="text-muted-foreground mt-1">
            Analyze competitor strategies and product features.
          </p>
        </div>
        <Card>
          <form action={formAction}>
            <CardHeader>
              <CardTitle>Enter Data</CardTitle>
              <CardDescription>Provide profiles for two competitors and your own product, or use a sample.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid w-full items-center gap-2">
                <Label htmlFor="competitorProfile1">Competitor Profile 1</Label>
                <Textarea id="competitorProfile1" name="competitorProfile1" placeholder="Enter detailed text description of competitor 1..." required value={competitor1} onChange={(e) => setCompetitor1(e.target.value)} />
                {state.errors?.competitorProfile1 && <p className="text-sm text-destructive">{state.errors.competitorProfile1.join(", ")}</p>}
              </div>
              <div className="grid w-full items-center gap-2">
                <Label htmlFor="competitorProfile2">Competitor Profile 2</Label>
                <Textarea id="competitorProfile2" name="competitorProfile2" placeholder="Enter detailed text description of competitor 2..." required value={competitor2} onChange={(e) => setCompetitor2(e.target.value)} />
                 {state.errors?.competitorProfile2 && <p className="text-sm text-destructive">{state.errors.competitorProfile2.join(", ")}</p>}
              </div>
              <div className="grid w-full items-center gap-2">
                <Label htmlFor="productDescription">Your Product Description</Label>
                <Textarea id="productDescription" name="productDescription" placeholder="Enter detailed description of your product..." required value={productDesc} onChange={(e) => setProductDesc(e.target.value)} />
                 {state.errors?.productDescription && <p className="text-sm text-destructive">{state.errors.productDescription.join(", ")}</p>}
              </div>
               <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" size="sm" type="button" onClick={loadSampleData}>
                  Sample: Coffee Brands
                </Button>
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>
      </div>

      <div className="flex flex-col gap-4">
        {state.data ? (
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center"><CheckCircle className="text-green-500 mr-2"/> Comparative Analysis</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm prose-invert max-w-none">
                <p>{state.data.comparativeAnalysis}</p>
            </CardContent>
          </Card>
        ) : (
          <Card className="flex-1 flex flex-col items-center justify-center text-center p-8 border-dashed">
            <BarChart className="h-16 w-16 text-muted-foreground/50"/>
            <h2 className="mt-4 text-xl font-semibold">Analysis Results</h2>
            <p className="mt-1 text-muted-foreground">Your competitive analysis will appear here.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
