
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrainCircuit, BookOpen, LayoutDashboard, MessageSquare } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/chat', label: 'Chat', icon: MessageSquare },
  { href: '/reflection', label: 'Reflection', icon: BrainCircuit },
  { href: '/resources', label: 'Resources', icon: BookOpen },
];

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <TooltipProvider>
      <aside className="sticky top-0 z-10 h-screen w-16 flex flex-col items-center border-r bg-card py-4">
        <Link href="/" className="mb-8 flex h-8 w-8 items-center justify-center">
          <svg viewBox="0 0 100 100" className="h-8 w-8 text-primary">
            <path d="M50,10 C70,10 90,30 90,50 C90,70 70,90 50,90 C30,90 10,70 10,50 C10,30 30,10 50,10 Z" fill="none" stroke="currentColor" strokeWidth="8"/>
            <path d="M50,20 C60,20 75,35 75,50 C75,65 60,80 50,80 C40,80 25,65 25,50 C25,35 40,20 50,20 Z" fill="hsl(var(--accent))"/>
            <path d="M50,30 C55,30 65,40 65,50 C65,60 55,70 50,70 C45,70 35,60 35,50 C35,40 45,30 50,30 Z" fill="currentColor"/>
          </svg>
           <span className="sr-only">MindBloom Chat</span>
        </Link>
        <nav className="flex flex-col items-center gap-4">
          {navItems.map((item) => (
            <Tooltip key={item.href} delayDuration={0}>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg transition-colors",
                    pathname === item.href
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="sr-only">{item.label}</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          ))}
        </nav>
      </aside>
    </TooltipProvider>
  );
}
