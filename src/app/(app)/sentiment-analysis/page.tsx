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
import { Label } from "@/components/ui/label";
import { performSentimentAnalysis } from "@/lib/actions";
import type { FormState } from "@/lib/types";
import { Loader2, UploadCloud, CheckCircle, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { AnalyzeConsumerSentimentOutput } from "@/ai/flows/analyze-consumer-sentiment";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
      Analyze Now
    </Button>
  );
}

const sampleData = {
  reviews: `
    - "Absolutely love the new coffee maker! It's fast, quiet, and makes the perfect cup every time. 5/5 stars."
    - "The battery life on this laptop is incredible. I can work all day without needing to charge. Highly recommend."
    - "I was disappointed with the quality of the t-shirt. It shrank after the first wash. Would not buy again."
    - "Great customer service! I had an issue with my order and they resolved it quickly and professionally."
    - "The user interface for the new software update is confusing and not intuitive. Please bring back the old design."
    - "The shipping was delayed by a week with no communication. Frustrating experience."
  `,
  social: `
    - @UserA: Just got the new #SuperPhone and the camera is a game-changer! #tech #gadgets
    - @UserB: Is anyone else having issues with the #MegaApp crashing after the latest update? Super frustrating. #fail
    - @InfluencerC: Excited to partner with #BrandX on their new sustainable product line! It's amazing! #ad #ecofriendly
    - @UserD: The season finale of #StreamShow was mind-blowing! Can't wait for the next season. #tv
    - @UserE: Waited 45 minutes in line at the new cafe. The coffee was good, but not worth the wait. #service
  `
};


export default function SentimentAnalysisPage() {
  const initialState: FormState<AnalyzeConsumerSentimentOutput> = { message: "" };
  const [state, formAction] = useActionState(performSentimentAnalysis, initialState);
  const [socialMediaData, setSocialMediaData] = useState("");
  const { toast } = useToast();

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
          <h1 className="text-3xl font-bold tracking-tight">Consumer Sentiment Analysis</h1>
          <p className="text-muted-foreground mt-1">
            Paste in customer feedback or social media posts to analyze sentiment.
          </p>
        </div>
        <Card>
          <form action={formAction}>
            <CardHeader>
              <CardTitle>Enter Data</CardTitle>
              <CardDescription>Paste your data below or use a sample.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid w-full items-center gap-2">
                <Label htmlFor="socialMediaData">Social Media & Review Data</Label>
                <Textarea 
                  id="socialMediaData" 
                  name="socialMediaData"
                  placeholder="Paste customer reviews, social media posts, etc."
                  rows={10}
                  required
                  value={socialMediaData}
                  onChange={(e) => setSocialMediaData(e.target.value)}
                />
                {state.errors?.socialMediaData && <p className="text-sm text-destructive">{state.errors.socialMediaData.join(", ")}</p>}
              </div>
               <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" size="sm" type="button" onClick={() => setSocialMediaData(sampleData.reviews.trim())}>
                  Customer Reviews
                </Button>
                <Button variant="outline" size="sm" type="button" onClick={() => setSocialMediaData(sampleData.social.trim())}>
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
                <CardTitle className="flex items-center"><CheckCircle className="text-green-500 mr-2"/> Analysis Complete</CardTitle>
              </CardHeader>
              <CardContent>
                <h3 className="font-semibold mb-2">Overall Sentiment Summary</h3>
                <p className="text-muted-foreground">{state.data.sentimentSummary}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Emerging Trends</CardTitle></CardHeader>
              <CardContent><p className="text-muted-foreground">{state.data.emergingTrends}</p></CardContent>
            </Card>
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader><CardTitle>Positive Keywords</CardTitle></CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {state.data.positiveKeywords.split(',').map(k => k.trim()).filter(Boolean).map(keyword => <Badge key={keyword} variant="secondary" className="bg-green-500/10 text-green-300 border-green-500/20">{keyword}</Badge>)}
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Negative Keywords</CardTitle></CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                {state.data.negativeKeywords.split(',').map(k => k.trim()).filter(Boolean).map(keyword => <Badge key={keyword} variant="destructive" className="bg-red-500/10 text-red-300 border-red-500/20">{keyword}</Badge>)}
                </CardContent>
              </Card>
            </div>
          </>
        ) : (
          <Card className="flex-1 flex flex-col items-center justify-center text-center p-8 border-dashed">
            <Search className="h-16 w-16 text-muted-foreground/50"/>
            <h2 className="mt-4 text-xl font-semibold">Analysis Results</h2>
            <p className="mt-1 text-muted-foreground">Your sentiment analysis results will appear here.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
