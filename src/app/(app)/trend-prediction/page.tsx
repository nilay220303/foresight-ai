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
import { performTrendPrediction } from "@/lib/actions";
import type { FormState } from "@/lib/types";
import { Loader2, TrendingUp, CheckCircle, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { PredictMarketTrendsOutput } from "@/ai/flows/predict-market-trends";
import { Progress } from "@/components/ui/progress";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <TrendingUp className="mr-2 h-4 w-4" />}
      Predict Trends
    </Button>
  );
}

const sampleData = {
  ecommerce: JSON.stringify(
    {
      "monthly_sales": [
        {"month": "January", "category": "Electronics", "sales": 120000},
        {"month": "January", "category": "Clothing", "sales": 80000},
        {"month": "February", "category": "Electronics", "sales": 135000},
        {"month": "February", "category": "Clothing", "sales": 82000},
        {"month": "March", "category": "Electronics", "sales": 150000},
        {"month": "March", "category": "Clothing", "sales": 95000}
      ],
      "top_selling_products": [
        {"product_id": "P001", "name": "Smart Watch", "units_sold": 500},
        {"product_id": "P002", "name": "Wireless Headphones", "units_sold": 750}
      ]
    }, null, 2),
  reviews: `
    - "Absolutely love the new coffee maker! It's fast, quiet, and makes the perfect cup every time. 5/5 stars."
    - "The battery life on this laptop is incredible. I can work all day without needing to charge. Highly recommend."
    - "I was disappointed with the quality of the t-shirt. It shrank after the first wash. Would not buy again."
    - "Great customer service! I had an issue with my order and they resolved it quickly and professionally."
    - "The user interface for the new software update is confusing and not intuitive. Please bring back the old design."
  `,
  social: `
    - @UserA: Just got the new #SuperPhone and the camera is a game-changer! #tech #gadgets
    - @UserB: Is anyone else having issues with the #MegaApp crashing after the latest update? Super frustrating. #fail
    - @InfluencerC: Excited to partner with #BrandX on their new sustainable product line! It's amazing! #ad #ecofriendly
    - @UserD: The season finale of #StreamShow was mind-blowing! Can't wait for the next season. #tv
  `
};

export default function TrendPredictionPage() {
  const initialState: FormState<PredictMarketTrendsOutput> = { message: "" };
  const [state, formAction] = useActionState(performTrendPrediction, initialState);
  const { toast } = useToast();
  const [marketData, setMarketData] = useState("");

  useEffect(() => {
    if (state.message && state.errors) {
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: state.message,
      });
    }
  }, [state, toast]);

  const confidenceValue = state.data ? state.data.confidenceLevel * 100 : 0;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Market Trend Prediction</h1>
          <p className="text-muted-foreground mt-1">
            Forecast market shifts based on sales data, customer reviews, etc.
          </p>
        </div>
        <Card>
          <form action={formAction}>
            <CardHeader>
              <CardTitle>Enter Market Data</CardTitle>
              <CardDescription>Provide any relevant market data for analysis, or use one of the samples below.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid w-full items-center gap-2">
                <Label htmlFor="marketData">Market Data</Label>
                <Textarea 
                  id="marketData" 
                  name="marketData" 
                  placeholder="Paste sales figures, customer reviews, competitor info, etc." 
                  rows={10} 
                  required
                  value={marketData}
                  onChange={(e) => setMarketData(e.target.value)}
                />
                {state.errors?.marketData && <p className="text-sm text-destructive">{state.errors.marketData.join(", ")}</p>}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" size="sm" type="button" onClick={() => setMarketData(sampleData.ecommerce.trim())}>
                  E-commerce Sales
                </Button>
                <Button variant="outline" size="sm" type="button" onClick={() => setMarketData(sampleData.reviews.trim())}>
                  Customer Reviews
                </Button>
                <Button variant="outline" size="sm" type="button" onClick={() => setMarketData(sampleData.social.trim())}>
                  Social Media Posts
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
          <>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center"><CheckCircle className="text-green-500 mr-2"/> Trend Prediction</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{state.data.trendPrediction}</p>
                <div className="mt-4">
                  <Label>Confidence Level: {confidenceValue.toFixed(0)}%</Label>
                  <Progress value={confidenceValue} className="w-full mt-1" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center"><Lightbulb className="text-yellow-400 mr-2"/> Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{state.data.recommendations}</p>
              </CardContent>
            </Card>
          </>
        ) : (
          <Card className="flex-1 flex flex-col items-center justify-center text-center p-8 border-dashed">
            <TrendingUp className="h-16 w-16 text-muted-foreground/50"/>
            <h2 className="mt-4 text-xl font-semibold">Prediction Results</h2>
            <p className="mt-1 text-muted-foreground">Your market trend predictions will appear here.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
