import {ArrowUpRight, Check, Mail} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {
  CONTACT_EMAIL,
  OFFICIAL_URLS,
  SERVICE_PROMISES,
} from '../data/whiteningContent';

interface FormValues {
  name: string;
  email: string;
  mobile: string;
  postcode: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  mobile?: string;
  postcode?: string;
}

export function ContactBookingSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    mobile: '',
    postcode: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (
      !values.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const cleanPhone = values.mobile.replace(/[\s()-]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      nextErrors.mobile = 'Please enter a valid UK mobile or contact number.';
    }
    if (!values.postcode.trim() || values.postcode.trim().length < 4) {
      nextErrors.postcode = 'Please enter your UK postcode so we can confirm coverage.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <section
      id="book-appointment"
      aria-labelledby="contact-heading"
      className="border-t border-[#E2EAF4] bg-[#0B1F3A] py-16 text-white lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Guarantees & Direct Contact */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-[#93C5FD]">
                Book Your Home Visit
              </p>
              <h2
                id="contact-heading"
                className="text-balance mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
              >
                Ready for a Brighter, More Confident Smile?
              </h2>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#CBD5E1]">
                From the moment you enquire to the final smile reveal, our
                trusted UK team brings expert care and personal attention right
                to your door. Because when you smile confidently, we do too.
              </p>

              <ul className="mt-8 space-y-3.5">
                {SERVICE_PROMISES.map((promise) => (
                  <li key={promise} className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-relaxed text-[#E2E8F0] sm:text-base">
                      {promise}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 border-t border-white/15 pt-6">
              <p className="text-sm font-medium text-[#93C5FD]">
                Direct Enquiries & Official Booking
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Mail className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>

                <a
                  href={OFFICIAL_URLS.contact}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#93C5FD] transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-4"
                >
                  <span>Visit Official Contact Page</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Appointment & Callback Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E2EAF4] bg-white p-6 text-[#0B1F3A] sm:p-8">
              {submitted ? (
                <div className="py-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF2FF] text-[#0A58CA]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#0B1F3A]">
                    Enquiry Details Prepared
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
                    Thank you, {values.name}. To complete your appointment
                    request directly with our UK booking team for postcode{' '}
                    <span className="font-semibold text-[#0B1F3A]">
                      {values.postcode.toUpperCase()}
                    </span>
                    , continue to our official contact form or email us directly
                    with your details.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={OFFICIAL_URLS.contact}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#0A58CA] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#084298]"
                    >
                      <span>Complete Booking on Official Contact Form</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                        `Appointment Request - ${values.postcode.toUpperCase()}`,
                      )}&body=${encodeURIComponent(
                        `Name: ${values.name}\nMobile: ${values.mobile}\nPostcode: ${values.postcode}\nNotes: ${values.notes}`,
                      )}`}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#CBD5E1] px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:border-[#0A58CA] hover:text-[#0A58CA]"
                    >
                      Send via Email App
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 text-xs font-medium text-[#475569] underline underline-offset-4 hover:text-[#0B1F3A]"
                  >
                    Edit your enquiry details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#0B1F3A]">
                      Request Your At-Home Appointment
                    </h3>
                    <p className="mt-1 text-sm text-[#475569]">
                      Enter your postcode and contact details to check local
                      specialist availability and receive an upfront quote.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium text-[#0B1F3A]"
                      >
                        Full Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) =>
                          setValues({...values, name: e.target.value})
                        }
                        placeholder="e.g. Sarah Taylor"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#0A58CA] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-mobile"
                        className="block text-sm font-medium text-[#0B1F3A]"
                      >
                        Mobile Number (Callback)
                      </label>
                      <input
                        id="booking-mobile"
                        type="tel"
                        autoComplete="tel"
                        value={values.mobile}
                        onChange={(e) =>
                          setValues({...values, mobile: e.target.value})
                        }
                        placeholder="e.g. 07700 900123"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#0A58CA] focus:outline-none"
                      />
                      {errors.mobile && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.mobile}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-sm font-medium text-[#0B1F3A]"
                      >
                        Email Address
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) =>
                          setValues({...values, email: e.target.value})
                        }
                        placeholder="you@example.co.uk"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#0A58CA] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-postcode"
                        className="block text-sm font-medium text-[#0B1F3A]"
                      >
                        UK Postcode
                      </label>
                      <input
                        id="booking-postcode"
                        type="text"
                        autoComplete="postal-code"
                        value={values.postcode}
                        onChange={(e) =>
                          setValues({...values, postcode: e.target.value})
                        }
                        placeholder="e.g. MK9 1AA"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm uppercase text-[#0B1F3A] placeholder:normal-case placeholder:text-[#94A3B8] focus:border-[#0A58CA] focus:outline-none"
                      />
                      {errors.postcode && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.postcode}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-sm font-medium text-[#0B1F3A]"
                    >
                      Preferred Day or Questions (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={values.notes}
                      onChange={(e) =>
                        setValues({...values, notes: e.target.value})
                      }
                      placeholder="Let us know your preferred time or any questions about sensitivity or dental work."
                      className="mt-1.5 w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#94A3B8] focus:border-[#0A58CA] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="min-h-[44px] w-full rounded-lg bg-[#0A58CA] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#084298] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A58CA]"
                  >
                    Continue to Book Appointment
                  </button>

                  <p className="text-xs leading-relaxed text-[#64748B]">
                    Upfront quotes with zero hidden fees. You can also book
                    directly via our{' '}
                    <a
                      href={OFFICIAL_URLS.contact}
                      className="font-medium text-[#0A58CA] underline underline-offset-2"
                    >
                      official contact page
                    </a>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
