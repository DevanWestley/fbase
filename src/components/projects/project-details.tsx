
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import ThemeIcon from '@/components/theme-icon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Mail, Star, CheckCircle2, MessageCircle, Users, Plus, Book, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import type { Project } from '@/lib/types';
import SuccessionTool from './succession-tool';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ProjectDetailsProps {
  project: Project;
}

const comments = [
    {
        name: "Nama Kelompok Gacor Kece Anjay",
        comment: "Lorem ipsum",
        date: "20 November 2025",
        avatarFallback: "N"
    },
    {
        name: "Budi Budiman",
        comment: "This is a great project! I'm interested in continuing it.",
        date: "22 November 2025",
        avatarFallback: "B"
    }
];

export default function ProjectDetails({ project }: ProjectDetailsProps) {
  const [mainImage, setMainImage] = useState(project.image);

  const projectImages = [
    project.image,
    'https://picsum.photos/seed/gallery1/600/400',
    'https://picsum.photos/seed/gallery2/600/400',
    'https://picsum.photos/seed/gallery3/600/400',
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-4 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">Homepage</Link>
        <span className="mx-2">/</span>
        <Link href="/projects" className="hover:text-primary">Katalog</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{project.title}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
        <div className="lg:col-span-3">
          <div className="relative h-96 w-full rounded-lg overflow-hidden mb-4 shadow-md">
            <Image
              src={mainImage}
              alt={project.title}
              fill
              className="object-cover transition-all duration-300"
              data-ai-hint={project.dataAiHint}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 60vw, 50vw"
            />
          </div>
          <div className="flex gap-2">
            {projectImages.map((img, idx) => (
              <div
                key={idx}
                className={`relative h-20 w-20 rounded-md overflow-hidden cursor-pointer border-2 ${mainImage === img ? 'border-primary' : 'border-transparent'}`}
                onClick={() => setMainImage(img)}
              >
                <Image src={img} alt={`Thumbnail ${idx + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2">
          <Badge variant="secondary" className="flex items-center gap-2 w-fit mb-2">
            <ThemeIcon theme={project.theme} />
            {project.theme}
          </Badge>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-2">
            {project.title}
          </h1>
          <p className="text-muted-foreground mb-4">{project.team[0].name}'s Team</p>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                ))}
            </div>
            <span className="text-sm text-muted-foreground">(17)</span>
             <Link href="#rating" className="text-sm text-primary hover:underline">kirim rating</Link>
          </div>
          <div className="flex items-center gap-2 text-green-600 mb-6">
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-semibold">Terbuka untuk dilanjutkan</span>
          </div>

          <Button size="lg" className="w-full">Kirim Request</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        <div className="lg:col-span-3">
          <section id="description" className="mb-12">
            <h2 className="font-headline text-2xl font-semibold mb-4 border-b pb-2">Deskripsi Capstone</h2>
            <div className="prose prose-lg max-w-none text-foreground">
              <p>{project.details}</p>
            </div>
          </section>
          
          <div className="mb-12">
             <SuccessionTool projectDetails={project.details} />
          </div>


           <section id="comments" className="mb-12">
             <div className="flex justify-between items-center mb-4 border-b pb-2">
                <h2 className="font-headline text-2xl font-semibold">Komentar ({comments.length})</h2>
                 <Button variant="outline">
                    <Plus className="mr-2 h-4 w-4" />
                    Tulis Komentar
                </Button>
             </div>
             <div className="space-y-6">
                <div className="flex gap-4">
                    <Avatar>
                        <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <Textarea placeholder="Tulis komentar Anda..." />
                        <Button className="mt-2">Kirim</Button>
                    </div>
                </div>
                <Separator />
                {comments.map((comment, index) => (
                    <div key={index} className="flex items-start gap-4">
                        <Avatar>
                            <AvatarFallback>{comment.avatarFallback}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <div className="flex justify-between items-center">
                                <p className="font-semibold">{comment.name}</p>
                                <p className="text-xs text-muted-foreground">{comment.date}</p>
                            </div>
                            <p className="text-muted-foreground mt-1">{comment.comment}</p>
                            <Button variant="link" className="p-0 h-auto text-primary">Reply</Button>
                        </div>
                    </div>
                ))}
             </div>
           </section>
        </div>
        <aside className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="font-headline text-xl">Anggota Kelompok</CardTitle>
                 <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm"><Users className="mr-2 h-4 w-4" />Detail Kelompok</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[625px]">
                    <DialogHeader>
                      <DialogTitle className="font-headline text-2xl">Detail Anggota Kelompok</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      {project.team.map((member, index) => (
                        <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                          <Avatar className="h-16 w-16">
                            <AvatarFallback className="text-xl">{member.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="font-bold text-lg">{member.name}</p>
                            <p className="text-sm text-muted-foreground">{member.role}</p>
                            <p className="text-sm text-muted-foreground">NIM: {member.nim}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button asChild variant="outline" size="icon">
                              <a href={member.portfolio} target="_blank" rel="noopener noreferrer">
                                <Book className="h-4 w-4" />
                                <span className="sr-only">Portfolio</span>
                              </a>
                            </Button>
                             <Button asChild variant="outline" size="icon">
                              <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                                <Linkedin className="h-4 w-4" />
                                <span className="sr-only">LinkedIn</span>
                              </a>
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-4">
                  {project.team.map((member) => (
                    <li key={member.name} className="flex flex-col items-center text-center gap-2">
                      <Avatar className="h-16 w-16 text-xl">
                         <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-sm">{member.name.split(' ')[0]}</p>
                        <p className="text-xs text-muted-foreground">{member.role.split(' ')[0]}</p>
                      </div>
                    </li>
                  ))}
                   <li className="flex flex-col items-center text-center gap-2">
                      <Avatar className="h-16 w-16 bg-primary/10 text-primary flex items-center justify-center">
                         <Plus/>
                      </Avatar>
                    </li>
                </ul>
              </CardContent>
            </Card>
        </aside>
      </div>
    </div>
  );
}
