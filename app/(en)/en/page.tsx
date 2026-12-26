import Landing from "@/components/Landing";
import { homeMetadata } from "@/lib/site-metadata";

export const metadata = homeMetadata("en");

export default function EnglishHomePage() {
  return <Landing locale="en" />;
}
