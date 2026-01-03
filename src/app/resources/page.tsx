import { PageHeader } from '@/components/page-header';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookCheck, Brain, Waves, Zap } from 'lucide-react';

const resources = [
  {
    id: 'anxiety',
    title: 'Managing Anxiety',
    icon: Zap,
    content: "Anxiety is a natural human response, but it can be overwhelming. Try the 5-4-3-2-1 grounding technique: Acknowledge 5 things you see, 4 things you can touch, 3 things you can hear, 2 things you can smell, and 1 thing you can taste. This helps bring you back to the present moment.",
  },
  {
    id: 'stress',
    title: 'Stress Reduction',
    icon: Brain,
    content: "When stressed, your body is in a 'fight or flight' state. Deep, diaphragmatic breathing can activate the relaxation response. Inhale slowly through your nose for 4 seconds, hold for 7, and exhale slowly through your mouth for 8 seconds. Repeat several times.",
  },
  {
    id: 'mindfulness',
    title: 'Mindfulness Practices',
    icon: Waves,
    content: "Mindfulness is the practice of being present and fully aware. A simple mindfulness exercise is to focus on a single object, like a pen. Notice its color, texture, weight, and shape. When your mind wanders, gently bring your focus back to the object without judgment.",
  },
  {
    id: 'sleep',
    title: 'Improving Sleep',
    icon: BookCheck,
    content: "Good sleep is crucial for mental health. Create a relaxing bedtime routine. Avoid screens at least an hour before bed. Make your bedroom dark, quiet, and cool. If you can't sleep, get up for a few minutes and do something relaxing until you feel sleepy again.",
  }
];

export default function ResourcesPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <PageHeader
        title="Resource Library"
        description="Explore coping strategies and information to support your mental well-being."
      />
      <Accordion type="single" collapsible className="w-full">
        {resources.map((resource) => (
          <AccordionItem key={resource.id} value={resource.id}>
            <AccordionTrigger className="text-lg font-headline hover:no-underline">
              <div className="flex items-center gap-3">
                <resource.icon className="h-6 w-6 text-primary" />
                {resource.title}
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-base px-2">
              {resource.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
