"use client";

import * as React from 'react';
import { BrainCircuit, Bot, Lightbulb, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { runCampaignAnalysis } from '@/app/actions';
import type { AnalyzeCampaignPerformanceOutput } from '@/ai/flows/analyze-campaign-performance';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card } from './ui/card';
import { Skeleton } from './ui/skeleton';

export default function AnalyticsSection() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [analysis, setAnalysis] =
    React.useState<AnalyzeCampaignPerformanceOutput | null>(null);
  const { toast } = useToast();

  const handleAnalysis = async () => {
    setIsLoading(true);
    setAnalysis(null);
    const { data, error } = await runCampaignAnalysis();
    setIsLoading(false);
    if (error) {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: error,
      });
    } else {
      setAnalysis(data);
    }
  };

  return (
    <section id="analytics">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            AI-Powered Performance Analytics
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Our custom LLM tool proactively analyzes your campaign data to
            uncover trends, detect anomalies, and provide actionable insights
            to boost performance. Click the button to see a live demo.
          </p>
          <Button
            onClick={handleAnalysis}
            disabled={isLoading}
            size="lg"
            className="mt-6 w-full sm:w-auto bg-gradient-to-r from-[#FF9800] to-[#2196F3] text-primary-foreground font-bold hover:opacity-90 transition-opacity"
          >
            <BrainCircuit className="mr-2 h-5 w-5" />
            {isLoading ? 'Analyzing...' : 'Analyze Campaign Data'}
          </Button>
        </div>
        <Card className="min-h-[300px] p-6">
          {isLoading && <LoadingSkeleton />}
          {analysis && <AnalysisResults data={analysis} />}
          {!isLoading && !analysis && <InitialState />}
        </Card>
      </div>
    </section>
  );
}

const InitialState = () => (
  <div className="flex h-full flex-col items-center justify-center text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
      <Bot className="h-8 w-8 text-primary" />
    </div>
    <h3 className="mt-4 font-semibold">Awaiting Analysis</h3>
    <p className="mt-1 text-sm text-muted-foreground">
      Click the button to run a sample performance analysis.
    </p>
  </div>
);

const LoadingSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-8 w-3/4" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-5/6" />
    <div className="pt-4 space-y-4">
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
    </div>
  </div>
);

const AnalysisResults = ({
  data,
}: {
  data: AnalyzeCampaignPerformanceOutput;
}) => (
  <div>
    <h3 className="text-xl font-bold font-headline">Analysis Complete</h3>
    <p className="mt-1 text-muted-foreground">{data.summary}</p>
    <Accordion type="single" collapsible className="w-full mt-4" defaultValue="item-1">
      <AccordionItem value="item-1">
        <AccordionTrigger>
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-primary" />
            Key Trends
          </div>
        </AccordionTrigger>
        <AccordionContent className="font-code text-sm">
          {data.keyTrends}
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            Anomalies Detected
          </div>
        </AccordionTrigger>
        <AccordionContent className="font-code text-sm">
          {data.anomalies}
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>
          <div className="flex items-center gap-2">
            <BrainCircuit className="h-4 w-4 text-accent" />
            Actionable Insights
          </div>
        </AccordionTrigger>
        <AccordionContent className="font-code text-sm">
          {data.actionableInsights}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  </div>
);
