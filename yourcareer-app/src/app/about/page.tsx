import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { SITE_NAME, SITE_EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: `About Us | ${SITE_NAME}`,
  description: `Learn about ${SITE_NAME} — India's fastest job and career update portal.`,
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h1 className="text-3xl font-bold text-brand-primary mb-2">About {SITE_NAME}</h1>
          <div className="h-1 w-16 bg-brand-accent rounded mb-6" />

          <div className="prose prose-gray max-w-none space-y-4 text-gray-700 leading-relaxed">
            <p>
              <strong>{SITE_NAME}</strong> is India&apos;s fastest-growing job and career update portal,
              dedicated to bringing you daily, verified updates on Government Jobs, Private Jobs, Admit
              Cards, Results, Admissions, and Scholarships — all in one place.
            </p>
            <p>
              Our mission is simple: ensure that no job seeker in India misses an opportunity due to
              lack of information. We monitor hundreds of official government websites, employment news
              portals, university notice boards, and PSU career pages every single day.
            </p>
            <h2 className="text-xl font-bold text-gray-900 mt-6">What We Cover</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>Central Government recruitment (UPSC, SSC, Railways, Banking, Defence)</li>
              <li>State Government jobs across all 28 states and 8 Union Territories</li>
              <li>Private sector jobs (IT, Manufacturing, Healthcare, Finance)</li>
              <li>Admit cards and exam hall tickets</li>
              <li>Exam results and merit lists</li>
              <li>University and college admission notifications</li>
              <li>Government and private scholarship programmes</li>
            </ul>
            <h2 className="text-xl font-bold text-gray-900 mt-6">Our Promise</h2>
            <p>
              Every post on {SITE_NAME} includes a structured fact table — Organization, Post Name,
              Number of Posts, Qualification, Age Limit, Application Fee, Start Date, and Last Date —
              so you get all the key facts at a glance without having to dig through PDF notifications.
            </p>
            <p>
              For queries or feedback, reach us at{' '}
              <a href={`mailto:${SITE_EMAIL}`} className="text-brand-primary font-medium hover:underline">
                {SITE_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
