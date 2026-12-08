import { createFileRoute } from "@tanstack/react-router";
import LegalLayout from "@/components/site/LegalLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy | Jackie Chang" }] }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="December 2026"
      intro="This policy explains what this website collects, why, and how you can have it removed. It covers this site and the consultation requests submitted through it."
    >
      <div>
        <h2>What we collect</h2>
        <p className="mt-2">
          When you book a consultation, this site collects your first and last name, phone number, email
          address, the service you selected, your message, and the day and time you requested for a call.
        </p>
      </div>
      <div>
        <h2>How it is used</h2>
        <p>
          Your details are used to call you at the time you requested, to follow up about buying, selling,
          investing or relocating in Central Florida, and to send you a confirmation of the call. Your
          information is not sold, rented, or shared with other agents or marketing lists.
        </p>
      </div>
      <div>
        <h2>Where it is stored</h2>
        <p>
          Consultation requests are stored in a private database accessible only to Jackie Chang and the
          brokerage staff who service those requests. Email confirmations are delivered by a third-party
          email service.
        </p>
      </div>
      <div>
        <h2>How long it is kept</h2>
        <p>
          Requests are kept for as long as needed to serve you, and for record-keeping required of a
          licensed Florida real estate brokerage.
        </p>
      </div>
      <div>
        <h2>Your rights</h2>
        <p>
          You can ask to see, correct, or delete the information you submitted at any time by replying to
          your confirmation email or calling the office.
        </p>
      </div>
    </LegalLayout>
  );
}