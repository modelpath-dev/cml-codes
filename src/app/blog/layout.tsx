import Dock from "@/components/Dock";
import SiteFooter from "@/components/journal/SiteFooter";
import "./journal.css";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <div className="blog-shell"><Dock />{children}<SiteFooter /></div>;
}
