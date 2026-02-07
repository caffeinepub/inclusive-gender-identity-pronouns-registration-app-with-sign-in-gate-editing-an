import { useState } from 'react';
import { useRegisterGenderInfo, useGetAllGenderLabels } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Sparkles, Heart } from 'lucide-react';
import { toast } from 'sonner';

export default function GenderRegistrationForm() {
  const [selectionMode, setSelectionMode] = useState<'existing' | 'custom'>('existing');
  const [selectedGender, setSelectedGender] = useState('');
  const [customGender, setCustomGender] = useState('');
  const [pronouns, setPronouns] = useState('');

  const { data: existingLabels = [], isLoading: labelsLoading } = useGetAllGenderLabels();
  const registerMutation = useRegisterGenderInfo();

  const uniqueLabels = Array.from(new Set(existingLabels));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const genderLabel = selectionMode === 'custom' ? customGender.trim() : selectedGender;

    if (!genderLabel) {
      toast.error('Please select or enter your gender identity');
      return;
    }

    if (!pronouns.trim()) {
      toast.error('Please enter your pronouns');
      return;
    }

    try {
      await registerMutation.mutateAsync({
        genderLabel,
        pronouns: pronouns.trim(),
      });
      toast.success('Your identity has been registered! Welcome! 🎉');
    } catch (error: any) {
      toast.error(error.message || 'Failed to register. Please try again.');
    }
  };

  return (
    <Card className="border-2 border-amber-200 dark:border-amber-900/50 shadow-xl bg-gradient-to-br from-white to-amber-50/30 dark:from-gray-800 dark:to-gray-800/50">
      <CardHeader className="space-y-4">
        <div className="flex items-center gap-3">
          <Heart className="h-8 w-8 text-rose-500 fill-rose-500" />
          <CardTitle className="text-3xl bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
            Tell Us About You
          </CardTitle>
        </div>
        <CardDescription className="text-base leading-relaxed">
          We value and care about getting your gender correct. Please let us know how you identify 
          and what pronouns you prefer to be used. Your identity is important to us, and we're here 
          to celebrate who you are.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <Label className="text-base font-semibold">How would you like to identify?</Label>
            <RadioGroup
              value={selectionMode}
              onValueChange={(value) => setSelectionMode(value as 'existing' | 'custom')}
              className="space-y-3"
            >
              <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-amber-200 dark:border-amber-900/50 bg-white dark:bg-gray-900 hover:border-amber-400 dark:hover:border-amber-700 transition-colors">
                <RadioGroupItem value="existing" id="existing" />
                <Label htmlFor="existing" className="flex-1 cursor-pointer font-medium">
                  Select from existing gender identities
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-4 rounded-xl border-2 border-amber-200 dark:border-amber-900/50 bg-white dark:bg-gray-900 hover:border-amber-400 dark:hover:border-amber-700 transition-colors">
                <RadioGroupItem value="custom" id="custom" />
                <Label htmlFor="custom" className="flex-1 cursor-pointer font-medium">
                  Define my own gender identity
                </Label>
              </div>
            </RadioGroup>
          </div>

          {selectionMode === 'existing' && (
            <div className="space-y-2">
              <Label htmlFor="gender-select" className="text-base font-semibold">
                Select Your Gender Identity
              </Label>
              {uniqueLabels.length > 0 ? (
                <Select value={selectedGender} onValueChange={setSelectedGender}>
                  <SelectTrigger id="gender-select" className="h-12 text-base">
                    <SelectValue placeholder="Choose your gender identity..." />
                  </SelectTrigger>
                  <SelectContent>
                    {uniqueLabels.map((label) => (
                      <SelectItem key={label} value={label} className="text-base">
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <div className="p-4 rounded-xl border-2 border-dashed border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20">
                  <p className="text-sm text-muted-foreground text-center">
                    {labelsLoading ? 'Loading options...' : 'No existing identities yet. Be the first to define yours!'}
                  </p>
                </div>
              )}
            </div>
          )}

          {selectionMode === 'custom' && (
            <div className="space-y-2">
              <Label htmlFor="custom-gender" className="text-base font-semibold">
                Your Gender Identity
              </Label>
              <Input
                id="custom-gender"
                value={customGender}
                onChange={(e) => setCustomGender(e.target.value)}
                placeholder="Enter how you identify..."
                className="h-12 text-base"
              />
              <p className="text-sm text-muted-foreground flex items-start gap-2 mt-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50">
                <Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                <span>
                  If none of the existing options feel right, or if you don't feel like a gender at all, 
                  please define your own identity. Your experience is valid and we honor it.
                </span>
              </p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="pronouns" className="text-base font-semibold">
              Your Pronouns
            </Label>
            <Input
              id="pronouns"
              value={pronouns}
              onChange={(e) => setPronouns(e.target.value)}
              placeholder="e.g., she/her, he/him, they/them, ze/zir..."
              className="h-12 text-base"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full h-12 text-base font-semibold"
            disabled={registerMutation.isPending}
          >
            {registerMutation.isPending ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-solid border-current border-r-transparent mr-2" />
                Registering...
              </>
            ) : (
              <>
                <Heart className="h-4 w-4 mr-2" />
                Celebrate My Identity
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
