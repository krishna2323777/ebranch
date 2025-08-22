import React from 'react';
import { EBranchNavbar } from './EBranchNavbar';
import { EBranchFooter } from './EBranchFooter';
interface EBranchLayoutProps {
  children: React.ReactNode;
}
export function EBranchLayout({
  children
}: EBranchLayoutProps) {
  return <div className="min-h-screen bg-[#0A0826] text-white flex flex-col">
      <EBranchNavbar />
      <main className="flex-1">{children}</main>
      <EBranchFooter />
    </div>;
}