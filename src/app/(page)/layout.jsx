"use client";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import React from "react";

export default function layout({ children }) {
  return (
    <div>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
