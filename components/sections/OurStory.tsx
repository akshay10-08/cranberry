"use client";

import Placeholder from "@/components/shared/Placeholder";
import SectionHeading from "@/components/shared/SectionHeading";
import OrnamentDivider from "@/components/shared/OrnamentDivider";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

export default function OurStory() {
  return (
    <section id="story" className="scroll-mt-24 bg-ivory py-28 md:py-32 px-6">
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Right side — Image */}
        <RevealOnScroll className="lg:col-span-5">
          <div className="relative w-full aspect-[4/5] md:aspect-auto md:h-[600px] rounded-xl overflow-hidden shadow-2xl">
            <Placeholder
              label="Exterior Shot"
              ratio="auto"
              src="/images/12.png"
              className="!absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </RevealOnScroll>

        {/* Copy */}
        <RevealOnScroll className="lg:col-span-7" delay={0.2}>
          <SectionHeading eyebrow="OUR STORY" accentWord="Green">
            A Cheery Green Backdrop
          </SectionHeading>

          <p className="text-muted font-sans leading-relaxed text-base md:text-lg mt-6">
            In the heart of Kalyanpur, Cranberry Lawns has long been Kanpur&apos;s
            go-to for celebrations — two open green lawns, a grand hall, and the
            kind of warm, well-kept hospitality families come back to.
          </p>
          <p className="text-muted font-sans leading-relaxed text-base md:text-lg mt-4">
            Whether it&apos;s an intimate gathering under the open sky or a grand
            reception in our hall, every event here is backed by in-house
            catering, a dedicated décor team, and the kind of attention to
            detail that turns a booking into a memory.
          </p>
          <p className="text-sm text-gold font-medium mt-6 font-sans">
            4.5★ on Google · 160+ Reviews · Trusted by families across Kanpur
          </p>
        </RevealOnScroll>
      </div>

      <OrnamentDivider className="mt-16" />
    </section>
  );
}
