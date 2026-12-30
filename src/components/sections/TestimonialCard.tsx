import { Star } from "lucide-react";

interface TestimonialCardProps {
  name?: string;
  yachtName: string;
  country: string;
  rating: number;
  content: string;
}

export function TestimonialCard({
  name,
  yachtName,
  country,
  rating,
  content,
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
    </div>
  );
}
