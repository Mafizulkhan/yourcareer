import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { SITE_NAME } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Disclaimer | ${SITE_NAME}`,
};

export default function DisclaimerPage() {
  return (
    <>
      <Header />
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h1 className="text-3xl font-bold text-brand-primary mb-2">Disclaimer</h1>
          <div className="h-1 w-16 bg-brand-accent rounded mb-6" />
          <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-800 font-medium text-sm">
              ⚠️ {SITE_NAME} is not affiliated with, endorsed by, or connected to any government body, ministry, or recruitment agency.
            </div>
            <p>{SITE_NAME} is an independent information portal. All recruitment notifications, results, and admit card information published on this website are sourced from official government websites and employment news for informational purposes only.</p>
            <p><strong>Please always verify:</strong> Before applying to any job, paying any fee, or taking any action, always visit the official website of the recruiting organization to confirm the information.</p>
            <p>We make every effort to ensure the accuracy of information published on our site, but we cannot guarantee that all information is always up-to-date or error-free. Recruitment details, dates, and eligibility criteria are subject to change by the recruiting authority.</p>
            <p>{SITE_NAME} is not responsible for any loss or damage arising from the use of information provided on this website.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
