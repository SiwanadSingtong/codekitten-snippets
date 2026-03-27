import { Metadata } from "next";
import React from "react";
import RegisterLayoutClient from "./RegisterLayoutClient";

export const metadata: Metadata = {
  title: "Login | CodeKitten",
};

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="bg-secondary h-screen relative overflow-hidden">
      <div className="w-[40%] h-[80%] bg-primary absolute rounded-full opacity-10 blur-[120px] -top-100 -left-100" />
      <div className="w-[40%] h-[80%] bg-primary absolute rounded-full opacity-10 blur-[120px] -bottom-100 -right-100" />
      <RegisterLayoutClient>
        {children}
        </RegisterLayoutClient>
    </main>
  );
}
