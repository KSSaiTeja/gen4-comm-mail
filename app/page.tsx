import OneDayToGoEmail from "@/components/prospects/1day-to-go";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Savart Fraud Awareness Email
          </h1>
          <p className="text-gray-600">
            Professional security alert email template
          </p>
        </div>

        {/* Email Preview Container */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <OneDayToGoEmail recipientName="John Doe" waitlistUrl="https://savart.com/waitlist" spinwheelUrl="https://savart.com/spinwheel" />
        </div>

        {/* Preview Info */}
        <div className="mt-8 p-6 bg-blue-50 rounded-lg">
          <h2 className="text-xl font-semibold text-blue-800 mb-4">
            Email Features:
          </h2>
          <ul className="space-y-2 text-blue-700">
            <li>✅ Professional fraud awareness design</li>
            <li>✅ Security-focused messaging</li>
            <li>✅ Mobile-responsive layout</li>
            <li>✅ Clear call-to-action buttons</li>
            <li>✅ Trust-building elements</li>
            <li>✅ Professional branding</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
