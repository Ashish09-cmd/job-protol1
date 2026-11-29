import type { FaqData, FaqItem } from "@/lib/types/faq";

const item = (
  id: string,
  categoryId: string,
  question: string,
  answer: string,
): FaqItem => ({ id, categoryId, question, answer });

// TODO: replace with the real API call (e.g. GET /api/faqs). Keep the return
// type so the UI does not change. The mock text is placeholder copy.
export async function getFaqs(): Promise<FaqData> {
  return {
    jobseeker: {
      categories: [
        { id: "company-page", label: "Company Page" },
        { id: "job-application", label: "Job Application" },
        { id: "about", label: "About Broadway Jobs" },
        { id: "job-search", label: "Job Search" },
        { id: "profile-update", label: "Profile Update" },
        { id: "account", label: "Account Information" },
        { id: "application-cv", label: "Application & CV" },
        { id: "job-placement", label: "Job Placement" },
        { id: "verification", label: "Verification Process" },
      ],
      items: [
        item(
          "js-1",
          "company-page",
          "Can I view the entire resume from your database?",
          "No, we don't provide database access to employers for the confidentiality of information. However, you can view the resume of applicants through the vacancy posting on Broadway Jobs.\n\nWe protect job seekers' privacy until they are ready to engage with employers.",
        ),
        item(
          "js-2",
          "company-page",
          "How can I register at Broadway Jobs?",
          "Choose Register at the top of any page, select Job Seeker, fill in your details and verify your email with the code we send you.",
        ),
        item(
          "js-3",
          "company-page",
          "How can I upload my photograph?",
          "Open your dashboard, go to My Profile and choose the camera button on your profile picture.",
        ),
        item(
          "js-4",
          "company-page",
          "How can I change my username & password?",
          "Go to Settings, then Account. You can change your password there after entering the current one.",
        ),
        item(
          "js-5",
          "company-page",
          "How can I change my password?",
          "Go to Settings, then Account, and choose Change password. If you forgot it, use Forgot password on the login page.",
        ),
        item(
          "js-6",
          "company-page",
          "How can I apply for my job?",
          "Open the job page and choose Apply. Complete your profile first if we ask for missing details.",
        ),
        item(
          "js-7",
          "company-page",
          "How can I verify my email?",
          "We send a 6-digit code to your email when you register. Enter it on the verification step. Check your spam folder if it does not arrive.",
        ),
        item(
          "js-8",
          "company-page",
          "Why should I register at Broadway Jobs?",
          "Registered job seekers can apply in a few clicks, save jobs, follow companies and track every application in one place.",
        ),
        item(
          "js-9",
          "job-application",
          "Can I withdraw an application?",
          "Yes. Open Applications in your dashboard and choose Withdraw on the application.",
        ),
        item(
          "js-10",
          "job-search",
          "How do I search for jobs?",
          "Use the search box on the home page, or browse by category and use the filters.",
        ),
      ],
    },
    employer: {
      categories: [
        { id: "getting-started", label: "Getting Started" },
        { id: "posting-jobs", label: "Posting Jobs" },
        { id: "applicants", label: "Applicants" },
        { id: "verification", label: "Verification Process" },
      ],
      items: [
        item(
          "em-1",
          "getting-started",
          "How do I register my company?",
          "Choose Register, then Register Company. Add your company details and create the admin account.",
        ),
        item(
          "em-2",
          "posting-jobs",
          "Why can't I publish a job?",
          "Your company must be verified before you can publish. You can still save jobs as drafts.",
        ),
        item(
          "em-3",
          "posting-jobs",
          "Can I reuse a job post?",
          "Yes. Save a job as a template, then use that template when you post your next job.",
        ),
        item(
          "em-4",
          "applicants",
          "How do I change an applicant's status?",
          "Open Applicants in your dashboard and use the status menu on the applicant's row.",
        ),
        item(
          "em-5",
          "verification",
          "Which documents do I need to verify my company?",
          "Upload your business registration certificate, tax document, business license and proof of address from the Verification tab of your company profile.",
        ),
      ],
    },
  };
}
