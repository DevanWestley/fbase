'use client';

import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/data';
import ProjectList from '@/components/projects/project-list';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FileSearch, Pencil, Recycle, Eye } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

const features = [
  {
    icon: <FileSearch className="w-10 h-10 text-primary" />,
    title: 'Jelajahi Showcase Capstone',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris fermentum elit est, posuere tellus ornare in. Fusce feugiat ligula eu orci fringilla imperdiet.',
  },
  {
    icon: <Recycle className="w-10 h-10 text-primary" />,
    title: 'Lanjutkan Capstone Sebelumnya',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris fermentum elit est, posuere tellus ornare in. Fusce feugiat ligula eu orci fringilla imperdiet.',
  },
  {
    icon: <Eye className="w-10 h-10 text-primary" />,
    title: 'Review Penerus Capstone',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris fermentum elit est, eu posuere tellus ornare in. Fusce feugiat ligula eu orci fringilla imperdiet.',
  },
  {
    icon: <Pencil className="w-10 h-10 text-primary" />,
    title: 'Beri Rating & Komentar',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris fermentum elit est, eu posuere tellus ornare in. Fusce feugiat ligula eu orci fringilla imperdiet.',
  },
];

export default function Home() {
  return (
    <>
      <section className="relative h-[60vh] w-full">
        <Image
          src="https://picsum.photos/seed/hero/1200/800"
          alt="Hero background"
          fill
          className="object-cover"
          data-ai-hint="university building"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
           <div className="bg-primary rounded-full w-20 h-20 flex items-center justify-center mb-4">
            <span className="text-4xl font-bold text-primary-foreground">C</span>
          </div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
            Selamat Datang di Capstone Connector DTETI FT UGM
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto">
            Capstone Connector merupakan sebuah platform yang dirancang untuk
            mendukung kesinambungan proyek capstone di lingkungan DTETI FT UGM.
          </p>
          <Button asChild className="mt-8 bg-white text-primary hover:bg-white/90">
            <Link href="/register">Gabung Sekarang</Link>
          </Button>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <section className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">
            Daftar Capstone
          </h2>
        </section>

        <ProjectList projects={projects.slice(0, 6)} />
        
        <div className="text-center mt-12">
            <Button asChild size="lg">
                <Link href="/projects">Lihat Semua Capstone <ArrowRight className="ml-2" /></Link>
            </Button>
        </div>
      </div>
      
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                 <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">
                    Fitur Capstone Connector
                </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => (
                    <Card key={index} className="text-center bg-card">
                        <CardHeader>
                            <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                                {feature.icon}
                            </div>
                        </CardHeader>
                        <CardContent>
                            <h3 className="font-headline text-xl font-semibold mb-2 relative pb-2">
                                {feature.title}
                                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-accent"></span>
                            </h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </section>
    </>
  );
}