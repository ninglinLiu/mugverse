import seoData from "@/data/seo.json";

export function getSeo(route: string, extras?: Record<string, string>) {
  // Handle product pages
  if (route.startsWith("/product/")) {
    const template = (seoData as any).productTemplate;
    return {
      title: template.title.replace("{name}", extras?.name || "Product"),
      description: template.description.replace("{description}", extras?.description || ""),
      openGraph: {
        images: [template.ogImage.replace("{image}", extras?.image || "")],
      },
    };
  }

  // Handle static pages
  const seo = (seoData as any)[route] || (seoData as any)["/"];
  return {
    title: seo.title,
    description: seo.description,
    openGraph: {
      title: seo.title,
      description: seo.description,
      images: [seo.ogImage],
    },
  };
}



