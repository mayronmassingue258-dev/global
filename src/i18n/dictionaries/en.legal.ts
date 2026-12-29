import type ptLegal from "./pt.legal";

/** Privacy and terms (ENGLISH). Same shape as pt.legal.ts. */
const enLegal: typeof ptLegal = {
  legal: {
    updatedLabel: "Last updated",
    updated: "2026-12-23",
    footerPrivacy: "Privacy",
    footerTerms: "Terms of use",
    consentBefore: "By creating an account, you accept the ",
    consentMiddle: " and the ",
    ownerLabel: "Responsible for the service and the data",
    contactLabel: "Contact",
    contactFallback: "To exercise your rights, use the Account page (download or delete your data).",
    privacyTitle: "Privacy policy",
    privacyIntro:
      "ZarpaScholar helps students find scholarships and prepare applications. This page explains, in plain language, what data we keep, why, and what you can do with it.",
    privacy: [
      {
        heading: "What data we keep",
        paragraphs: [
          "Account: name, email and password (stored only as a scrypt hash; nobody can read it).",
          "Academic profile, if you fill it in: nationality, country of residence, level and field of study, grades, languages and tests, experience, preferred destinations and funding need.",
          "Applications: the scholarships you save, their status, document checklists, letter drafts and the files you attach.",
          "Error reports you send about a scholarship.",
          "Technical data: IP address and browser, used only for security (limiting login attempts and abuse) and in server logs."
        ]
      },
      {
        heading: "What we use it for",
        paragraphs: [
          "To create and protect your account, show the scholarships that best match your profile, explain why you are or are not eligible, and keep track of your applications.",
          "We do not sell data, show ads, or use third-party analytics or tracking tools."
        ]
      },
      {
        heading: "Scholarship search with artificial intelligence",
        paragraphs: [
          "When you ask to \"Find new scholarships for me\", we send Gemini (Google) a summary of your profile: nationality, country of residence, level, fields, destinations, languages and funding need. We do not send your name, email, grades, documents or letters.",
          "Scholarships found this way become available to all students, with no link to you."
        ]
      },
      {
        heading: "Where data is kept and who processes it",
        paragraphs: [
          "Database and files: Supabase (PostgreSQL), in the European Union (Ireland).",
          "Website and API servers: Render, in the European Union (Frankfurt).",
          "Password reset email: sent through a transactional email service, with only your address and the link.",
          "These providers process data only to run the service for ZarpaScholar."
        ]
      },
      {
        heading: "Cookies and browser storage",
        paragraphs: [
          "We use a session cookie (to keep you signed in, valid for up to 30 days) and a cookie with your chosen language. Both are needed for the site to work and are not used for tracking.",
          "Unsaved form edits are kept temporarily in the browser tab's storage and disappear when the tab is closed."
        ]
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "For as long as your account exists. When you delete your account, we immediately erase your profile, applications, documents, drafts and sessions.",
          "Sessions expire on their own; password reset links are valid for 1 hour and only once."
        ]
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You can view and correct your data at any time, download a full copy (Account → Download my data) and delete your account with everything in it (Account → Delete account).",
          "These rights follow applicable data protection laws, such as the GDPR (Portugal and the European Union), the LGPD (Brazil) and the laws of Angola, Mozambique, Cabo Verde and the other Portuguese-speaking countries."
        ]
      },
      {
        heading: "Minors",
        paragraphs: ["The platform is meant for people aged 16 or over. Below that age, use it with permission from a parent or guardian."]
      },
      {
        heading: "Changes to this policy",
        paragraphs: ["If we change what we do with data, we update this page and the date at the top. Important changes will be announced on the site."]
      }
    ],
    termsTitle: "Terms of use",
    termsIntro: "By creating an account or using ZarpaScholar, you agree to these terms.",
    terms: [
      {
        heading: "What the service offers",
        paragraphs: [
          "A list of scholarships, recommendations based on your profile, eligibility checks and tools to organise applications. It is free for students."
        ]
      },
      {
        heading: "Scholarship information",
        paragraphs: [
          "We gather information from official sources, partly with the help of artificial intelligence. Scholarships marked \"not verified\" have not yet been checked by a person.",
          "Deadlines, amounts and requirements can change without notice. Always confirm on the scholarship's official website before applying. The match and eligibility shown are guidance, not a guarantee of acceptance.",
          "ZarpaScholar does not award scholarships or decide applications: the organisation offering each scholarship does."
        ]
      },
      {
        heading: "Your account",
        paragraphs: [
          "Use truthful information, keep your password secret and do not share your account. You are responsible for what you upload (documents, letters and reports).",
          "Do not upload illegal content, someone else's content without permission, or anything meant to harm the service."
        ]
      },
      {
        heading: "Acceptable use",
        paragraphs: ["Do not try to access other people's data, overload the service with automated requests, or copy its content in bulk."]
      },
      {
        heading: "Availability",
        paragraphs: [
          "We do our best to keep the service available and your data safe, but we cannot guarantee uninterrupted operation. Keep copies of important documents."
        ]
      },
      {
        heading: "Closing your account",
        paragraphs: ["You can delete your account at any time. We may suspend accounts that break these terms."]
      },
      {
        heading: "Changes to these terms",
        paragraphs: ["We may update these terms; the date at the top shows the version in force. Continuing to use the service after a change means you accept the new version."]
      }
    ]
  }
};

export default enLegal;
