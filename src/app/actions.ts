"use server";

import { analyzeCampaignPerformance } from '@/ai/flows/analyze-campaign-performance';
import type { AnalyzeCampaignPerformanceOutput } from '@/ai/flows/analyze-campaign-performance';

export async function runCampaignAnalysis(): Promise<{
  data: AnalyzeCampaignPerformanceOutput | null;
  error: string | null;
}> {
  try {
    // In a real application, this data would come from Firebase Analytics or another source.
    const mockCampaignData = [
      { date: '2024-07-01', campaign: 'Summer Sale', clicks: 1200, cost: 300, conversions: 50 },
      { date: '2024-07-02', campaign: 'Summer Sale', clicks: 1350, cost: 320, conversions: 55 },
      { date: '2024-07-03', campaign: 'Summer Sale', clicks: 1100, cost: 280, conversions: 45 },
      { date: '2024-07-01', campaign: 'New Product Launch', clicks: 800, cost: 400, conversions: 60 },
      { date: '2024-07-02', campaign: 'New Product Launch', clicks: 950, cost: 450, conversions: 75 },
      { date: '2024-07-03', campaign: 'New Product Launch', clicks: 1500, cost: 500, conversions: 120 }, // Anomaly: high conversions
      { date: '2024-07-01', campaign: 'Brand Awareness', clicks: 5000, cost: 250, conversions: 5 },
      { date: '2024-07-02', campaign: 'Brand Awareness', clicks: 5200, cost: 260, conversions: 6 },
      { date: '2024-07-03', campaign: 'Brand Awareness', clicks: 2500, cost: 255, conversions: 3 }, // Anomaly: low clicks
    ];

    const result = await analyzeCampaignPerformance({
      campaignData: JSON.stringify(mockCampaignData, null, 2),
    });

    return { data: result, error: null };
  } catch (err) {
    console.error(err);
    const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
    return { data: null, error: `Failed to analyze campaign performance: ${errorMessage}` };
  }
}
