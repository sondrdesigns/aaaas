import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What information the Asian American Academy of Arts and Sciences collects, why, and the choices you have.",
};

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 29, 2026"
      intro="This policy explains what information the Asian American Academy of Arts and Sciences (AAAAS, we, us) collects through this website, how we use it, and the choices you have. We collect only what we need to run the Academy and its programs."
      sections={[
        {
          heading: "Information we collect",
          body: [
            "You can browse most of this website without giving us any personal information. We collect information in these situations:",
            [
              "Accounts: if you are a Fellow or administrator, your name, email address, and role, and the password you use to sign in.",
              "Member portal: messages you send and directory information that the Academy publishes to members.",
              "Requests: information you send us when you ask about a program, the Annual Summit, or the Congressional Fellows program.",
              "Program applications: when applications open, the information requested on the application form. We will explain it on that form.",
            ],
            "Our member portal stores sign-in and portal information in your browser's local storage on your device. We do not use advertising cookies, tracking pixels, or third-party analytics on this website. Fonts are served from our own site.",
          ],
        },
        {
          heading: "How we use information",
          body: [
            [
              "To provide sign-in and member features.",
              "To respond to your questions and requests.",
              "To run and improve the Academy's programs and events.",
              "To keep the website secure and to meet legal obligations.",
            ],
            "We do not sell your personal information, and we do not share it for advertising.",
          ],
        },
        {
          heading: "When we share information",
          body: [
            "We share information only with service providers who help us run the website and programs and who are bound to protect it, with program partners where you have asked to take part in a joint program, when the law requires it, or with your permission.",
          ],
        },
        {
          heading: "Students and minors",
          body: [
            "Some of our programs, including the Summer Academy, are for high school students. We do not knowingly collect personal information from children under 13 through this website. For participants under 18, enrollment will involve a parent or guardian, and we will tell them what information the program needs.",
            "If you believe a child has given us personal information without a parent's or guardian's permission, contact us and we will delete it.",
          ],
        },
        {
          heading: "How long we keep information",
          body: [
            "We keep information only as long as we need it for the purpose it was collected, or as the law requires, and then delete or anonymize it.",
          ],
        },
        {
          heading: "Your choices and rights",
          body: [
            "You can ask us to tell you what personal information we hold about you, to correct it, or to delete it. Residents of some states, including California, have additional rights under state law, and we will honor them. To make a request, contact us at the address below. We may need to confirm your identity first.",
          ],
        },
        {
          heading: "Security",
          body: [
            "We use reasonable administrative and technical measures to protect personal information. No website can be made completely secure, so please use a strong, unique password and keep it private.",
          ],
        },
        {
          heading: "Changes to this policy",
          body: [
            "If we change this policy, we will post the new version here with a new date. If a change is significant, we will also tell members directly.",
          ],
        },
        {
          heading: "Contact us",
          body: [
            "Questions about this policy or your information: contact@aaaas.org, Asian American Academy of Arts and Sciences, Washington, D.C.",
          ],
        },
      ]}
    />
  );
}
