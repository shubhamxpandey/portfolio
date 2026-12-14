import { portfolioData } from "@/data/portfolio";

export function StructuredData() {
  const siteUrl = portfolioData.siteUrl;
  const imageUrl = `${siteUrl}${portfolioData.profileImage}`;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: portfolioData.name,
    alternateName: "shubhamxpandey",
    jobTitle: portfolioData.role,
    description: portfolioData.about,
    url: siteUrl,
    image: imageUrl,
    email: portfolioData.email,
    telephone: portfolioData.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    sameAs: portfolioData.social
      .filter((s) => s.platform !== "Email")
      .map((s) => s.url),
    worksFor: {
      "@type": "Organization",
      name:
        portfolioData.experience[0]?.company ||
        "ECHT TECH Consultancy Pvt. Ltd.",
    },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Indira Gandhi National Open University",
    },
    knowsAbout: [
      "Node.js",
      "Fastify",
      "Express.js",
      "Laravel",
      "React.js",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Kafka",
      "gRPC",
      "Microservices",
      "System Design",
      "RBAC",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: `${portfolioData.name} Portfolio`,
    description: portfolioData.about,
    url: siteUrl,
    author: {
      "@id": `${siteUrl}/#person`,
    },
    inLanguage: "en-US",
  };

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profilepage`,
    url: siteUrl,
    name: `${portfolioData.name} - ${portfolioData.role}`,
    dateCreated: "2026-12-14",
    dateModified: new Date().toISOString().split("T")[0],
    mainEntity: {
      "@id": `${siteUrl}/#person`,
    },
    hasPart: portfolioData.projects.map((project) => ({
      "@type": "SoftwareApplication",
      name: project.title,
      applicationCategory: "WebApplication",
      description: project.description,
      author: {
        "@id": `${siteUrl}/#person`,
      },
      keywords: project.techStack.join(", "),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profilePageSchema),
        }}
      />
    </>
  );
}
