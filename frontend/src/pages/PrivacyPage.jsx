import { Link } from "react-router-dom";

const sections = [
  ["Information We Collect", "Depending on the features you use, we may collect your name and email address, phone number and student profile details, learning activity, test results and progress, and account authentication information."],
  ["How We Use Your Information", "We use collected information to create and manage student accounts, provide personalized learning experiences, track academic progress and performance, maintain leaderboards, achievements and daily streaks, improve website functionality and educational resources, and communicate important platform-related updates."],
  ["Data Protection", "We take reasonable security measures to protect user information against unauthorized access, misuse or disclosure. Authentication and account-related services may be handled through third-party providers such as Firebase."],
  ["Information Sharing", "We do not sell students' personal information. Information may be processed by trusted service providers when necessary to operate the platform or comply with legal obligations."],
  ["Cookies and Authentication", "Our website may use cookies or similar technologies to maintain login sessions, remember preferences and support essential website functionality."],
  ["Children's Privacy", "Our platform is intended for students, including minors. Students should use the platform with appropriate parental or guardian guidance. We aim to collect only information necessary to provide educational services."],
  ["Changes to This Policy", "We may update this Privacy Policy when our services or practices change. Updated policies will be published on this page."],
];

const PrivacyPage = () => (
  <section className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
    <div className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_-24px_rgba(15,23,42,0.2)] sm:p-10 lg:p-14">
      <p className="text-xs font-black uppercase tracking-[0.25em] text-emerald-600">Innovative Science</p>
      <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-slate-500">Last updated: November 28, 2026</p>
      <p className="mt-8 text-base leading-8 text-slate-600">At Innovative Science, we respect your privacy and are committed to protecting your personal information.</p>
      <div className="mt-8 space-y-8">
        {sections.map(([heading, text], index) => <section key={heading}><h2 className="text-lg font-extrabold text-slate-900">{index + 1}. {heading}</h2><p className="mt-2 text-sm leading-7 text-slate-600">{text}</p></section>)}
        <section><h2 className="text-lg font-extrabold text-slate-900">8. Contact Us</h2><p className="mt-2 text-sm leading-7 text-slate-600">For privacy-related questions, requests or concerns, please contact us through the website&apos;s <Link to="/contact" className="font-bold text-emerald-700 hover:underline">contact section</Link>.</p></section>
      </div>
      <Link to="/signin" className="mt-8 inline-flex text-sm font-bold text-emerald-700 hover:underline">Back to sign in</Link>
    </div>
  </section>
);

export default PrivacyPage;
