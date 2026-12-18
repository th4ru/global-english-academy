const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+()\d\s-]{7,24}$/;

function clean(value, maxLength = 500) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export function validateRegistration(body, programmes) {
  const values = {
    studentName: clean(body.studentName, 100),
    parentName: clean(body.parentName, 100),
    email: clean(body.email, 160).toLowerCase(),
    phone: clean(body.phone, 30),
    programmeSlug: clean(body.programmeSlug, 60),
    preferredSchedule: clean(body.preferredSchedule, 120),
    startTerm: clean(body.startTerm, 60),
    message: clean(body.message, 1500),
    consent: body.consent === true,
  };

  const errors = {};
  const programme = programmes.find((item) => item.slug === values.programmeSlug);
  const needsAdvice = values.programmeSlug === "not-sure";

  if (values.studentName.length < 2) errors.studentName = "Please enter the learner's name.";
  if (!EMAIL_PATTERN.test(values.email)) errors.email = "Please enter a valid email address.";
  if (!PHONE_PATTERN.test(values.phone)) errors.phone = "Please enter a valid phone number.";
  if (!programme && !needsAdvice) errors.programmeSlug = "Please choose a programme.";
  if (!values.consent) errors.consent = "Please confirm we may contact you about this registration.";

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    values: {
      ...values,
      programmeName: programme?.name ?? (needsAdvice ? "Not sure — please advise" : values.programmeSlug),
    },
  };
}

export function validateEnquiry(body) {
  const values = {
    name: clean(body.name, 100),
    email: clean(body.email, 160).toLowerCase(),
    phone: clean(body.phone, 30),
    topic: clean(body.topic, 80),
    message: clean(body.message, 2000),
    consent: body.consent === true,
  };

  const errors = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.phone && !PHONE_PATTERN.test(values.phone)) {
    errors.phone = "Please enter a valid phone number, or leave this blank.";
  }
  if (values.message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  if (!values.consent) errors.consent = "Please confirm we may reply to your enquiry.";

  return { valid: Object.keys(errors).length === 0, errors, values };
}

export function createReference(prefix = "GEA") {
  const time = Date.now().toString(36).toUpperCase().slice(-5);
  const random = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `${prefix}-${time}${random}`;
}
