import Link from "next/link";
import { profile } from "@/lib/data";

export default function SiteFooter() {
  return (
    <footer className="site-width site-footer">
      <div>
        <Link href="/">Chandan Kumar</Link>
        <p>Voice AI, local models, and engineering notes.</p>
      </div>
      <div className="footer-links">
        <a href={profile.socials.email}>Email ↗</a>
        <a href={profile.socials.linkedin}>LinkedIn ↗</a>
        <a href={profile.socials.twitter}>X ↗</a>
      </div>
    </footer>
  );
}
