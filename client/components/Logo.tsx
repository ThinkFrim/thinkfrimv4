import Image from 'next/image';
import Link from 'next/link';

export default function Logo({ size = 'md', className = '' }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const h = size === 'lg' ? 'h-10 sm:h-14' : size === 'sm' ? 'h-8' : 'h-9 sm:h-11';
  return (
    <Link href='/' aria-label='ThinkFrim home' className={`inline-flex shrink-0 items-center gap-2 ${className}`}>
      <Image src='/images/logo-mark.png' alt='' width={178} height={158} priority className={`${h} w-auto`} />
      <Image src='/images/wordmark.svg' alt='ThinkFrim' width={183} height={46} priority className={`${h} w-auto py-1.5`} />
    </Link>
  );
}
