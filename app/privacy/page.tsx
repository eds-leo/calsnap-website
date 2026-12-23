import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | CalSnap",
  description: "How CalSnap handles account, meal, health, AI, and purchase information.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#1C3447]">
      <div className="container mx-auto max-w-4xl px-4 pt-32 pb-20">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-serif text-5xl md:text-6xl font-normal tracking-tight mb-4">
            <span className="text-[#1C3447]">
              Privacy Policy
            </span>
          </h1>
          <p className="text-[#536970]">Updated: December 23, 2026</p>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-3xl border border-[#D8E3E1] p-8 md:p-12 space-y-8 text-[#536970] leading-relaxed">

        <section>
          <h2 className="text-3xl font-bold mb-4 text-[#1C3447]">Introduction</h2>
          <p>
            CalSnap (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy Policy
            explains how we collect, use, disclose, and safeguard your information when you use our mobile
            application (&ldquo;the App&rdquo;). Some features, including AI analysis, require a separate choice in the App.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-[#1C3447]">Information We Collect</h2>

          <h3 className="text-xl font-semibold mb-3 text-[#23786C]">Personal Information</h3>
          <ul className="list-disc pl-6 space-y-2 text-[#536970]">
            <li>Account information (email address, authentication provider)</li>
            <li>Profile data (name, date of birth, gender, height, weight)</li>
            <li>Health and fitness goals</li>
            <li>Dietary preferences, restrictions, and food allergies</li>
            <li>Health conditions relevant to nutrition</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-6 text-[#23786C]">Usage Information</h3>
          <ul className="list-disc pl-6 space-y-2 text-[#536970]">
            <li>Meal photos and AI-analyzed nutrition data</li>
            <li>Food intake logs and daily summaries</li>
            <li>AI Coach conversation history</li>
            <li>App usage statistics and feature interactions</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-6 text-[#23786C]">Health Data</h3>
          <ul className="list-disc pl-6 space-y-2 text-[#536970]">
            <li>Apple HealthKit data (if you grant permission) — read and write access for calories, macronutrients, and activity</li>
            <li>Weight and body measurement tracking</li>
            <li>Calorie and macronutrient tracking</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-6 text-[#23786C]">Subscription Information</h3>
          <ul className="list-disc pl-6 space-y-2 text-[#536970]">
            <li>Subscription status and plan tier (managed via RevenueCat)</li>
            <li>We do not store payment card details — all payments are processed by Apple or Google</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-[#1C3447]">How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2 text-[#536970]">
            <li>Provide personalized nutrition recommendations via AI analysis</li>
            <li>Analyze food photos using AI to estimate nutritional content</li>
            <li>Power the AI Coach feature for personalized dietary guidance</li>
            <li>Track your progress toward health and nutrition goals</li>
            <li>Generate daily nutrition summaries and insights</li>
            <li>Send notifications and meal reminders (with your permission)</li>
            <li>Understand app performance and improve the service</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-[#1C3447]">Data Storage and Security</h2>
          <p>
            Your data is stored securely using industry-standard encryption. We use Supabase for data
            storage with row-level security policies ensuring you can only access your own data.
            All data is transmitted over HTTPS/TLS encryption. We implement appropriate technical and
            organizational security measures to protect your information from unauthorized access,
            alteration, disclosure, or destruction.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-[#1C3447]">Third-Party Services</h2>
          <p className="text-[#536970]">We use the following third-party services:</p>
          <ul className="list-disc pl-6 space-y-2 mt-2 text-[#536970]">
            <li><strong className="text-[#1C3447]">OpenAI:</strong> For meal analysis and AI Coach after you allow AI data sharing. Relevant meal photos, food details, nutrition and health profile context, and Coach messages may be sent for the feature you choose to use.</li>
            <li><strong className="text-[#1C3447]">RevenueCat:</strong> For subscription management and entitlement verification. RevenueCat receives a stable pseudonymous account identifier and purchase information.</li>
            <li><strong className="text-[#1C3447]">Resend:</strong> For account-related email delivery when configured, including deletion confirmation.</li>
            <li><strong className="text-[#1C3447]">Apple HealthKit:</strong> For syncing health and activity data (only with your explicit permission). Health data is never shared with advertisers.</li>
            <li><strong className="text-[#1C3447]">Supabase:</strong> For secure data storage, authentication, and serverless functions.</li>
            <li><strong className="text-[#1C3447]">Apple Sign-In / Google OAuth:</strong> For secure authentication.</li>
            <li><strong className="text-[#1C3447]">Expo / EAS:</strong> For app delivery and push notifications.</li>
          </ul>
          <p className="mt-4 text-[#536970]">
            These services have their own privacy policies governing their use of your information.
            We encourage you to review their policies.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-[#1C3447]">Tracking and Analytics</h2>
          <p className="text-[#536970]">
            CalSnap does not use third-party advertising trackers. We collect anonymous usage analytics
            to improve the App experience. We do not sell your personal data to third parties. We do not
            track you across other apps or websites. In accordance with Apple&apos;s App Tracking Transparency
            framework, we do not engage in tracking as defined by Apple.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-[#1C3447]">Your Rights</h2>
          <p className="text-[#536970]">You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2 text-[#536970]">
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data and account</li>
            <li>Export your data (available in Account Settings)</li>
            <li>Opt-out of marketing communications</li>
            <li>Withdraw AI data-sharing consent in the App&apos;s privacy settings</li>
            <li>Revoke HealthKit permissions at any time via iOS Settings</li>
          </ul>
          <p className="mt-4 text-[#536970]">
            To exercise these rights, use Account settings within the App or contact
            <a href="mailto:support@calsnap.me" className="text-[#23786C] hover:text-[#1C3447] underline font-semibold"> support@calsnap.me</a>.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-[#1C3447]">Data Retention</h2>
          <p className="text-[#536970]">
            We retain your personal information for as long as your account is active or as needed to
            provide you services. If you request account deletion, we will delete your account data,
            except where we are required by law to retain certain information. Anonymized, aggregated data
            may be retained indefinitely for service improvement.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-[#1C3447]">Children&apos;s Privacy</h2>
          <p className="text-[#536970]">
            CalSnap is not intended for children under 13 years of age. We do not knowingly collect
            personal information from children under 13. If we become aware that we have collected data
            from a child under 13, we will delete it promptly.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-[#1C3447]">International Users</h2>
          <p className="text-[#536970]">
            Your information may be transferred to and processed in countries other than your own.
            By using CalSnap, you consent to the transfer of your information to the United States
            and other jurisdictions where our service providers operate.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-[#1C3447]">Changes to This Policy</h2>
          <p className="text-[#536970]">
            We may update this Privacy Policy from time to time. We will notify you of material changes
            by posting the new Privacy Policy on this page, updating the &ldquo;Last updated&rdquo; date, and
            where appropriate, notifying you via the App. Continued use of CalSnap after changes
            constitutes acceptance of the updated policy.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-[#1C3447]">Contact Us</h2>
          <p className="text-[#536970]">
            If you have questions about this Privacy Policy, please contact us through our{' '}
            <a href="/support" className="text-[#23786C] hover:text-[#1C3447] underline font-semibold">
              support page
            </a>.
          </p>
          <p className="mt-2 text-[#536970]">
            <strong className="text-[#1C3447]">Website:</strong> https://calsnap.me
          </p>
        </section>
        </div>
      </div>
    </div>
  );
}
