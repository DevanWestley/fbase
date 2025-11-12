'use client';

import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/firebase';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Leaf, GraduationCap } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      const email = values.email.includes('@') ? values.email : `${values.email}@ugm.ac.id`;
      await signInWithEmailAndPassword(auth, email, values.password);
      toast({
        title: 'Login Successful',
        description: 'Welcome back!',
      });
      router.push('/');
    } catch (error: any) {
      console.error('Login error:', error);
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: error.message || 'An unexpected error occurred.',
      });
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <div className="relative hidden lg:flex flex-1 flex-col justify-between p-12 text-white">
        <Image
          src="https://picsum.photos/seed/login-bg/1200/1800"
          alt="Background"
          fill
          className="object-cover"
          data-ai-hint="modern architecture"
        />
        <div className="absolute inset-0 bg-black/60" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-4">
            <Leaf className="h-10 w-10 text-accent" />
            <Image src="https://picsum.photos/seed/ugm-logo/50/50" alt="UGM Logo" width={50} height={50} className="rounded-full" data-ai-hint="university logo" />
          </div>
          <h1 className="font-headline mt-6 text-4xl font-bold">
            CAPSTONE <span className="text-accent">CONNECTOR</span>
          </h1>
          <p className="mt-4 max-w-md text-lg">
            Portal Informasi Capstone Berkelanjutan adalah platform untuk mendukung kesinambungan proyek capstone di lingkungan perguruan tinggi DTETI UGM.
          </p>
          <p className="mt-8 text-sm text-gray-300">Made by Kelompok 1 PAW</p>
        </div>

        <div className="relative z-10 flex gap-6 text-sm">
          <Link href="#" className="hover:underline">Terms & Conditions</Link>
          <Link href="#" className="hover:underline">Privacy Policy</Link>
        </div>
      </div>
      
      <div className="relative flex flex-1 items-center justify-center p-4 sm:p-6 lg:p-8">
        <Image
          src="https://picsum.photos/seed/login-form-bg/1200/1800"
          alt="Form background"
          fill
          className="object-cover"
          data-ai-hint="abstract geometric pattern"
        />
         <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" />
        <Card className="w-full max-w-md space-y-8 z-10 shadow-2xl">
          <CardHeader>
            <CardTitle className="font-headline text-2xl font-bold text-center">SIGN IN</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>UGM ID (without @"ugm.ac.id" or full email)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="john.doe"
                          {...field}
                          className="bg-muted/50"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" {...field} className="bg-muted/50" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? 'Logging in...' : 'LOGIN'}
                </Button>
              </form>
            </Form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or</span>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">
                Belum punya akun?
              </p>
               <Button asChild variant="outline" className="w-full">
                <Link href="/register">Registrasi Akun Baru</Link>
              </Button>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
