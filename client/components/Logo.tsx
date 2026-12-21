import Image from 'next/image';
import Link from 'next/link';

export default function Logo() {
  return (
    <Link href="/" aria-label="ThinkFrim home" className="logo">
      <Image src="/brand/thinkfrim-on-dark.svg" width={201} height={36} alt="ThinkFrim" priority />
    </Link>
  );
}
