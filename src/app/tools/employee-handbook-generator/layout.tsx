import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Employee Handbook Generator - Create Company Policies | SmallBiz Tools",
  description:
    "Generate a customized employee handbook for your small business. Select policies to include, add your company name, and get a ready-to-use handbook. Free online tool.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Employee Handbook Generator",
          "url": "https://smallbiz-tools.vercel.app/tools/employee-handbook-generator",
          "applicationCategory": "BusinessApplication",
          "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            { "@type": "Question", "name": "Does my small business really need an employee handbook?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, even businesses with just one or two employees benefit from having a written handbook. An employee handbook sets clear expectations, communicates company policies consistently, and provides legal protection in case of disputes. It demonstrates that employees were informed about workplace rules, anti-harassment policies, and at-will employment status, which can be critical if a situation ever escalates to a legal claim." } },
            { "@type": "Question", "name": "What policies are legally required in an employee handbook?", "acceptedAnswer": { "@type": "Answer", "text": "Requirements vary by state and company size, but most businesses should include at-will employment disclosures, equal employment opportunity statements, anti-harassment policies, FMLA leave information (for 50+ employees), and workers compensation details. Some states require specific policies such as paid sick leave, domestic violence leave, or pregnancy accommodation. Consult an employment attorney familiar with your state to ensure compliance." } },
            { "@type": "Question", "name": "How often should I update my employee handbook?", "acceptedAnswer": { "@type": "Answer", "text": "Review and update your employee handbook at least once per year. Employment laws change frequently at the federal, state, and local levels, and your handbook must reflect current regulations. Additionally, update the handbook whenever you change company policies, add new benefits, or modify work arrangements. Always have employees acknowledge receipt of the updated version in writing." } },
            { "@type": "Question", "name": "Can I use this generated handbook as-is for my business?", "acceptedAnswer": { "@type": "Answer", "text": "This tool generates a solid starting template that covers the most common policy areas. However, you should customize the content to match your specific business practices and have an employment attorney review the final document before distributing it. Employment laws vary significantly by state and locality, and a legal review ensures your handbook complies with all applicable regulations." } },
            { "@type": "Question", "name": "Should my handbook include a remote work policy?", "acceptedAnswer": { "@type": "Answer", "text": "If any of your employees work remotely, even occasionally, including a remote work policy is strongly recommended. A good remote work policy covers eligibility requirements, core working hours expectations, communication standards, equipment and internet responsibilities, data security requirements, and performance expectations. Clear remote work guidelines prevent misunderstandings and ensure consistent treatment of all employees." } },
            { "@type": "Question", "name": "How do I distribute the handbook to employees?", "acceptedAnswer": { "@type": "Answer", "text": "The most common approach is to provide the handbook during onboarding and have new employees sign an acknowledgment form confirming they received and read it. For existing employees, distribute updated versions via email or your HR platform and collect signed acknowledgments. Store these acknowledgments in personnel files. Many businesses now use digital handbooks that employees can access anytime through a company portal." } },
          ],
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="employee-handbook-generator" />
      </div>
    </>
  );
}
