import React from 'react';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-6 sm:p-10">

                {/* Header / Navigation */}
                <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-800">
                    <div className="flex items-center space-x-3">
                        <div className="bg-emerald-500/10 text-emerald-400 p-2 rounded-xl font-bold text-xl">
                            🛡️
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white">MetaWipe</span>
                    </div>
                    <Link
                        href="/"
                        className="text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                        &larr; Back to Home
                    </Link>
                </div>

                {/* Document Header */}
                <div className="mb-10 text-center sm:text-left">
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
                        Privacy Policy
                    </h1>
                    <p className="text-sm text-slate-400">
                        Effective Date: November 15, 2026 &bull; Last Updated: November 15, 2026
                    </p>
                </div>

                {/* Content Body */}
                <div className="space-y-8 text-slate-300 leading-relaxed text-sm sm:text-base">

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                            <span className="text-emerald-400">1.</span> Overview & Core Philosophy
                        </h2>
                        <p>
                            MetaWipe is designed with a <strong className="text-white">privacy-first approach</strong>. Our primary function is to inspect, strip, edit, and sanitize metadata from photos, videos, PDF documents, and Microsoft Office files directly on your device. We believe that your personal files, GPS coordinates, device identifiers, and document metadata belong strictly to you.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                            <span className="text-emerald-400">2.</span> 100% On-Device Processing
                        </h2>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong className="text-white">Local Operations:</strong> All file scanning, metadata extraction, stripping, editing, and sanitization processes occur locally within your device's memory and temporary sandboxed cache directories.</li>
                            <li><strong className="text-white">No File Uploads:</strong> No file contents, images, videos, documents, or extracted metadata are ever uploaded, transmitted, or stored on external servers or cloud services. Your data never leaves your device during processing.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                            <span className="text-emerald-400">3.</span> Permissions We Use
                        </h2>
                        <p className="mb-2">To provide its core functionality, MetaWipe requests minimal system permissions:</p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong className="text-white">Storage / Media Access:</strong> Used solely to read selected files from your device storage and save cleaned/sanitized files back to your device (via Scoped Storage or MediaStore).</li>
                            <li><strong className="text-white">Internet Access:</strong> While MetaWipe’s core metadata processing features operate completely offline without requiring an internet connection, network access may be utilized by integrated third-party SDKs, such as ad networks, to display advertisements.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                            <span className="text-emerald-400">4.</span> Third-Party Advertisements
                        </h2>
                        <p className="mb-2">
                            MetaWipe displays advertisements to support the ongoing development and maintenance of this open-source project.
                        </p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li><strong className="text-white">Ad Networks:</strong> We partner with third-party ad networks (such as Google AdMob or similar providers) to serve ads within the app.</li>
                            <li><strong className="text-white">Data Collected by Ad Networks:</strong> These third-party ad partners may automatically collect certain technical information and device identifiers (such as your device’s Advertising ID, IP address, coarse location data, or ad interaction data) to deliver personalized or non-personalized advertisements.</li>
                            <li><strong className="text-white">Ad Privacy Policies:</strong> The collection and use of data by third-party ad networks are governed by their respective privacy policies. We encourage you to review the privacy policies of our ad partners to understand how they handle data.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                            <span className="text-emerald-400">5.</span> Children's Privacy
                        </h2>
                        <p>
                            MetaWipe does not knowingly collect any personal information from children under the age of 13. Because our core file processing features happen entirely on-device, no user accounts or personal profiles are created.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                            <span className="text-emerald-400">6.</span> Changes to This Privacy Policy
                        </h2>
                        <p>
                            We may update our Privacy Policy from time to time. Any changes will be posted on this page with an updated "Effective Date." You are advised to review this Privacy Policy periodically for any changes.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                            <span className="text-emerald-400">7.</span> Contact Us
                        </h2>
                        <p>
                            If you have any questions, concerns, or suggestions regarding this Privacy Policy or MetaWipe's privacy practices, please feel free to open an issue or reach out via our official GitHub repository.
                        </p>
                    </section>

                </div>

                {/* Footer */}
                <div className="mt-12 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
                    &copy; {new Date().getFullYear()} MetaWipe. Open-source under the MIT License.
                </div>

            </div>
        </div>
    );
}