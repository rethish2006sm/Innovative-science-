import { Link } from "react-router-dom";

const terms = [
  ["Educational Purpose", "All content, including notes, questions, practice tests, study materials and other resources, is provided for educational purposes."],
  ["Account Responsibility", "Users are responsible for maintaining the confidentiality of their login credentials and for activities performed through their accounts."],
  ["Acceptable Use", "Users must not misuse the platform, attempt unauthorized access, disrupt services or submit inappropriate content."],
  ["Content Ownership", "Website content, design, materials and original educational resources may not be copied, redistributed or commercially reused without permission."],
  ["Accuracy of Content", "We aim to provide accurate and useful educational resources, but we do not guarantee that all content is completely error-free."],
  ["Platform Changes", "We reserve the right to modify, update or discontinue features and services when necessary."],
  ["Account Restrictions", "Accounts involved in misuse, fraudulent activities or violations of these terms may be restricted or suspended."],
  ["Acceptance", "By registering or using Innovative Science, you acknowledge that you have read and agreed to these terms."],
];

const TermsPage = () => (
  <section className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
    <div className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_-24px_rgba(15,23,42,0.2)] sm:p-10 lg:p-14">
      <p className="text-xs font-black uppercase tracking-[0.25em] text-emerald-600">Innovative Science</p>
      <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Terms &amp; Conditions</h1>
      <p className="mt-4 text-sm text-slate-500">Last updated: November 28, 2026</p>
      <p className="mt-8 text-base leading-8 text-slate-600">Welcome to Innovative Science. By accessing or using our website, you agree to the following terms:</p>
      <div className="mt-8 space-y-7">
        {terms.map(([heading, text], index) => (
          <div key={heading} className="flex gap-4">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-emerald-50 text-sm font-black text-emerald-700">{index + 1}</span>
            <div><h2 className="text-base font-extrabold text-slate-900">{heading}</h2><p className="mt-1.5 text-sm leading-7 text-slate-600">{text}</p></div>
          </div>
        ))}
      </div>
      <div className="mt-10 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5 text-sm leading-7 text-slate-600">For questions or concerns, please contact us through the website&apos;s <Link to="/contact" className="font-bold text-emerald-700 hover:underline">contact section</Link>.</div>
      <Link to="/signin" className="mt-8 inline-flex text-sm font-bold text-emerald-700 hover:underline">Back to sign in</Link>
    </div>
  </section>
);

export default TermsPage;
