"use client";

import { useActionState, useEffect, useState, useRef } from "react";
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
import { performReportGeneration } from "@/lib/actions";
import type { FormState } from "@/lib/types";
import { Loader2, FileText, CheckCircle, Lightbulb, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { GenerateExecutiveSummaryOutput } from "@/ai/flows/generate-executive-summary";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileText className="mr-2 h-4 w-4" />}
      Generate Report
    </Button>
  );
}

const sampleChartData = [
  { name: "Q1", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Q2", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Q3", total: Math.floor(Math.random() * 5000) + 1000 },
  { name: "Q4", total: Math.floor(Math.random() * 5000) + 1000 },
];

const sampleData = {
  quarterly: `
    Trend Prediction: The market for sustainable home goods is expected to grow by 15% in the next quarter, driven by increasing consumer awareness and demand for eco-friendly products.
    Sentiment Analysis: Overall positive sentiment (85%) around our new product line, with customers praising the biodegradable packaging and organic materials. Negative keywords are focused on 'price' and 'shipping times'.
    Market Forecast: Sales are projected to reach $1.2M in Q3, with the highest growth in the urban demographic aged 25-40.
  `,
  productLaunch: `
    Trend Prediction: The wearable tech market is shifting towards personalized health monitoring. We predict a surge in devices that track sleep patterns and stress levels.
    Sentiment Analysis: Early reviews for the 'Zenband' are mixed. Positive feedback focuses on its sleek design and long battery life. Negative sentiment is related to software bugs and connectivity issues with certain devices.
    Market Forecast: Initial adoption is slow, but we forecast a 30% month-over-month growth rate post-update if we address the software issues promptly.
  `,
};


export default function ReportGenerationPage() {
  const initialState: FormState<GenerateExecutiveSummaryOutput> = { message: "" };
  const [state, formAction] = useActionState(performReportGeneration, initialState);
  const { toast } = useToast();
  const [analyzedData, setAnalyzedData] = useState("");
  const reportRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);

  const handleDownloadPdf = async () => {
    const reportData = state.data;
    if (!reportData || !chartRef.current) {
        return;
    }
    
    const pdf = new jsPDF('p', 'mm', 'a4');
    const page_width = pdf.internal.pageSize.getWidth();
    const margin = 15;
    let y_pos = 20;

    pdf.setFontSize(18);
    pdf.text(reportData.reportTitle, margin, y_pos);
    y_pos += 15;

    // Executive Summary
    pdf.setFontSize(14);
    pdf.text("Executive Summary", margin, y_pos);
    y_pos += 8;
    pdf.setFontSize(11);
    const summaryLines = pdf.splitTextToSize(reportData.executiveSummary, page_width - margin * 2);
    pdf.text(summaryLines, margin, y_pos);
    y_pos += summaryLines.length * 5 + 10;
    
    // Chart
    const chartCanvas = await html2canvas(chartRef.current, {
      scale: 2,
      backgroundColor: null,
      onclone: (document) => {
        const clonedChart = document.getElementById('chart-container');
        if (clonedChart) {
          const cardElement = clonedChart.closest('.bg-card');
          if (cardElement) {
            const bgColor = window.getComputedStyle(cardElement).backgroundColor;
            clonedChart.style.backgroundColor = bgColor;
          }
        }
      }
    });

    const chartImgData = chartCanvas.toDataURL('image/png');
    const chartImgWidth = page_width - margin * 2;
    const chartImgHeight = (chartCanvas.height * chartImgWidth) / chartCanvas.width;
    
    if (y_pos + chartImgHeight > pdf.internal.pageSize.getHeight() - margin) {
      pdf.addPage();
      y_pos = margin;
    }

    pdf.setFontSize(14);
    pdf.text("Suggested Chart", margin, y_pos);
    y_pos += 6;
    pdf.setFontSize(11);
    const chartDescLines = pdf.splitTextToSize(reportData.charts, page_width - margin * 2);
    pdf.text(chartDescLines, margin, y_pos);
    y_pos += chartDescLines.length * 5 + 5;
    pdf.addImage(chartImgData, 'PNG', margin, y_pos, chartImgWidth, chartImgHeight);
    y_pos += chartImgHeight + 15;

    // Recommendations
    if (y_pos > pdf.internal.pageSize.getHeight() - margin - 20) {
      pdf.addPage();
      y_pos = margin;
    }
    
    pdf.setFontSize(14);
    pdf.text("Recommendations", margin, y_pos);
    y_pos += 8;
    pdf.setFontSize(11);
    const recommendationLines = pdf.splitTextToSize(reportData.recommendations.replace(/[•*-]/g, '\n'), page_width - margin * 2);
    pdf.text(recommendationLines, margin, y_pos);

    pdf.save('report.pdf');
  };

  useEffect(() => {
    if (state.message && state.errors) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Automated Report Generation</h1>
          <p className="text-muted-foreground mt-1">
            Generate executive summaries, charts, and recommendations from analyzed data.
          </p>
        </div>
        <Card>
          <form action={formAction}>
            <CardHeader>
              <CardTitle>Enter Analyzed Data</CardTitle>
              <CardDescription>Paste your compiled data to generate a report, or use a sample below.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid w-full items-center gap-2">
                <Label htmlFor="analyzedData">Analyzed Data</Label>
                <Textarea 
                  id="analyzedData"
                  name="analyzedData"
                  placeholder="Include trends, sentiment analysis, and market forecasts..."
                  rows={10}
                  required
                  value={analyzedData}
                  onChange={(e) => setAnalyzedData(e.target.value)}
                />
                {state.errors?.analyzedData && <p className="text-sm text-destructive">{state.errors.analyzedData.join(", ")}</p>}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" size="sm" type="button" onClick={() => setAnalyzedData(sampleData.quarterly.trim())}>
                  Quarterly Business Review
                </Button>
                <Button variant="outline" size="sm" type="button" onClick={() => setAnalyzedData(sampleData.productLaunch.trim())}>
                  New Product Launch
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
          <div ref={reportRef} id="report-content" className="space-y-4">
             <div className="flex justify-between items-center bg-card p-4 rounded-lg">
                <h2 className="text-2xl font-bold">{state.data.reportTitle}</h2>
                <Button onClick={handleDownloadPdf} variant="outline" size="sm" disabled={!state.data}>
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
            </div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center"><CheckCircle className="text-green-500 mr-2"/> Executive Summary</CardTitle>
              </CardHeader>
              <CardContent><p className="text-muted-foreground">{state.data.executiveSummary}</p></CardContent>
            </Card>
            <Card className="bg-card">
              <CardHeader>
                <CardTitle>Suggested Chart</CardTitle>
                <CardDescription>{state.data.charts}</CardDescription>
              </CardHeader>
              <CardContent ref={chartRef} id="chart-container">
                 <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={sampleChartData}>
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}K`} />
                    <Tooltip cursor={{fill: 'hsl(var(--muted))'}} contentStyle={{backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))'}}/>
                    <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <CardTitle className="flex items-center"><Lightbulb className="text-yellow-400 mr-2"/> Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  {state.data.recommendations.replace(/[•*-]/g, '').trim().split('\n').map((rec, index) => {
                    const trimmedRec = rec.trim();
                    if (trimmedRec) {
                      return <li key={index}>{trimmedRec}</li>;
                    }
                    return null;
                  })}
                </ul>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card className="flex-1 flex flex-col items-center justify-center text-center p-8 border-dashed">
            <FileText className="h-16 w-16 text-muted-foreground/50"/>
            <h2 className="mt-4 text-xl font-semibold">Generated Report</h2>
            <p className="mt-1 text-muted-foreground">Your executive summary and report will appear here.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
