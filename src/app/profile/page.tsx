'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { doc } from 'firebase/firestore';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Mail, User as UserIcon, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const userDocRef = useMemoFirebase(() => 
    user ? doc(firestore, 'users', user.uid) : null
  , [user, firestore]);
  
  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  const isLoading = isUserLoading || isProfileLoading;

  if (isLoading) {
    return (
      <div className="container flex items-center justify-center py-12">
        <Card className="w-full max-w-2xl">
          <CardHeader className="items-center text-center">
            <Skeleton className="h-24 w-24 rounded-full" />
            <div className="space-y-2 pt-4">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-5 w-64" />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
               <Skeleton className="h-6 w-full" />
               <Skeleton className="h-6 w-full" />
               <Skeleton className="h-6 w-full" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="container flex items-center justify-center py-12">
        <p>Could not load user profile.</p>
      </div>
    );
  }

  const registrationDate = userProfile.registrationDate 
    ? format(new Date(userProfile.registrationDate), 'MMMM d, yyyy')
    : 'N/A';
    
  const userInitial = userProfile.firstName?.charAt(0) || userProfile.username?.charAt(0) || '?';

  return (
    <div className="container py-12">
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="items-center text-center">
          <Avatar className="h-24 w-24 text-3xl">
            <AvatarFallback>{userInitial.toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className='pt-4'>
            <CardTitle className="font-headline text-3xl">{userProfile.firstName} {userProfile.lastName}</CardTitle>
            <CardDescription className="text-lg">@{userProfile.username}</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-4 p-3 rounded-md bg-muted/50">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <span className="text-foreground">{userProfile.email}</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-4 p-3 rounded-md bg-muted/50">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <span className="text-foreground">Joined on {registrationDate}</span>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
