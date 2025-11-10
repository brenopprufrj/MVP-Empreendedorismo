
import { AppLayout } from '@/components/app-layout';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { NutriScanIcon } from '@/components/icons';

export default function AboutPage() {
  return (
    <AppLayout>
      <PageHeader
        title="Sobre o NutriScan"
        description="Nossa missão e filosofia."
      />
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <div className="inline-block bg-muted p-4 rounded-full mx-auto mb-4">
                <NutriScanIcon className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl">Nossa Filosofia</CardTitle>
          </CardHeader>
          <CardContent className="text-center text-lg text-muted-foreground italic px-8 pb-8">
            <p>
              “O NutriScan nasceu da ideia de aplicar os princípios de{' '}
              <span className="font-semibold text-foreground not-italic">effectuation</span> —
              começar com o que temos e cocriar valor com o usuário.
            </p>
            <p className="mt-4">
              Nosso objetivo é transformar o simples ato de abrir a geladeira em
              uma oportunidade de consciência alimentar e sustentabilidade.”
            </p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
