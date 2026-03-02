
import { useCallback } from 'react';
import { toast } from "@/hooks/use-toast";

interface ErrorWithMessage {
  message: string;
}

interface ErrorOptions {
  title?: string;
  description?: string;
  logError?: boolean;
  showToast?: boolean;
}

export const useErrorHandler = () => {
  const handleError = useCallback((
    error: unknown, 
    options: ErrorOptions = {}
  ) => {
    const {
      title = "Error",
      description,
      logError = true,
      showToast = true
    } = options;

    let errorMessage = "An unexpected error occurred";
    
    if (error instanceof Error) {
      errorMessage = error.message;
    } else if (typeof error === 'string') {
      errorMessage = error;
    } else if (error && typeof error === 'object' && 'message' in error) {
      errorMessage = (error as ErrorWithMessage).message;
    }

    if (logError) {
      console.error('Error handled:', error);
    }

    if (showToast) {
      toast({
        title,
        description: description || errorMessage,
        variant: "destructive",
      });
    }

    return errorMessage;
  }, []);

  return { handleError };
};
