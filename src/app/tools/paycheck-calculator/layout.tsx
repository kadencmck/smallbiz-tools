import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import RelatedTools from "@/components/RelatedTools";

export const metadata: Metadata = {
  title: "Free Paycheck Calculator - Estimate Take-Home Pay After Taxes",
  description:
    "Estimate your take-home pay after federal and state taxes, deductions, and withholdings. Free paycheck calculator for employees and employers. No signup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "Paycheck Calculator",
          "url": "https://smallbiz-tools.vercel.app/tools/paycheck-calculator",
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
            { "@type": "Question", "name": "What is the difference between gross pay and net pay?", "acceptedAnswer": { "@type": "Answer", "text": "Gross pay is your total earnings before any deductions, while net pay (also called take-home pay) is what you actually receive after federal taxes, state taxes, Social Security, Medicare, and any other withholdings are subtracted. Your net pay is typically 25-35% less than your gross pay, depending on your tax bracket, filing status, and state of residence." } },
            { "@type": "Question", "name": "How much of my paycheck goes to taxes?", "acceptedAnswer": { "@type": "Answer", "text": "The total tax burden on your paycheck typically ranges from 20% to 40% of gross pay, depending on your income level and state. Federal income tax uses progressive brackets (10-37%), Social Security takes 6.2% up to the wage base limit, Medicare takes 1.45%, and state income tax varies from 0% in states like Texas and Florida up to over 13% in California. This calculator breaks down each deduction so you can see exactly where your money goes." } },
            { "@type": "Question", "name": "Which states have no income tax?", "acceptedAnswer": { "@type": "Answer", "text": "Nine states have no state income tax: Alaska, Florida, Nevada, New Hampshire (dividends and interest only), South Dakota, Tennessee, Texas, Washington, and Wyoming. Living in one of these states can significantly increase your take-home pay. Enter 0% for the state tax rate in this calculator if you live in a no-income-tax state." } },
            { "@type": "Question", "name": "What are FICA taxes and why are they deducted?", "acceptedAnswer": { "@type": "Answer", "text": "FICA stands for the Federal Insurance Contributions Act and includes two taxes: Social Security (6.2% of gross pay up to $168,600 in 2024) and Medicare (1.45% with no cap). These taxes fund retirement benefits and healthcare for seniors and disabled individuals. Your employer matches your FICA contribution, so the total rate is actually 15.3% split equally between you and your employer." } },
            { "@type": "Question", "name": "How do allowances affect my paycheck?", "acceptedAnswer": { "@type": "Answer", "text": "Allowances (now called withholding adjustments on the W-4 form) reduce the amount of federal income tax withheld from each paycheck. Each allowance reduces your taxable income by a set amount, resulting in a higher take-home pay per period. Claiming more allowances means less tax withheld but could result in owing money at tax time, while fewer allowances mean more withholding but potentially a larger refund." } },
            { "@type": "Question", "name": "How do I calculate my annual salary from a biweekly paycheck?", "acceptedAnswer": { "@type": "Answer", "text": "To convert a biweekly paycheck to an annual salary, multiply your gross pay by 26 (the number of biweekly pay periods in a year). For weekly pay, multiply by 52. For semi-monthly pay, multiply by 24. For monthly pay, multiply by 12. This calculator automatically shows your annual summary based on your selected pay frequency so you can see the full yearly picture." } },
          ]
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How to Calculate Your Take-Home Pay",
          "description": "Step-by-step guide to calculating your net take-home pay after taxes and deductions using our free online tool.",
          "step": [
            { "@type": "HowToStep", "name": "Enter gross salary", "text": "Type in your gross pay amount — the total earnings before any taxes or deductions are taken out." },
            { "@type": "HowToStep", "name": "Select pay frequency", "text": "Choose how often you are paid: weekly, biweekly, semi-monthly, or monthly." },
            { "@type": "HowToStep", "name": "Enter filing status", "text": "Select your federal tax filing status: single, married filing jointly, married filing separately, or head of household." },
            { "@type": "HowToStep", "name": "Add deductions", "text": "Enter any pre-tax deductions such as 401(k) contributions, health insurance premiums, or HSA contributions." },
            { "@type": "HowToStep", "name": "View take-home breakdown", "text": "Review the detailed breakdown showing federal tax, state tax, Social Security, Medicare, and your final net take-home pay." }
          ]
        }}
      />
      {children}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <RelatedTools currentSlug="paycheck-calculator" />
      </div>
    </>
  );
}
