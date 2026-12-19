import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Privacy Policy | PropertyPass',
  description: 'Privacy Policy for PropertyPass, detailing how we process personal data in compliance with the Digital Personal Data Protection Act (DPDPA) 2023.',
  alternates: { canonical: 'https://propertypass.in/privacy' },
};

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50/50 py-16 lg:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12">
            
            <div className="mb-12 border-b border-gray-100 pb-8 text-center">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight mb-4">Privacy Policy</h1>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                This Privacy Policy explains how PropertyPass processes personal data in compliance with the Digital Personal Data Protection Act (DPDPA) 2023.
              </p>
            </div>

            <div className="space-y-10 text-gray-600 prose prose-green max-w-none prose-headings:text-gray-900 prose-headings:font-bold">
              
              <section>
                <h2 className="text-2xl mb-4">1. Data Collection and Purpose</h2>
                <p className="mb-4">We collect personal data to facilitate real estate transparency and verification.</p>
                <ul className="list-disc pl-6 space-y-3">
                  <li><span className="font-semibold text-gray-900">For Agents:</span> Name, RERA ID, contact details, and office address for identity verification and service delivery.</li>
                  <li><span className="font-semibold text-gray-900">For Properties (via Agents):</span> Sale Deeds, Khata extracts, and Tax Receipts. This data is used to generate the "Verified" badge and Trust Score.</li>
                  <li><span className="font-semibold text-gray-900">For Buyers:</span> When you scan a QR code, we may collect your name, phone number, and basic device information to share with the Agent as a "qualified lead".</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl mb-4">2. Consent and the Right to Withdraw</h2>
                <p className="mb-4">
                  We process data only with your explicit consent. Agents affirm they have obtained consent from property owners before uploading documents.
                </p>
                <p>
                  You have the right to withdraw your consent at any time by contacting our Grievance Officer. Upon withdrawal, we will stop processing and delete the data within the statutory timeframe, unless retention is required by law (e.g., for RERA or tax audits).
                </p>
              </section>

              <section>
                <h2 className="text-2xl mb-4">3. Data Retention and Erasure</h2>
                <p className="mb-4">
                  Under Rule 8 of the DPDPA Rules, we do not retain personal data beyond the period necessary to fulfill the purpose of collection.
                </p>
                <div className="space-y-4 bg-gray-50/50 p-6 rounded-xl border border-gray-100">
                  <div>
                    <h3 className="text-lg text-gray-900 font-semibold mb-1">Active Listings:</h3>
                    <p>Documents are retained for the duration of the listing.</p>
                  </div>
                  <div>
                    <h3 className="text-lg text-gray-900 font-semibold mb-1">Deactivated Listings:</h3>
                    <p>All sensitive property documents are deleted or anonymized within 30 days of the listing's removal.</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl mb-4">4. Security of Personal Data</h2>
                <p>
                  We implement "Reasonable Security Safeguards," including end-to-end encryption for document storage and secure access controls. However, the internet is not 100% secure. By using the Platform, you acknowledge these inherent risks.
                </p>
              </section>

              <section>
                <h2 className="text-2xl mb-4">5. Sharing of Data</h2>
                <p className="mb-4">
                  We share verified property documents and agent contacts with Buyers who scan the authorized QR code. We may disclose data to law enforcement or courts in Varanasi only when presented with a valid judicial order.
                </p>
              </section>

              <section>
                <h2 className="text-2xl mb-4">6. Grievance Redressal</h2>
                <p className="mb-6">
                  In accordance with the IT Act 2021 and DPDPA 2023, for any complaints or privacy concerns, please contact our Grievance Officer:
                </p>
                <div className="bg-green-50/50 border border-green-100 p-6 rounded-xl">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-3">
                      <span className="font-semibold text-gray-900 w-16">Name:</span>
                      <span className="text-gray-700">Arjun Singh</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="font-semibold text-gray-900 w-16">Email:</span>
                      <a href="mailto:helppropertypass@gmail.com" className="text-green-600 hover:text-green-700 font-medium">helppropertypass@gmail.com</a>
                    </li>
                  </ul>
                  <p className="mt-4 text-sm text-gray-500 italic">
                    * We will respond to all valid requests within 7 days.
                  </p>
                </div>
              </section>

            </div>
            
            <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
              <Link href="/" className="text-green-600 hover:text-green-700 font-medium transition-colors">
                &larr; Return to Home
              </Link>
              <p className="text-sm text-gray-400">
                Last Updated: March 2026
              </p>
            </div>
            
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
