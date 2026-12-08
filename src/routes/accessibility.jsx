import { createFileRoute } from "@tanstack/react-router";
import LegalLayout from "@/components/site/LegalLayout";

export const Route = createFileRoute("/accessibility")({
  head: () => ({ meta: [{ title: "Accessibility Statement | Jackie Chang" }] }),
  component: AccessibilityPage,
});

function AccessibilityPage() {
  return (
    <LegalLayout
      title="Accessibility Statement"
      updated="December 2026"
      intro="This site is built to be readable and usable by everyone, including visitors who use screen readers, keyboard navigation, or increased text size."
    >
      <div>
        <h2 className="font-heading text-xl">Our standard</h2>
        <p className="mt-2">
          We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA. Body text and
          headings are set for high contrast on a warm background, all interactive elements can be reached
          with a keyboard, and motion is limited to short fades that respect your reduced-motion setting.
        </p>
      </div>
      <div>
        <h2 className="font-heading text-xl">What we check</h2>
        <p className="mt-2">
          Colour contrast on text and buttons, visible focus outlines, labelled form fields, meaningful
          image descriptions, and layouts that reflow on a phone without horizontal scrolling.
        </p>
      </div>
      <div>
        <h2 className="font-heading text-xl">Known limitations</h2>
        <p className="mt-2">
          Photography is decorative in places and described briefly rather than in detail. The call
          scheduler is usable by keyboard, but the calendar grid is easier to operate with a mouse or
          touch screen.
        </p>
      </div>
      <div>
        <h2 className="font-heading text-xl">Tell us about a barrier</h2>
        <p className="mt-2">
          If any part of this site stops you from getting the information you need, call the office and we
          will help you directly and fix the page.
        </p>
      </div>
    </LegalLayout>
  );
}