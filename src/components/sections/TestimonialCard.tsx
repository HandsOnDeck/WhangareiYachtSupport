import { ExternalLink, Star } from "lucide-react";
import type { Testimonial } from "@/lib/data";

type TestimonialCardProps = Testimonial;

export function TestimonialCard({
  name,
  yachtName,
  country,
  rating,
  content,
  reviewUrl,
}: TestimonialCardProps) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
      {rating > 0 && (
        <div className="mb-4 flex gap-1">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-sand text-sand" />
          ))}
        </div>
      )}
      <blockquote className="mb-6 text-gray-700 leading-relaxed">
        &ldquo;{content}&rdquo;
      </blockquote>
      <div>
        {(name || yachtName) && (
          <p className="font-semibold text-navy">{name || yachtName}</p>
        )}
        {country && <p className="text-sm text-gray-500">{country}</p>}
      </div>
      {reviewUrl && (
        <div className="pt-3">
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-navy underline underline-offset-4 hover:text-navy-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
          >
            Read on Google
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      )}
    </div>
  );
}
