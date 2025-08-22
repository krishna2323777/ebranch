import React from 'react';
import { EBranchLayout } from '../../components/ebranch/layout/EBranchLayout';

export function Contact() {
  return (
    <EBranchLayout>
      <div className="min-h-screen bg-[#0F0B1F]">
        <div className="w-full h-screen">
          <iframe
            src="https://contact-us-v2.vercel.app/"
            className="w-full h-full border-none"
            title="Contact Form"
          />
        </div>
      </div>
    </EBranchLayout>
  );
}
