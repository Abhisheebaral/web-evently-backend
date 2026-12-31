import Image from "next/image";
import { Parisienne } from "next/font/google";

// Handwriting font for the small gold line on the photo.
const script = Parisienne({ subsets: ["latin"], weight: "400" });

type AuthFrameProps = {
  eyebrow: string;
  title: string;
  image?: string;
  children: React.ReactNode;
};

// Phone: photo banner on top, form below.
// Desktop (lg and up): full-height photo on the left, form on the right.
export function AuthFrame({ eyebrow, title, image, children }: AuthFrameProps) {
  return (
    <div className="lg:grid lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-2">
      <aside className="relative flex h-56 items-end overflow-hidden bg-forest p-6 text-white lg:sticky lg:top-0 lg:h-[calc(100dvh-4.5rem)] lg:self-start lg:p-14">
        {image && (
          <Image
            src={image}
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        )}
        {/* Dark fade so the text is easy to read on any photo. */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/30 to-transparent" />
        <div className="relative">
          <p className="font-serif text-3xl leading-tight lg:text-5xl">
            Every gathering,
            <br />
            beautifully held.
          </p>
          <p className={`${script.className} mt-3 text-xl text-[#e3c084] lg:text-2xl`}>
            with love, from our studio
          </p>
        </div>
      </aside>

      <section className="flex items-center justify-center px-6 py-10 lg:px-14">
        <div className="w-full max-w-md">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight lg:text-5xl">
            {title}
          </h1>
          {/* Thin gold divider that fades at both ends. */}
          <div className="my-7 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
          {children}
        </div>
      </section>
    </div>
  );
}