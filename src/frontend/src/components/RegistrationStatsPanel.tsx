import { useGetRegistrationStats } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Users, TrendingUp } from 'lucide-react';

export default function RegistrationStatsPanel() {
  const { data: stats, isLoading } = useGetRegistrationStats();

  if (isLoading) {
    return (
      <Card className="border border-amber-200 dark:border-amber-900/50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Users className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            Community Stats
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-2 border-solid border-amber-500 border-r-transparent"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const total = Number(stats?.total || 0);
  const breakdown = stats?.breakdown || [];

  return (
    <Card className="border border-amber-200 dark:border-amber-900/50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm sticky top-24">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Users className="h-5 w-5 text-amber-600 dark:text-amber-400" />
          Community Stats
        </CardTitle>
        <CardDescription>
          Celebrating our diverse community
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="p-4 rounded-xl bg-gradient-to-br from-amber-100 to-rose-100 dark:from-amber-950/30 dark:to-rose-950/30 border border-amber-300 dark:border-amber-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Registered</p>
              <p className="text-3xl font-bold text-foreground mt-1">{total}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-amber-600 dark:text-amber-400" />
          </div>
        </div>

        {breakdown.length > 0 && (
          <>
            <Separator className="bg-amber-200 dark:bg-amber-900/50" />
            <div className="space-y-3">
              <p className="text-sm font-semibold text-muted-foreground">Identity Breakdown</p>
              <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                {breakdown
                  .sort((a, b) => Number(b[1]) - Number(a[1]))
                  .map(([label, count]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 hover:bg-amber-100 dark:hover:bg-amber-950/30 transition-colors"
                    >
                      <span className="text-sm font-medium text-foreground truncate flex-1 mr-2">
                        {label}
                      </span>
                      <Badge variant="secondary" className="font-semibold">
                        {Number(count)}
                      </Badge>
                    </div>
                  ))}
              </div>
            </div>
          </>
        )}

        {breakdown.length === 0 && total === 0 && (
          <div className="text-center py-6">
            <p className="text-sm text-muted-foreground">
              No registrations yet. Be the first to celebrate your identity!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
