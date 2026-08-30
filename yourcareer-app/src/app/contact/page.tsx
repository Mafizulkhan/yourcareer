import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { SITE_NAME, SITE_EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Contact Us | ${SITE_NAME}`,
  description: `Get in touch with the ${SITE_NAME} team.`,
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h1 className="text-3xl font-bold text-brand-primary mb-2">Contact Us</h1>
          <div className="h-1 w-16 bg-brand-accent rounded mb-6" />
          <div className="space-y-4 text-gray-700">
            <p>We&apos;d love to hear from you! Whether you want to report an error, suggest a new feature, or enquire about advertising, please reach out.</p>
            <div className="bg-blue-50 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📧</span>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Email</p>
                  <a href={`mailto:${SITE_EMAIL}`} className="text-brand-primary font-semibold hover:underline">{SITE_EMAIL}</a>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-500">We typically respond within 24–48 hours on working days.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
