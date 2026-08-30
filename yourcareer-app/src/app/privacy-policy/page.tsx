import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE_NAME}`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h1 className="text-3xl font-bold text-brand-primary mb-2">Privacy Policy</h1>
          <div className="h-1 w-16 bg-brand-accent rounded mb-6" />
          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 text-sm leading-relaxed">
            <p className="text-xs text-gray-400">Last updated: August 2026</p>
            <p>{SITE_NAME} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) operates the website at <a href={SITE_URL} className="text-brand-primary">{SITE_URL}</a>. This page informs you of our policies regarding the collection, use, and disclosure of personal information.</p>
            <h2 className="text-lg font-bold text-gray-900 mt-4">Information We Collect</h2>
            <p>We may collect usage data such as pages visited, time spent, and browser type through Google Analytics. We do not collect personally identifiable information unless you voluntarily provide it (e.g., via a contact form).</p>
            <h2 className="text-lg font-bold text-gray-900 mt-4">Cookies</h2>
            <p>We use cookies for analytics and advertising purposes (Google AdSense). You can disable cookies in your browser settings.</p>
            <h2 className="text-lg font-bold text-gray-900 mt-4">Third-Party Links</h2>
            <p>Our website contains links to external government and recruitment websites. We are not responsible for the privacy practices of these sites.</p>
            <h2 className="text-lg font-bold text-gray-900 mt-4">Advertising</h2>
            <p>We may display ads through Google AdSense. Google uses cookies to serve relevant ads based on your browsing history. You can opt out via Google&apos;s Ad Settings.</p>
            <h2 className="text-lg font-bold text-gray-900 mt-4">Contact</h2>
            <p>For privacy-related questions, contact us at contact@yourcareer.in.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
