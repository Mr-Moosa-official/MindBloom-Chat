'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generatePrompt } from '@/app/reflection/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Wand2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  prompt: '',
  error: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Generating...' : 'Generate Prompt'}
    </Button>
  );
}

export default function ReflectionGenerator() {
  const [state, formAction] = useFormState(generatePrompt, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  const handleFormAction = (formData: FormData) => {
    formAction(formData);
    // Don't reset the form, user might want to edit their entry
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <form ref={formRef} action={handleFormAction} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="mood">1. Select your current mood</Label>
          <Select name="mood" required>
            <SelectTrigger id="mood">
              <SelectValue placeholder="Select a mood" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Happy">Happy</SelectItem>
              <SelectItem value="Calm">Calm</SelectItem>
              <SelectItem value="Neutral">Neutral</SelectItem>
              <SelectItem value="Anxious">Anxious</SelectItem>
              <SelectItem value="Sad">Sad</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="entry">2. Write about what's on your mind</Label>
          <Textarea
            id="entry"
            name="entry"
            placeholder="For example: 'I had a stressful day at work' or 'I'm feeling excited about my upcoming trip.'"
            rows={5}
            required
            minLength={10}
          />
        </div>

        <SubmitButton />
      </form>

      <div className="flex items-center justify-center">
        {state.prompt ? (
          <Card className="w-full bg-accent border-accent-foreground/20">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Wand2 className="text-primary"/>
                Your Reflection Prompt
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-medium">{state.prompt}</p>
            </CardContent>
          </Card>
        ) : (
            <div className="text-center text-muted-foreground">
                <p>Your personalized prompt will appear here.</p>
            </div>
        )}
      </div>
    </div>
  );
}
