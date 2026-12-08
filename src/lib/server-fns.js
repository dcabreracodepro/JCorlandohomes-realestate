import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const requestSchema = z.object({
  first_name: z.string().trim().min(1).max(80),
  last_name: z.string().trim().min(1).max(80),
  phone: z.string().trim().min(7).max(40),
  email: z.string().email().max(160),
  service: z.string().max(40).optional().default(""),
  message: z.string().max(2000).optional().default(""),
  slot_date: z.string().min(8).max(20),
  slot_time: z.string().min(4).max(40),
});

// Saves a consultation request for Jackie and sends the visitor a confirmation.
// The visitor may be anonymous, so the record is written with the service role;
// Jackie reads it back as an admin through the entity's access rules.
export const createConsultationRequest = createServerFn({ method: "POST" })
  .validator(requestSchema)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44().asServiceRole;

    const record = await base44.entities.BookingRequest.create({ ...data, status: "new" });

    let emailed = false;
    try {
      const result = await base44.integrations.Core.SendEmail({
        to: data.email,
        template_name: "ConsultationConfirmation",
        category: "transactional",
        variables: {
          first_name: data.first_name,
          service: data.service || "Buying or selling",
          slot_date: data.slot_date,
          slot_time: data.slot_time,
        },
      });
      emailed = result?.success !== false;
    } catch (error) {
      console.error("[createConsultationRequest] confirmation email failed:", error?.message);
    }

    return { id: record.id, emailed };
  });