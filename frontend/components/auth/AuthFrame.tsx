import Image from "next/image";

type AuthFrameProps = {
  eyebrow: string;
  title: string;
  accent?: string; // second part of the title, in gold italic
  subtitle?: string;
  image?: string;
  children: React.ReactNode;
};

// Phone: photo banner on top, form below.
// Desktop (lg and up): photo stays on the left, form on the right.
export function AuthFrame({ eyebrow, title, accent, subtitle, image, children }: AuthFrameProps) {
  return (
    <div className="lg:grid lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-2">
      <aside className="relative flex h-64 flex-col justify-end overflow-hidden bg-forest p-6 text-white lg:sticky lg:top-18 lg:h-[calc(100dvh-4.5rem)] lg:justify-between lg:self-start lg:p-16">
        {image && (
          <Image src={image} alt="" fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        )}
        {/* Dark fade so the text is easy to read on any photo. */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/40 to-transparent" />

        <p className="relative hidden text-xs tracking-[0.2em] uppercase lg:block">
           &nbsp; Made for your moments
        </p>

        <div className="relative">
          <div className="mb-6 hidden h-px w-14 bg-gold lg:block" />
          <p className="font-serif text-3xl font-bold leading-tight lg:text-5xl">
            Every gathering,
            <br />
            beautifully held.
          </p>
          <div className="hidden lg:block">
            <p className="mt-6 leading-8 text-white/80">
              A little magic. A lot of love.
              <br />
              Memories that stay with you.
            </p>
            <p className="mt-8 font-serif text-2xl text-[#e5cfae] italic">
              with love, from our studio
            </p>
          </div>
        </div>
      </aside>

      <section className="flex items-center px-6 py-10 lg:px-14">
        <div className="mx-auto w-full max-w-md">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-4 font-serif text-5xl font-extrabold leading-tight text-forest">
            {title}
            {accent && <span className="block text-gold italic">{accent}</span>}
          </h1>
          {subtitle && <p className="mt-2 max-w-xs leading-7 text-muted">{subtitle}</p>}

          <div className="mt-6">{children}</div>

          <p className="mt-8 border-t border-line pt-7 text-center text-xs text-muted">
            A little space, just for your big moments.
          </p>
        </div>
      </section>
    </div>
  );
}