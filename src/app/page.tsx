'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';

// Form validation schema
const waitlistSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
});

type WaitlistForm = z.infer<typeof waitlistSchema>;

export default function Home() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<WaitlistForm>({
    resolver: zodResolver(waitlistSchema),
  });

  const onSubmit = async (data: WaitlistForm) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Form data:', data);
      setIsSubmitted(true);
      reset();
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <header className="bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="mb-8">
              <Image src="/images/logo.png" alt="Ops Enclave Logo" width={64} height={64} className="mx-auto" />
            </div>
            <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-medium mb-8">
              🚀 Coming Soon - Early Access Available
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Run Your Business.<br />
              <span className="text-blue-600">Not Your Paperwork.</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
              Ops Enclave is the smart, lightweight operations hub built for contractors and cleaning companies. 
              Manage leads, build estimates, track vendor documents, and streamline your workflow — all in one place.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#waitlist" className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Get Early Access
              </a>
              <a href="#features" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-colors">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* What Is Ops Enclave Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              What Is Ops Enclave?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              A simple, powerful tool that helps small service businesses stay organized.
            </p>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              Ops Enclave combines the three tools every contractor and cleaning business needs:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💼</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">A Micro CRM</h3>
              <p className="text-gray-600">for tracking leads and clients</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📄</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">A Fast Estimate Builder</h3>
              <p className="text-gray-600">for sending professional quotes</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📁</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">A Vendor & Compliance Document Tracker</h3>
              <p className="text-gray-600">so nothing expires unnoticed</p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-lg text-gray-600">
              No bloat, no complexity — just clean, efficient operations.
            </p>
          </div>
        </div>
      </section>

      {/* Why We Built This Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why We Built This
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto mb-8">
              Most contractors run their business through text messages, handwritten notes, 
              or overflowing spreadsheets. Existing software is:
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="text-red-500 text-2xl mb-3">💸</div>
              <h3 className="font-semibold text-gray-900">Too expensive</h3>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="text-red-500 text-2xl mb-3">🎈</div>
              <h3 className="font-semibold text-gray-900">Too bloated</h3>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="text-red-500 text-2xl mb-3">🤯</div>
              <h3 className="font-semibold text-gray-900">Too complicated</h3>
            </div>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="text-red-500 text-2xl mb-3">🚫</div>
              <h3 className="font-semibold text-gray-900">Not designed for small service teams</h3>
            </div>
          </div>

          <div className="text-center">
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              Ops Enclave solves this by giving you a streamlined, affordable tool 
              that helps you stay on top of your day-to-day tasks and win more work.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Key Features
            </h2>
          </div>

          <div className="space-y-16">
            {/* CRM Feature */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-4">💼</span>
                  <h3 className="text-2xl font-bold text-gray-900">Micro CRM</h3>
                </div>
                <p className="text-lg text-gray-600 mb-6">
                  Stay organized with a simple lead & client tracker.
                </p>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Track leads, clients, and job details
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Stay on top of follow-ups
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Never forget customer history
                  </li>
                </ul>
              </div>
              <div className="bg-blue-50 p-8 rounded-lg">
                <div className="text-center text-gray-500">
                  [CRM Interface Preview]
                </div>
              </div>
            </div>

            {/* Estimate Builder Feature */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="bg-green-50 p-8 rounded-lg md:order-1">
                <div className="text-center text-gray-500">
                  [Estimate Builder Preview]
                </div>
              </div>
              <div className="md:order-2">
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-4">📄</span>
                  <h3 className="text-2xl font-bold text-gray-900">Instant Estimate Builder</h3>
                </div>
                <p className="text-lg text-gray-600 mb-6">
                  Create accurate estimates in minutes.
                </p>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Custom templates
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Automatic cost calculations
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Sign & approve online
                  </li>
                </ul>
              </div>
            </div>

            {/* Document Tracking Feature */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-4">
                  <span className="text-3xl mr-4">📁</span>
                  <h3 className="text-2xl font-bold text-gray-900">Vendor & Document Tracking</h3>
                </div>
                <p className="text-lg text-gray-600 mb-6">
                  Keep all vendor, subcontractor, and compliance files in one place.
                </p>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Upload and store documents
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Track expiration dates
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Get reminders before renewals
                  </li>
                </ul>
              </div>
              <div className="bg-purple-50 p-8 rounded-lg">
                <div className="text-center text-gray-500">
                  [Document Tracker Preview]
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Built for Contractors. Perfect for Cleaners.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="text-center">
              <div className="text-3xl mb-4">🎯</div>
              <h3 className="font-semibold mb-2">Centralize your operations</h3>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-4">⏰</div>
              <h3 className="font-semibold mb-2">Save time on admin work</h3>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-4">✨</div>
              <h3 className="font-semibold mb-2">Look more professional</h3>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-4">📈</div>
              <h3 className="font-semibold mb-2">Increase closing rates</h3>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-4">🛡️</div>
              <h3 className="font-semibold mb-2">Keep your business compliant</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Pricing That Works for Small Business
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            We&apos;re building pricing that&apos;s friendly for small businesses:
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Simple tiers</h3>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">No surprise fees</h3>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">No long-term contracts</h3>
            </div>
          </div>
          
          <div className="bg-orange-100 border-l-4 border-orange-500 p-6 max-w-2xl mx-auto rounded-lg">
            <p className="text-orange-800 font-medium">
              🎉 Early users get an exclusive discount!
            </p>
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section id="waitlist" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Be the first to try Ops Enclave
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Join our early access list and get updates, early features, and launch-day pricing.
            </p>

            {isSubmitted ? (
              <div className="bg-green-100 border border-green-300 rounded-lg p-8">
                <div className="text-green-600 text-4xl mb-4">✅</div>
                <h3 className="text-xl font-semibold text-green-800 mb-2">
                  You&apos;re on the list!
                </h3>
                <p className="text-green-700">
                  We&apos;ll send you updates and early access when we launch.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <input
                    {...register('name')}
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <input
                    {...register('company')}
                    type="text"
                    placeholder="Company name (optional)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Joining...' : 'Join the Waitlist'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <Image src="/images/logo.png" alt="Ops Enclave Logo" width={48} height={48} className="mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">Ops Enclave</h3>
            <p className="text-gray-400">
              Made for contractors, cleaners, and service pros who deserve better tools.
            </p>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400">
              © Ops Enclave — All Rights Reserved
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
