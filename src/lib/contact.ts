/** Contact form rules, shared by the browser and /api/contact. */

export type ContactInput = {
  name: string;
  email: string;
  company: string;
  requirement: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(v: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  const name = v.name.trim();
  const email = v.email.trim();
  const message = v.message.trim();

  if (!name) e.name = "Please enter your name.";
  else if (name.length > 100) e.name = "Please keep your name under 100 characters.";

  if (!email) e.email = "Please enter your email address.";
  else if (!EMAIL.test(email) || email.length > 200) e.email = "Please enter a valid email address.";

  if (v.company.trim().length > 150) e.company = "Please keep the company name under 150 characters.";

  if (!v.requirement) e.requirement = "Please choose what you need.";

  if (!message) e.message = "Please tell us a little about your project.";
  else if (message.length < 20) e.message = "Please add a little more detail (at least 20 characters).";
  else if (message.length > 5000) e.message = "Please keep your message under 5,000 characters.";

  return e;
}
