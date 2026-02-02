import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ProjectBUILD",
  description: "Starter for Next.js, Tailwind, Prisma, and Stripe"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900">
        <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-8 px-6 py-12">
          {children}
        </main>
      </body>
    </html>
  );
}
