import type { Metadata } from "next";
import { LabFrame } from "../LabFrame";

export const metadata: Metadata = {
  title: "Computer Lab | Radix Robotics",
};

export default function ComputerLabPage() {
  return <LabFrame active="computer" src="/kits/computer/content" title="Radix Computer Lab" />;
}
