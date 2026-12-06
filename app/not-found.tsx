import { ButtonLink } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col justify-center pb-20 pt-32">
      <LogoMark className="w-20 text-white/20" />
      <p className="eyebrow mt-10 text-muted">Error 404</p>
      <h1 className="display mt-6 text-[clamp(2.55rem,6.66vw,5.76rem)]">
        This page <em className="serif text-muted">doesn&rsquo;t exist.</em>
      </h1>
      <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">
        The link may be broken, or the page may have moved.
      </p>
      <div className="mt-10">
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </section>
  );
}
