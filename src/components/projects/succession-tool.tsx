'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getSuccessionSuggestion } from '@/app/projects/actions';
import { Lightbulb, LoaderCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface SuccessionToolProps {
  projectDetails: string;
}

const initialState = {
  suggestedSuccessors: '',
  reasoning: '',
  error: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? (
        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Lightbulb className="mr-2 h-4 w-4" />
      )}
      {pending ? 'Analyzing...' : 'Suggest Successors'}
    </Button>
  );
}

export default function SuccessionTool({ projectDetails }: SuccessionToolProps) {
  const [state, formAction] = useActionState(getSuccessionSuggestion, initialState);

  return (
    <Card className="bg-primary/5">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Succession Suggestion Tool</CardTitle>
        <CardDescription>
          Use our AI tool to get suggestions for potential successors to continue this project's legacy.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <input type="hidden" name="projectDetails" value={projectDetails} />
          <SubmitButton />
        </form>

        {state.error && (
          <Alert variant="destructive" className="mt-4">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}

        {state.suggestedSuccessors && (
          <div className="mt-6 space-y-4">
            <Alert>
              <AlertTitle className="font-headline">Suggested Successors</AlertTitle>
              <AlertDescription className="prose prose-sm">
                <p>{state.suggestedSuccessors}</p>
              </AlertDescription>
            </Alert>
            <Alert>
              <AlertTitle className="font-headline">Reasoning</AlertTitle>
              <AlertDescription className="prose prose-sm">
                <p>{state.reasoning}</p>
              </AlertDescription>
            </Alert>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
