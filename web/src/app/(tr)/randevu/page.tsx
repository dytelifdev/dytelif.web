import type { Metadata } from "next";
import { AppointmentView, appointmentMetadata } from "@/components/views/appointment-view";

export const metadata: Metadata = appointmentMetadata("tr");

export default function Page() {
  return <AppointmentView locale="tr" />;
}
