import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "How the Asian American Academy of Arts and Sciences works to make its website accessible, and how to reach us about a barrier.",
};

export default function Accessibility() {
  return (
    <LegalPage
      title="Accessibility Statement"
      updated="December 29, 2026"
      intro="The Asian American Academy of Arts and Sciences (AAAAS) wants everyone to be able to use this website, including people who use assistive technology. This page explains what we do and how to tell us when something is in the way."
      sections={[
        {
          heading: "Our standard",
          body: [
            "We aim for this website to conform to the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA. We review new pages and features against that standard before they are published.",
          ],
        },
        {
          heading: "What we do",
          body: [
            [
              "Every page can be used with a keyboard alone, and a visible focus outline shows where you are.",
              "A \"Skip to main content\" link is the first thing a keyboard or screen reader user reaches.",
              "Pages use headings, landmarks, lists, and labeled form fields so that screen readers can describe them.",
              "Text and interface colors are chosen to meet WCAG AA contrast ratios.",
              "Text can be enlarged up to 200 percent without losing content, and layouts adapt to small screens.",
              "Motion is limited, and animation is turned off for visitors whose device is set to reduce motion.",
              "Images that carry meaning have text alternatives, and decorative images are hidden from assistive technology.",
              "Information is never conveyed by color alone.",
            ],
          ],
        },
        {
          heading: "Known limitations",
          body: [
            "Some parts of the member portal and administrator console are newer and are still being reviewed. If you cannot complete a task there, contact us and we will help you directly.",
            "Pages from our partners, such as Columbia University, are managed by those organizations and may follow their own accessibility policies.",
          ],
        },
        {
          heading: "Tell us about a barrier",
          body: [
            "If you have trouble using any part of this website, or you need information in another format, please contact us. Tell us the page address, what you were trying to do, and the assistive technology you use if you are comfortable sharing it.",
            "Email: accessibility@aaaas.org",
            "We aim to reply within five business days, and we will work with you to provide the information or service you need in an accessible way.",
          ],
        },
        {
          heading: "Ongoing work",
          body: [
            "Accessibility is part of how we build and update this site, not a one-time task. We will update this statement when we make significant changes.",
          ],
        },
      ]}
    />
  );
}
