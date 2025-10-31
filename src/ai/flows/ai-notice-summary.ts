'use server';

/**
 * @fileOverview A flow for summarizing lengthy notices using AI.
 *
 * - summarizeNotice - A function that summarizes a given notice.
 * - SummarizeNoticeInput - The input type for the summarizeNotice function.
 * - SummarizeNoticeOutput - The return type for the summarizeNotice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeNoticeInputSchema = z.object({
  noticeText: z
    .string()
    .describe('The text of the notice to be summarized.'),
});
export type SummarizeNoticeInput = z.infer<typeof SummarizeNoticeInputSchema>;

const SummarizeNoticeOutputSchema = z.object({
  summary: z.string().describe('The summarized text of the notice.'),
});
export type SummarizeNoticeOutput = z.infer<typeof SummarizeNoticeOutputSchema>;

export async function summarizeNotice(input: SummarizeNoticeInput): Promise<SummarizeNoticeOutput> {
  return summarizeNoticeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeNoticePrompt',
  input: {schema: SummarizeNoticeInputSchema},
  output: {schema: SummarizeNoticeOutputSchema},
  prompt: `You are an administrative assistant tasked with summarizing notices for school staff. Your goal is to create a short, concise summary of the notice that captures the main points.

Notice Text: {{{noticeText}}}`,
});

const summarizeNoticeFlow = ai.defineFlow(
  {
    name: 'summarizeNoticeFlow',
    inputSchema: SummarizeNoticeInputSchema,
    outputSchema: SummarizeNoticeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
