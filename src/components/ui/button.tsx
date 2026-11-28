import * as React from 'react';
import { cn } from '@/lib/utils';
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'default'|'secondary'|'ghost'; }
export const Button = React.forwardRef<HTMLButtonElement,ButtonProps>(({className,variant='default',...props},ref)=><button ref={ref} className={cn('inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50',variant==='default'?'bg-[#82e7b5] text-[#082016] hover:bg-[#a1f2c9]':variant==='secondary'?'border border-white/10 bg-white/5 text-slate-100 hover:bg-white/10':'text-slate-300 hover:bg-white/5',className)} {...props}/>);
Button.displayName='Button';
