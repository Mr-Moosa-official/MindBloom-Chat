import { PageHeader } from '@/components/page-header';
import ReflectionGenerator from '@/components/reflection-generator';
import { Card, CardContent } from '@/components/ui/card';

export default function ReflectionPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <PageHeader
        title="Guided Reflection"
        description="Select a mood and write down your thoughts to receive a personalized prompt."
      />
      <Card>
        <CardContent className="pt-6">
          <ReflectionGenerator />
        </CardContent>
      </Card>
    </div>
  );
}
