import type { Metadata } from "next";
import { AppointmentView, appointmentMetadata } from "@/components/views/appointment-view";

export const metadata: Metadata = appointmentMetadata("en");

export default function Page() {
  return <AppointmentView locale="en" />;
}
