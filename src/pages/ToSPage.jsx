import Navbar from "../components/NavigationBar";
import Footer from "../components/Footer";

const ToSPage = () => {
  return (
    <div className="bg-white min-h-screen flex flex-col items-center">
      <Navbar />
      <section class="min-h-screen bg-gray-50 py-12 mt-16">
        <div class="mx-auto max-w-3xl px-6">
          <header class="mb-8">
            <h1 class="text-3xl font-bold text-gray-900">Terms of Service</h1>
            <p class="mt-2 text-sm text-gray-500">
              Last updated: <span>August 16, 2025</span>
            </p>
          </header>

          <div class="mb-8 rounded-lg border border-gray-200 bg-white p-5">
            <p class="text-gray-700">
              By accessing or using <span class="font-semibold">FakeFun</span>{" "}
              (the “Service”), you agree to these Terms of Service. If you do
              not agree, please do not use the Service.
            </p>
          </div>

          <ol class="space-y-6">
            <li class="rounded-lg border border-gray-200 bg-white p-6">
              <h2 class="mb-2 text-xl font-semibold text-gray-900">
                1. Acceptance of Terms
              </h2>
              <p class="text-gray-700">
                Using the Service means you’ve read, understood, and accepted
                these Terms. If you disagree with any part, you must stop using
                the Service.
              </p>
            </li>

            <li class="rounded-lg border border-gray-200 bg-white p-6">
              <h2 class="mb-2 text-xl font-semibold text-gray-900">
                2. Service “As-Is” & “As Available”
              </h2>
              <p class="text-gray-700">
                The Service is provided without warranties of any kind. We do
                not guarantee uninterrupted, secure, or error-free operation, or
                that defects will be corrected. You use the Service at your own
                risk.
              </p>
            </li>

            <li class="rounded-lg border border-gray-200 bg-white p-6">
              <h2 class="mb-2 text-xl font-semibold text-gray-900">
                3. Intended Purpose & Your Responsibilities
              </h2>
              <p class="text-gray-700">
                FakeFun generates{" "}
                <span class="font-medium">synthetic GPS/route data</span> (e.g.,
                .GPX) for personal, educational, or testing purposes only. You
                are solely responsible for:
              </p>
              <ul class="mt-3 list-disc space-y-1 pl-6 text-gray-700">
                <li>
                  How you create, use, share, or upload any generated data
                  (“Generated Data”).
                </li>
                <li>
                  Complying with laws, regulations, and any third-party platform
                  rules (e.g., Strava, Garmin, Nike).
                </li>
                <li>
                  All risks from using Generated Data, including possible
                  account warnings, suspensions, or bans by third-party
                  platforms.
                </li>
              </ul>
            </li>

            <li class="rounded-lg border border-gray-200 bg-white p-6">
              <h2 class="mb-2 text-xl font-semibold text-gray-900">
                4. No Guarantee of Acceptance or Accuracy
              </h2>
              <p class="text-gray-700">
                We do not guarantee that any third-party platform will accept,
                process, or accurately display the Generated Data. Compatibility
                and interpretation are controlled by those platforms.
              </p>
            </li>

            <li class="rounded-lg border border-gray-200 bg-white p-6">
              <h2 class="mb-2 text-xl font-semibold text-gray-900">
                5. Limitation of Liability
              </h2>
              <p class="text-gray-700">
                To the fullest extent permitted by law, FakeFun and its
                owners/operators are not liable for indirect, incidental,
                special, consequential, or punitive damages; lost profits, data,
                or goodwill; or any losses arising from:
              </p>
              <ul class="mt-3 list-disc space-y-1 pl-6 text-gray-700">
                <li>Your use of or inability to use the Service;</li>
                <li>Third-party conduct or content related to the Service;</li>
                <li>Any Generated Data obtained through the Service;</li>
                <li>
                  Unauthorized access to or alteration of your content or
                  transmissions (including consequences of uploading Generated
                  Data to third-party platforms).
                </li>
              </ul>
            </li>

            <li class="rounded-lg border border-gray-200 bg-white p-6">
              <h2 class="mb-2 text-xl font-semibold text-gray-900">
                6. Indemnification
              </h2>
              <p class="text-gray-700">
                You agree to defend, indemnify, and hold harmless FakeFun and
                its owners/operators from any claims, losses, or expenses
                (including reasonable attorneys’ fees) arising out of:
              </p>
              <ul class="mt-3 list-disc space-y-1 pl-6 text-gray-700">
                <li>Your use of the Service or any Generated Data;</li>
                <li>Your breach of these Terms;</li>
                <li>
                  Your violation of any third-party rights or platform terms.
                </li>
              </ul>
            </li>

            <li class="rounded-lg border border-gray-200 bg-white p-6">
              <h2 class="mb-2 text-xl font-semibold text-gray-900">
                7. No Endorsement or Affiliation
              </h2>
              <p class="text-gray-700">
                FakeFun is independent and is not affiliated with, endorsed, or
                sponsored by Strava, Garmin, Nike, or any other fitness
                platform. All trademarks and logos belong to their respective
                owners.
              </p>
            </li>

            <li class="rounded-lg border border-gray-200 bg-white p-6">
              <h2 class="mb-2 text-xl font-semibold text-gray-900">
                8. Changes to These Terms
              </h2>
              <p class="text-gray-700">
                We may update these Terms at any time. Continued use of the
                Service after changes take effect means you accept the updated
                Terms.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ToSPage;
