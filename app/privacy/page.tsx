import { LegalAside } from "@/components/legal-aside";

export default function PrivacyPage() {
  return (
    <main className="legal-page min-h-screen">
      <div className="legal-container container mx-auto max-w-6xl px-4 pt-20 pb-20">
        {/* Header */}
        <div className="legal-header mb-12">
          <p className="legal-eyebrow">YOUR DATA, YOUR CHOICE</p>
          <h1>Privacy Policy</h1>
          <p className="legal-lede">How CalSnap handles the information you share with us.</p>
          <p>Last updated: December 28, 2026</p>
        </div>

        <div className="legal-grid">
        <LegalAside current="privacy" />
        {/* Content Card */}
        <article className="legal-article bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-xl p-8 md:p-12 space-y-8 text-white/80 leading-relaxed">

        <section>
          <h2 className="text-3xl font-bold mb-4 text-white">Introduction</h2>
          <p>
            CalSnap (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy Policy
            explains how we collect, use, disclose, and safeguard your information when you use our mobile
            application (&ldquo;the App&rdquo;). Where a feature requires a separate permission or choice, the App asks for it before using that feature.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-white">Information We Collect</h2>

          <h3 className="text-xl font-semibold mb-3">Personal Information</h3>
          <ul className="list-disc pl-6 space-y-2 text-white/70">
            <li>Account information (email address, authentication provider)</li>
            <li>Profile data (name, date of birth, gender, height, weight)</li>
            <li>Health and fitness goals</li>
            <li>Dietary preferences, restrictions, and food allergies</li>
            <li>Health conditions relevant to nutrition</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-6">Usage Information</h3>
          <ul className="list-disc pl-6 space-y-2 text-white/70">
            <li>Meal photos and AI-analyzed nutrition data</li>
            <li>Food intake logs and daily summaries</li>
            <li>AI Coach conversation history</li>
            <li>Circle friend requests, accepted connections, and reports you submit</li>
            <li>Photos, captions, food labels, and nutrition details you choose to post as Circle Moments</li>
            <li>Crash and error diagnostics when reporting is enabled</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-6">Health Data</h3>
          <ul className="list-disc pl-6 space-y-2 text-white/70">
            <li>Health data you choose to connect through Apple Health, subject to the permissions you grant</li>
            <li>Weight and body measurement tracking</li>
            <li>Calorie and macronutrient tracking</li>
          </ul>

          <h3 className="text-xl font-semibold mb-3 mt-6">Subscription Information</h3>
          <ul className="list-disc pl-6 space-y-2 text-white/70">
            <li>Subscription status and plan tier (managed via RevenueCat)</li>
            <li>We do not store payment card details — all payments are processed by Apple or Google</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-white">How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-2 text-white/70">
            <li>Provide AI meal estimates, insights, and Coach responses when you allow AI sharing</li>
            <li>Track your progress toward health and nutrition goals</li>
            <li>Generate daily nutrition summaries and insights</li>
            <li>Send notifications and meal reminders (with your permission)</li>
            <li>Show Moments to the friends you choose and manage friend requests, blocks, and reports</li>
            <li>Maintain and improve the App and develop new features</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-white">Circle and Invitations</h2>
          <p className="text-white/70">
            Circle sharing is optional. When you post a Moment, its photo, caption, food labels, and
            nutrition details can be seen by your accepted friends or by the smaller group you select.
            Friends can react and comment. A weekly activity table is a separate opt-in choice; it shares
            how many days you logged a meal, not your calories, weight, or health score. You can remove
            a friend, block an account, report a Moment, or stop sharing your weekly result in the App.
          </p>
          <p className="mt-4 text-white/70">
            If you choose a person from your device contacts to send an invitation, CalSnap uses the
            selected phone number or email address to open your device&apos;s message or email composer.
            CalSnap does not upload your address book or send an invitation until you choose to send it.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-white">Data Storage and Security</h2>
          <p>
            We use Supabase to store account and app data. We apply access controls and transport encryption
            to help protect information in transit and at rest. No online service can guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-white">Third-Party Services</h2>
          <p className="text-white/70">We use the following third-party services:</p>
          <ul className="list-disc pl-6 space-y-2 mt-2 text-white/70">
            <li><strong className="text-white">OpenAI:</strong> When you allow AI sharing and use an AI feature, CalSnap sends the information needed for that request. Depending on the feature, this can include a meal photo and food details, relevant health profile and nutrition data, and your Coach message. You can change your AI sharing choice in Settings.</li>
            <li><strong className="text-white">RevenueCat:</strong> For subscription management and entitlement verification. RevenueCat receives an account identifier and purchase information.</li>
            <li><strong className="text-white">Apple HealthKit:</strong> For syncing health and activity data (only with your explicit permission). Health data is never shared with advertisers.</li>
            <li><strong className="text-white">Supabase:</strong> For secure data storage, authentication, and serverless functions.</li>
            <li><strong className="text-white">Apple Sign-In / Google OAuth:</strong> For secure authentication.</li>
            <li><strong className="text-white">Expo / EAS:</strong> For app delivery and push notifications.</li>
            <li><strong className="text-white">Resend:</strong> For account-related email, including account-deletion confirmation.</li>
            <li><strong className="text-white">Sentry:</strong> For crash and error diagnostics when reporting is configured in the released App.</li>
          </ul>
          <p className="mt-4 text-white/70">
            These services have their own privacy policies governing their use of your information.
            We encourage you to review their policies.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-white">Tracking and Analytics</h2>
          <p className="text-white/70">
            CalSnap does not use third-party advertising trackers. The current App does not send
            feature-usage analytics. When configured, crash reporting helps us diagnose failures.
            We do not sell your personal data to third parties. We do not
            track you across other apps or websites. In accordance with Apple&apos;s App Tracking Transparency
            framework, we do not engage in tracking as defined by Apple.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-white">Your Rights</h2>
          <p className="text-white/70">You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2 text-white/70">
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data and account</li>
            <li>Request a copy of your account data</li>
            <li>Change your choice about sharing data for AI features</li>
            <li>Choose who sees a Circle Moment and stop sharing your weekly activity result</li>
            <li>Revoke HealthKit permissions at any time via iOS Settings</li>
          </ul>
          <p className="mt-4 text-white/70">
            To exercise these rights, use Account Settings in the App or send a request through
            Profile → Help &amp; feedback.
          </p>
          <p className="mt-4 text-white/70">For step-by-step instructions, see <a href="/delete-account">how to delete your CalSnap account</a>.</p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-white">Data Retention</h2>
          <p className="text-white/70">
            We retain account information while your account is active and as needed to provide the App.
            You can request account deletion in Settings or through support. Some information may be retained
            when required for legal, security, or transaction records.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-white">Children&apos;s Privacy</h2>
          <p className="text-white/70">
            CalSnap is not intended for children under 13 years of age. We do not knowingly collect
            personal information from children under 13. If we become aware that we have collected data
            from a child under 13, we will delete it promptly.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-white">International Users</h2>
          <p className="text-white/70">
            Your information may be transferred to and processed in countries other than your own.
            By using CalSnap, you consent to the transfer of your information to the United States
            and other jurisdictions where our service providers operate.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-white">Changes to This Policy</h2>
          <p className="text-white/70">
            We may update this Privacy Policy from time to time. We will notify you of material changes
            by posting the new Privacy Policy on this page, updating the &ldquo;Last updated&rdquo; date, and
            where appropriate, notifying you via the App. Continued use of CalSnap after changes
            constitutes acceptance of the updated policy.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4 text-white">Contact Us</h2>
          <p className="text-white/70">
            If you have questions about this Privacy Policy, please see our{' '}
            <a href="/contact">
              support page
            </a>.
          </p>
          <p className="mt-2 text-white/70">
            <strong className="text-white">Website:</strong> https://calsnap.me
          </p>
        </section>
        </article>
        </div>
      </div>
    </main>
  );
}
