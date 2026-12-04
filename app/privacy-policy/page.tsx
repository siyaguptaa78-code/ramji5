import React from 'react';
import { Breadcrumb, SITE_CONFIGS } from '@ramji/shared';

const config = SITE_CONFIGS.ramji5;

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Breadcrumb items={[{ label: 'Privacy Policy' }]} />

      <h1 className="text-3xl font-extrabold text-white mt-6 mb-4">
        Privacy Policy
      </h1>
      <p className="text-xs text-neutral-400 mb-8">Last Updated: December 2026</p>

      <div className="space-y-6 text-xs sm:text-sm text-neutral-300 leading-relaxed">
        <section className="bg-neutral-900/60 p-6 rounded-xl border border-neutral-800 space-y-2">
          <h2 className="text-base font-bold text-white">1. Information We Collect</h2>
          <p>
            {config.name} (https://ramji247online.com) operates as an informational sports and exchange guide. We do not collect payment credentials, banking passwords, or sensitive personal data directly through web forms on this server. Standard technical logs (browser type, anonymized page views, and performance telemetry) may be processed to maintain site reliability.
          </p>
        </section>

        <section className="bg-neutral-900/60 p-6 rounded-xl border border-neutral-800 space-y-2">
          <h2 className="text-base font-bold text-white">2. How We Protect Your Privacy</h2>
          <p>
            All connections to this website are secured with HTTPS / TLS encryption. Any voluntary support communication initiated through our official WhatsApp desk (+91 {config.whatsappNumber}) or official email (<a href="mailto:support@ramji247online.com" className="text-amber-400 underline">support@ramji247online.com</a>) is kept strictly confidential and is never sold or shared with third-party advertising brokers.
          </p>
        </section>

        <section className="bg-neutral-900/60 p-6 rounded-xl border border-neutral-800 space-y-2">
          <h2 className="text-base font-bold text-white">3. Cookies &amp; Analytics</h2>
          <p>
            We may use lightweight analytics cookies to understand content performance and improve page speed. You may manage or disable cookies at any time through your browser settings.
          </p>
        </section>

        <section className="bg-neutral-900/60 p-6 rounded-xl border border-neutral-800 space-y-2">
          <h2 className="text-base font-bold text-white">4. 18+ Age Policy &amp; Contact</h2>
          <p>
            This platform is strictly intended for adults aged 18 and older. We do not knowingly collect information from minors. For privacy inquiries or data removal requests, email us at <a href="mailto:support@ramji247online.com" className="text-amber-400 font-semibold underline">support@ramji247online.com</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
