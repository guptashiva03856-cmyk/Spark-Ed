"use client";

import { useState } from "react";
import { summarizeNotice } from "@/ai/flows/ai-notice-summary";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles } from "lucide-react";

interface NoticeSummarizerProps {
  noticeText: string;
}

export default function NoticeSummarizer({ noticeText }: NoticeSummarizerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSummarize = async () => {
    setIsLoading(true);
    setSummary("");
    try {
      const result = await summarizeNotice({ noticeText });
      setSummary(result.summary);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to summarize notice.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const onOpen = () => {
    setIsOpen(true);
    handleSummarize();
  }

  return (
    <>
      <Button onClick={onOpen} size="sm">
        <Sparkles className="mr-2 h-4 w-4" />
        Summarize
      </Button>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>AI Notice Summary</DialogTitle>
            <DialogDescription>
              An AI-generated summary of the notice content.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            {isLoading ? (
              <div className="flex items-center justify-center h-24">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">{summary}</p>
            )}
          </div>
          <DialogFooter>
            <Button onClick={() => setIsOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
