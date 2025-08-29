
"use server";

import { z } from "zod";
import { analyzeConsumerSentiment } from "@/ai/flows/analyze-consumer-sentiment";
import { benchmarkCompetitorStrategies } from "@/ai/flows/benchmark-competitor-strategies";
import { predictMarketTrends } from "@/ai/flows/predict-market-trends";
import { generateExecutiveSummary } from "@/ai/flows/generate-executive-summary";
import type { FormState } from "./types";
import type { AnalyzeConsumerSentimentOutput } from "@/ai/flows/analyze-consumer-sentiment";
import type { BenchmarkCompetitorStrategiesOutput } from "@/ai/flows/benchmark-competitor-strategies";
import type { PredictMarketTrendsOutput } from "@/ai/flows/predict-market-trends";
import type { GenerateExecutiveSummaryOutput } from "@/ai/flows/generate-executive-summary";

const sentimentSchema = z.object({
  socialMediaData: z.string().min(1, "Social media data is required."),
});

export async function performSentimentAnalysis(
  prevState: FormState<AnalyzeConsumerSentimentOutput>,
  formData: FormData
): Promise<FormState<AnalyzeConsumerSentimentOutput>> {
  try {
    const validatedFields = sentimentSchema.safeParse({
      socialMediaData: formData.get("socialMediaData"),
    });

    if (!validatedFields.success) {
      return {
        message: "Validation failed. Please check your input.",
        errors: {
            ...validatedFields.error.flatten().fieldErrors,
            _form: ["Validation failed."]
        }
      };
    }
    
    const result = await analyzeConsumerSentiment({ socialMediaData: validatedFields.data.socialMediaData });

    return {
      message: "Analysis successful",
      data: result,
    };
  } catch (e: any) {
    return {
      message: e.message || "An unexpected error occurred.",
      errors: {_form: [e.message || "An unexpected error occurred."]},
    };
  }
}


const benchmarkSchema = z.object({
  competitorProfile1: z.string().min(1, "Competitor Profile 1 is required."),
  competitorProfile2: z.string().min(1, "Competitor Profile 2 is required."),
  productDescription: z.string().min(1, "Product Description is required."),
});

export async function performCompetitiveBenchmarking(
  prevState: FormState<BenchmarkCompetitorStrategiesOutput>,
  formData: FormData
): Promise<FormState<BenchmarkCompetitorStrategiesOutput>> {
    try {
        const validatedFields = benchmarkSchema.safeParse({
            competitorProfile1: formData.get("competitorProfile1"),
            competitorProfile2: formData.get("competitorProfile2"),
            productDescription: formData.get("productDescription"),
        });

        if (!validatedFields.success) {
            return {
                message: "Validation failed. Please fill all fields.",
                errors: validatedFields.error.flatten().fieldErrors,
            };
        }

        const result = await benchmarkCompetitorStrategies(validatedFields.data);

        return {
            message: "Benchmarking successful",
            data: result,
        };
    } catch (e: any) {
        return {
            message: e.message || "An unexpected error occurred.",
            errors: {_form: [e.message || "An unexpected error occurred."]},
        };
    }
}


const trendSchema = z.object({
    marketData: z.string().min(1, "Market data is required."),
});

export async function performTrendPrediction(
  prevState: FormState<PredictMarketTrendsOutput>,
  formData: FormData
): Promise<FormState<PredictMarketTrendsOutput>> {
    try {
        const validatedFields = trendSchema.safeParse({
            marketData: formData.get("marketData"),
        });

        if (!validatedFields.success) {
            return {
                message: "Validation failed. Please enter market data.",
                errors: validatedFields.error.flatten().fieldErrors,
            };
        }

        const result = await predictMarketTrends(validatedFields.data);

        return {
            message: "Prediction successful",
            data: result,
        };
    } catch (e: any) {
        return {
            message: e.message || "An unexpected error occurred.",
            errors: {_form: [e.message || "An unexpected error occurred."]},
        };
    }
}


const reportSchema = z.object({
    analyzedData: z.string().min(1, "Analyzed data is required."),
});

export async function performReportGeneration(
  prevState: FormState<GenerateExecutiveSummaryOutput>,
  formData: FormData
): Promise<FormState<GenerateExecutiveSummaryOutput>> {
    try {
        const validatedFields = reportSchema.safeParse({
            analyzedData: formData.get("analyzedData"),
        });

        if (!validatedFields.success) {
            return {
                message: "Validation failed. Please enter analyzed data.",
                errors: validatedFields.error.flatten().fieldErrors,
            };
        }

        const result = await generateExecutiveSummary(validatedFields.data);

        return {
            message: "Report generation successful",
            data: result,
        };
    } catch (e: any) {
        return {
            message: e.message || "An unexpected error occurred.",
            errors: {_form: [e.message || "An unexpected error occurred."]},
        };
    }
}
