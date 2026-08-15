import Image from 'next/image';
import Link from 'next/link';
import localFont from 'next/font/local';

const coralPixels = localFont({
  src: '../../main/fonts/CoralPixels-Regular.ttf',
  variable: '--font-hover',
  display: 'swap',
});

export function Header({ title }) {
  return (
    <>
      {title !== 'My Blog' ? (
        <div className={`header-links ${coralPixels.variable}`}>
          <Link className="link" href="/">
            <Image
              aria-hidden
              src="/house.svg"
              alt="house icon"
              width={16}
              height={16}
              className="filter-color"
            />
          </Link>
          <Link className="link" href="/about">
            A B O U T
          </Link>
          <Link className="link" href="/resume">
            R E S U M E
          </Link>
          <Link
            className="link"
            href={process.env.NEXT_PUBLIC_BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            B L O G →
          </Link>
        </div>
      ) : (
        <>
          <Link className="link" href="/">
            <Image
              aria-hidden
              src="/house.svg"
              alt="house icon"
              width={16}
              height={16}
            />
          </Link>
          <Link
            className="link"
            href={process.env.NEXT_PUBLIC_MAIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              src="/globe.svg"
              alt="Globe icon"
              width={16}
              height={16}
            />
            Sora →
          </Link>
        </>
      )}
    </>
  );
}
