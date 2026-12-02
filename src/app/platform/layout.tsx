import type { Metadata } from "next";
import PlatformClientLayout from "./PlatformClientLayout";

export const metadata: Metadata = {
  title: "Platform",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PlatformClientLayout>{children}</PlatformClientLayout>;
}
