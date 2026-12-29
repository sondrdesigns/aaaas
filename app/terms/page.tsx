import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that apply when you use the Asian American Academy of Arts and Sciences website.",
};

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="December 29, 2026"
      intro="These terms apply when you use the website of the Asian American Academy of Arts and Sciences (AAAAS, we, us). By using the website you agree to them. If you do not agree, please do not use it."
      sections={[
        {
          heading: "Using the website",
          body: [
            "You may use this website for lawful purposes and in line with these terms. Please do not try to break, overload, or gain unauthorized access to the website or to other people's accounts, and do not use it to harass others or to send spam or harmful code.",
          ],
        },
        {
          heading: "Accounts",
          body: [
            "Member accounts are for Fellows and Academy staff. You are responsible for keeping your password private and for activity on your account. Tell us right away if you think someone else has used it. We may suspend or end an account that breaks these terms.",
          ],
        },
        {
          heading: "Messages and content you submit",
          body: [
            "You are responsible for what you post in the member portal. Please keep it respectful and lawful. You keep ownership of your content, and you give us permission to display and store it as needed to run the portal. We may remove content that breaks these terms.",
          ],
        },
        {
          heading: "Programs and information",
          body: [
            "We work to keep program information accurate, but dates, eligibility, costs, and availability can change, and some details are marked \"coming soon\" until they are confirmed. Information on this website is not an offer or a guarantee of admission or selection. Programs run with partners, such as Columbia University, are also subject to the partner's own rules and policies.",
          ],
        },
        {
          heading: "Our materials",
          body: [
            "The AAAAS name, seal, text, and design are owned by us or used with permission. You may share links to this website and quote it fairly with credit, but please do not copy or reuse our marks or materials without written permission. Names and marks of partners belong to their owners.",
          ],
        },
        {
          heading: "Links to other sites",
          body: [
            "This website may link to websites run by others. We do not control them and are not responsible for their content or practices.",
          ],
        },
        {
          heading: "Disclaimers and limits",
          body: [
            "The website is provided as is and as available. To the fullest extent the law allows, we disclaim all warranties and are not liable for indirect or consequential damages arising from your use of the website. Nothing in these terms limits rights that cannot be limited by law.",
          ],
        },
        {
          heading: "Governing law",
          body: [
            "These terms are governed by the laws of the District of Columbia, without regard to its conflict of laws rules.",
          ],
        },
        {
          heading: "Changes and contact",
          body: [
            "We may update these terms and will post the new version here with a new date. Questions: contact@aaaas.org.",
          ],
        },
      ]}
    />
  );
}
