import Image from 'next/image';
import { PageHeader } from '@/components/page-header';
import MoodTracker from '@/components/mood-tracker';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-dashboard');

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's a look at your mental wellness journey."
      />
      
      <div className="grid gap-8">
        {heroImage && (
           <Card className="overflow-hidden">
             <div className="relative aspect-[3/1] w-full">
                <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                />
             </div>
           </Card>
        )}
        <MoodTracker />
      </div>
    </div>
  );
}
