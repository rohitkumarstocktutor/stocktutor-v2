"use client";
import React from "react";
import NextAuthSessionWrapper from "./NextAuthSessionWrapper";
import { Toaster } from "react-hot-toast";

export default function ClientWrapper({
  children,
  session,
}: {
  children: React.ReactNode;
  session: any;
}) {
  return (
    <>
      <NextAuthSessionWrapper session={session}>
        {children}
      </NextAuthSessionWrapper>
      <Toaster />
    </>
  );
}
