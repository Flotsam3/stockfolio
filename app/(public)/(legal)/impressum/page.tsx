import { permanentRedirect } from "next/navigation";

export default function ImprintRedirectPage() {
  permanentRedirect("/legal-notice");
}
