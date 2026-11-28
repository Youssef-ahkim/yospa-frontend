import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Teams & Departments | YoSpa",
  description: "Manage spa teams, departments, and team-scoped therapists",
};

export default function TeamsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
