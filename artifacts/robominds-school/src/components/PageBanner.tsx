import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
  bgColor?: string;
}

export default function PageBanner({ title, subtitle, breadcrumb, bgColor }: PageBannerProps) {
  return (
    <div
      className="relative py-16 px-4 overflow-hidden"
      style={{
        background: bgColor || "linear-gradient(135deg, hsl(220,60%,20%) 0%, hsl(220,60%,30%) 60%, hsl(205,65%,40%) 100%)",
      }}
    >
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10"
        style={{ background: "hsl(24,90%,56%)", transform: "translate(30%, -30%)" }} />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10"
        style={{ background: "hsl(205,65%,55%)", transform: "translate(-30%, 30%)" }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1 text-sm text-blue-200 mb-4">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white font-medium">{breadcrumb || title}</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">{title}</h1>
        {subtitle && (
          <p className="text-base md:text-lg text-blue-200 max-w-2xl">{subtitle}</p>
        )}
        <div className="mt-4 w-16 h-1 rounded-full bg-amber-400" />
      </div>
    </div>
  );
}
