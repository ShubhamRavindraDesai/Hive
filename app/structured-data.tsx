export function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Shubham Desai",
    jobTitle: "FrontEnd Developer",
    email: "techgeekshubham@gmail.com",
    telephone: "+918830926628",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    url: "https://shubhamdesai.dev",
    sameAs: [
      "https://github.com/ShubhamRavindraDesai",
      "https://www.linkedin.com/in/shubham-ravindra-desai",
    ],
    knowsAbout: [
      "React.js",
      "Next.js",
      "Node.js",
      "TypeScript",
      "JavaScript",
      "Web Development",
      "Frontend Development",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Shivaji University",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kolhapur",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

