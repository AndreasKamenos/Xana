import type { Metadata } from "next";
import GuestPage from "@/components/demo/GuestPage";

export const metadata: Metadata = {
  title: "Blue Olive Taverna · Xana demo",
  description: "A demo of what guests see when they scan a Xana table code.",
};

export default function DemoPage() {
  return <GuestPage />;
}
