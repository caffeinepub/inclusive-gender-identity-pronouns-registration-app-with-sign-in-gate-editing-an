import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerGenderInfo } from './hooks/useQueries';
import LoginButton from './components/LoginButton';
import GenderRegistrationForm from './components/GenderRegistrationForm';
import GenderStatusCard from './components/GenderStatusCard';
import GenderEditForm from './components/GenderEditForm';
import RegistrationStatsPanel from './components/RegistrationStatsPanel';
import HeroIllustration from './components/HeroIllustration';
import { useState } from 'react';
import { Heart } from 'lucide-react';

export default function App() {
  const { identity, isInitializing } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const [isEditing, setIsEditing] = useState(false);

  const {
    data: genderInfo,
    isLoading: profileLoading,
    isFetched,
  } = useGetCallerGenderInfo();

  const hasGenderInfo = genderInfo !== null && genderInfo !== undefined;

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-amber-500 border-r-transparent"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <header className="border-b border-amber-200/50 dark:border-amber-900/30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Heart className="h-8 w-8 text-rose-500 fill-rose-500" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
              Identity Celebration
            </h1>
          </div>
          <LoginButton />
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {!isAuthenticated ? (
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <HeroIllustration />
            <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-3xl shadow-xl p-12 border border-amber-200/50 dark:border-amber-900/30">
              <Heart className="h-16 w-16 text-rose-500 fill-rose-500 mx-auto mb-6" />
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
                Welcome to a Space That Celebrates You
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                This is a safe, inclusive space where your identity is valued and celebrated. 
                To begin your journey with us, please sign in to access the app.
              </p>
              <div className="inline-block">
                <LoginButton />
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto space-y-8">
            <HeroIllustration />
            
            {profileLoading ? (
              <div className="text-center py-12">
                <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-amber-500 border-r-transparent"></div>
                <p className="mt-4 text-muted-foreground">Loading your profile...</p>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  {!hasGenderInfo && !isEditing && (
                    <GenderRegistrationForm />
                  )}
                  
                  {hasGenderInfo && genderInfo && !isEditing && (
                    <GenderStatusCard
                      genderInfo={genderInfo}
                      onEdit={() => setIsEditing(true)}
                    />
                  )}
                  
                  {hasGenderInfo && genderInfo && isEditing && (
                    <GenderEditForm
                      currentGenderInfo={genderInfo}
                      onCancel={() => setIsEditing(false)}
                      onSuccess={() => setIsEditing(false)}
                    />
                  )}
                </div>
                
                <div className="lg:col-span-1">
                  <RegistrationStatsPanel />
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-amber-200/50 dark:border-amber-900/30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            © 2026. Built with <Heart className="h-4 w-4 text-rose-500 fill-rose-500" /> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300 font-medium transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
