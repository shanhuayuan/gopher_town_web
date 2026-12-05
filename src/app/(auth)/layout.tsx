import { ReactNode } from "react";

import "@/app/globals.css";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <html className="flex flex-1 h-full w-full">
      <body className="flex flex-1">{children}</body>
    </html>
  );
}
