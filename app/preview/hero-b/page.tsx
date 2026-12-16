import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";

// Design-review page for the second hero variant. Not indexed; removed after the owner picks one.
export const metadata: Metadata = {
  title: "Preview — Hero B",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage hero="b" />;
}
