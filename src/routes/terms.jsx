import { createFileRoute } from "@tanstack/react-router";
import LegalLayout from "@/components/site/LegalLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms & Conditions | Jackie Chang" }] }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      updated="December 2026"
      intro="These terms cover your use of this website. By browsing it or submitting a consultation request, you agree to them."
    >
      <div>
        <h2 className="font-heading text-xl">Information on this site</h2>
        <p className="mt-2">
          Listings, prices and specifications are provided for general information and are not an offer to
          sell. Availability, square footage, school assignments and pricing change without notice and
          should be verified independently before you rely on them.
        </p>
      </div>
      <div>
        <h2 className="font-heading text-xl">Consultation requests</h2>
        <p className="mt-2">
          A request submitted through this site is a request, not a confirmed appointment. Calls are
          confirmed by phone or email. Times shown are Eastern Time.
        </p>
      </div>
      <div>
        <h2 className="font-heading text-xl">No agency created</h2>
        <p className="mt-2">
          Browsing this site does not create a brokerage relationship. A brokerage relationship is created
          only by a written agreement with the brokerage named in the footer.
        </p>
      </div>
      <div>
        <h2 className="font-heading text-xl">Intellectual property</h2>
        <p className="mt-2">
          The text, images and design of this site belong to Jackie Chang and may not be copied or reused
          without permission.
        </p>
      </div>
      <div>
        <h2 className="font-heading text-xl">Governing law</h2>
        <p className="mt-2">These terms are governed by the laws of the State of Florida.</p>
      </div>
    </LegalLayout>
  );
}