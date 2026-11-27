import { site } from "@/content/site";

export default function sitemap() {
  return ["", "/AboutUs", "/Programmes", "/Services", "/Entreprises", "/Contact"].map((path) => ({ url: `${site.url}${path}`, changeFrequency: "monthly" }));
}
