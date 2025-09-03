import Link from 'next/link';
import { Layers3 } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-card shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity">
          <Layers3 className="h-7 w-7" />
          <span className="font-headline text-2xl font-bold">
            Capstone Connect
          </span>
        </Link>
      </div>
    </header>
  );
}
