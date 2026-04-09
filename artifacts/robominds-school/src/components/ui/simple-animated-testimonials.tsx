import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company?: string;
  content: string;
  rating: number;
  avatar: string;
  /** Shown when `avatar` is empty */
  initials?: string;
  /** Tailwind classes for initials circle, e.g. bg-blue-600 */
  fallbackClassName?: string;
}

export interface TestimonialsSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  testimonials?: Testimonial[];
  autoRotateInterval?: number;
  showVerifiedBadge?: boolean;
  verifiedBadgeText?: string;
  trustedCompanies?: string[];
  trustedCompaniesTitle?: string;
  className?: string;
}

function roleLine(role: string, company?: string) {
  if (company && company.trim()) return `${role}, ${company}`;
  return role;
}

export function TestimonialsSection({
  eyebrow,
  title = "Loved by Developers",
  subtitle = "See what others are saying about our premium starter template",
  testimonials = [],
  autoRotateInterval = 6000,
  showVerifiedBadge = false,
  verifiedBadgeText = "Verified Customer",
  trustedCompanies = [],
  trustedCompaniesTitle = "Trusted by teams at these companies and more",
  className,
}: TestimonialsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const controls = useAnimation();

  useEffect(() => {
    if (autoRotateInterval <= 0 || testimonials.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, autoRotateInterval);

    return () => clearInterval(interval);
  }, [testimonials.length, autoRotateInterval]);

  useEffect(() => {
    if (isInView) {
      void controls.start("visible");
    }
  }, [isInView, controls]);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
  };

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="testimonials-alt"
      className={cn(
        "relative flex justify-center overflow-hidden py-16 md:py-24",
        className,
      )}
    >
      <div className="container items-center px-4 md:px-6">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="mb-12 space-y-4 text-center"
        >
          {eyebrow && (
            <motion.p
              variants={itemVariants}
              className="text-sm font-semibold uppercase tracking-wider text-amber-500"
            >
              {eyebrow}
            </motion.p>
          )}
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
            style={{ color: "hsl(220,60%,25%)" }}
          >
            {title}
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed"
          >
            {subtitle}
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="mx-auto h-1 w-12 rounded-full bg-amber-400"
          />
        </motion.div>

        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="max-w-[1200px] items-center gap-8 md:grid md:grid-cols-[1fr_auto]"
        >
          <motion.div variants={itemVariants} className="relative">
            <div className="absolute -left-6 -top-6 z-10">
              <Quote className="h-12 w-12 text-primary/20" strokeWidth={1} />
            </div>

            <div className="relative h-[320px] md:h-[280px]">
              {testimonials.map((testimonial, index) => (
                <Card
                  key={testimonial.id}
                  className={cn(
                    "absolute inset-0 border transition-all duration-500",
                    index === activeIndex
                      ? "translate-x-0 opacity-100 shadow-lg"
                      : "pointer-events-none translate-x-[100px] opacity-0",
                  )}
                >
                  <CardContent className="flex h-full flex-col p-6 md:p-8">
                    <div className="mb-4 flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12 border-2 border-primary/10">
                          {testimonial.avatar ? (
                            <AvatarImage
                              src={testimonial.avatar}
                              alt=""
                            />
                          ) : null}
                          <AvatarFallback
                            className={cn(
                              "font-semibold text-xs",
                              testimonial.fallbackClassName
                                ? cn("text-white", testimonial.fallbackClassName)
                                : "bg-muted text-foreground",
                            )}
                          >
                            {testimonial.initials ??
                              testimonial.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="text-left">
                          <h4 className="font-semibold">{testimonial.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {roleLine(
                              testimonial.role,
                              testimonial.company,
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-yellow-500 text-yellow-500"
                          />
                        ))}
                      </div>
                    </div>

                    <Separator className="my-4" />

                    <p className="flex-1 text-base/relaxed italic">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>

                    {showVerifiedBadge && (
                      <div className="mt-4 text-right text-xs text-muted-foreground">
                        {verifiedBadgeText}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex justify-center gap-4 md:mt-0 md:flex-col"
          >
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={handlePrev}
              className="h-10 w-10 rounded-full"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex items-center justify-center gap-2 md:flex-col">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={cn(
                    "h-2 w-2 rounded-full transition-colors",
                    index === activeIndex
                      ? "bg-primary"
                      : "bg-muted-foreground/20",
                  )}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={handleNext}
              className="h-10 w-10 rounded-full"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </motion.div>
        </motion.div>

        {trustedCompanies.length > 0 && (
          <motion.div
            initial="hidden"
            animate={controls}
            variants={itemVariants}
            className="mt-20 border-t pt-10"
          >
            <h3 className="mb-8 text-center text-sm font-medium text-muted-foreground">
              {trustedCompaniesTitle}
            </h3>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-8">
              {trustedCompanies.map((company) => (
                <div
                  key={company}
                  className="text-2xl font-semibold text-muted-foreground/50"
                >
                  {company}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
