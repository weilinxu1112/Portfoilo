import { useState } from "react";
import {
  PaperAirplaneIcon,
  MailIcon,
  PhoneIcon,
  DuplicateIcon,
} from "@heroicons/react/outline";
import SectionBadge from "../shared/SectionBadge";
import { contactInfo, socialIcons } from "data/data";

function ContactMe() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      // ignore
    }
  };

  return (
    <section
      className="py-16 md:py-20 px-6 sm:px-10 lg:px-20 xl:container mx-auto"
      id="contact"
    >
      <div className="text-center max-w-3xl mx-auto">
        <SectionBadge icon={PaperAirplaneIcon}>Contact</SectionBadge>
        <h2 className="mt-4 text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          Let's Connect
        </h2>
        <p className="mt-3 text-base text-gray-600">
          Open to new opportunities, collaborations, and interesting
          conversations
        </p>
      </div>

      <div className="mt-12 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
            <div className="flex items-start gap-4">
              <span className="w-12 h-12 inline-flex items-center justify-center rounded-xl bg-lochmara-100 text-lochmara-500 flex-shrink-0">
                <MailIcon className="w-6 h-6" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-gray-900">Email</h3>
                <p className="text-sm text-gray-600 truncate">
                  {contactInfo.email}
                </p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-800 bg-white border border-gray-200 hover:border-gray-300 rounded-lg px-3 py-1.5"
              >
                <DuplicateIcon className="w-4 h-4" />
                {copied ? "Copied" : "Copy"}
              </button>
              <a
                href={`mailto:${contactInfo.email}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-lochmara-500 hover:bg-lochmara-700 rounded-lg px-3 py-1.5"
              >
                <PaperAirplaneIcon className="w-4 h-4" />
                Send Email
              </a>
            </div>
          </div>

          <a
            href={`tel:${contactInfo.phone}`}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex items-center gap-3 hover:border-lochmara-200 transition-colors"
          >
            <span className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-lochmara-100 text-lochmara-500 flex-shrink-0">
              <PhoneIcon className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h4 className="font-semibold text-gray-900 text-sm">Phone</h4>
              <p className="text-sm text-gray-600 truncate">
                {contactInfo.phone}
              </p>
            </div>
          </a>

          <div className="bg-lochmara-50 rounded-2xl border border-lochmara-100 p-5">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <h3 className="font-semibold text-gray-900">
                Available for Opportunities
              </h3>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              Open to staff-level engineering roles, leadership opportunities,
              and consulting projects.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {socialIcons.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener"
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 flex items-center gap-4 hover:border-lochmara-200 transition-colors"
            >
              <span className="w-12 h-12 inline-flex items-center justify-center rounded-xl bg-lochmara-100 flex-shrink-0">
                <img
                  src={social.image}
                  alt={social.alt}
                  width="22px"
                  height="22px"
                />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-gray-900">{social.text}</h3>
                <p className="text-sm text-gray-600 truncate">
                  {social.handle}
                </p>
              </div>
              <PaperAirplaneIcon className="w-5 h-5 text-gray-400" />
            </a>
          ))}

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 text-center">
            <h3 className="font-bold text-gray-900 text-lg">
              Let's Build Something Great
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Let's collaborate and bring your innovative ideas to life
            </p>
            <a
              href={`mailto:${contactInfo.email}`}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-lochmara-500 hover:bg-lochmara-700 text-white font-semibold text-sm px-5 py-3 transition-colors"
            >
              <MailIcon className="w-4 h-4" />
              Start the Conversation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactMe;
