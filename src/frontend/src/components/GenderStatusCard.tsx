import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Heart, Sparkles, Edit } from 'lucide-react';
import type { GenderInformation } from '../backend';

interface GenderStatusCardProps {
  genderInfo: GenderInformation;
  onEdit: () => void;
}

export default function GenderStatusCard({ genderInfo, onEdit }: GenderStatusCardProps) {
  return (
    <Card className="border-2 border-amber-200 dark:border-amber-900/50 shadow-xl bg-gradient-to-br from-white to-amber-50/30 dark:from-gray-800 dark:to-gray-800/50">
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Heart className="h-8 w-8 text-rose-500 fill-rose-500" />
            <CardTitle className="text-3xl bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
              Your Beautiful Identity
            </CardTitle>
          </div>
          <Button onClick={onEdit} variant="outline" size="sm" className="gap-2">
            <Edit className="h-4 w-4" />
            Edit
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-100 to-rose-100 dark:from-amber-950/30 dark:to-rose-950/30 border-2 border-amber-300 dark:border-amber-800">
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Gender Identity</p>
                <Badge className="text-lg px-4 py-2 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600">
                  {genderInfo.genderLabel}
                </Badge>
              </div>
              <Separator className="bg-amber-300 dark:bg-amber-800" />
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Pronouns</p>
                <p className="text-xl font-semibold text-foreground">{genderInfo.pronouns}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 p-6 rounded-2xl bg-gradient-to-br from-rose-50 to-orange-50 dark:from-rose-950/20 dark:to-orange-950/20 border border-rose-200 dark:border-rose-900/50">
            <div className="flex items-start gap-3">
              <Sparkles className="h-6 w-6 text-rose-500 flex-shrink-0 mt-1" />
              <div className="space-y-2">
                <p className="text-base font-semibold text-foreground">
                  Congratulations on embracing your authentic self! 🎉
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Your identity is beautiful and valid. We celebrate you exactly as you are.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4 p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20 border border-amber-200 dark:border-amber-900/50">
            <div className="flex items-start gap-3">
              <Heart className="h-6 w-6 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-1" />
              <div className="space-y-2">
                <p className="text-base font-semibold text-foreground">
                  Your identity is fluid and ever-evolving
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Gender is a totally fluid concept, and you are free to change how you identify at any time. 
                  If your identity shifts or you want to update your information, simply click the Edit button above. 
                  We're here to support you on your journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
