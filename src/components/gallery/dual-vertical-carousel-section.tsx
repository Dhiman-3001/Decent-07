import { DualVerticalCarouselLoader } from "@/components/gallery/dual-vertical-carousel-loader"

export function DualVerticalCarouselSection() {
  return (
    <section className="py-20 bg-background cv-auto">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
            School Gallery
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Life at Decent Public School
          </h2>
          <p className="text-muted-foreground">
            Explore our vibrant campus life through recent photographs and event highlights.
          </p>
        </div>

        <DualVerticalCarouselLoader />
      </div>
    </section>
  )
}
