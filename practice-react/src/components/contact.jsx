import "../App.css";
import React from "react";
import { useForm, ValidationError } from "@formspree/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPaperPlane, faPhone } from "@fortawesome/free-solid-svg-icons";

const ContactForm = () => {
  const [state, handleSubmit] = useForm("meogblby");

  return (
    <section className="contact-section-standard w-full px-4 py-12 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-5xl">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Let&apos;s talk about your next project.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-slate-600">
            Send a message and I&apos;ll get back to you as soon as possible.
          </p>
        </div>

        <div className="contact-shell rounded-2xl border border-slate-200 bg-white shadow-lg">
          <aside className="contact-panel px-8 py-10 text-white">
            <h3 className="text-2xl font-bold">Get in touch</h3>
            <p className="mt-3 text-sm leading-6 text-indigo-100">
              Reach me directly by phone or email.
            </p>

            <div className="mt-8 space-y-4">
              <a href="tel:+8801533985291" className="contact-info-row">
                <span className="contact-icon-wrap">
                  <FontAwesomeIcon icon={faPhone} />
                </span>
                <span>
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+8801533985291</span>
                </span>
              </a>

              <a href="mailto:kawsar.arafat190@gmail.com" className="contact-info-row">
                <span className="contact-icon-wrap">
                  <FontAwesomeIcon icon={faEnvelope} />
                </span>
                <span>
                  <span className="contact-label">Email</span>
                  <span className="contact-value">kawsar.arafat190@gmail.com</span>
                </span>
              </a>
            </div>
          </aside>

          <form onSubmit={handleSubmit} className="contact-form flex flex-col gap-5 px-8 py-10 sm:px-10 md:px-12" autoComplete="off">
            {state.succeeded ? (
              <div className="flex min-h-[320px] items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50 px-6 text-center text-lg font-medium text-emerald-700">
                Message sent successfully!
              </div>
            ) : (
              <>
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    className="contact-input w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                    required
                  />
                  <ValidationError prefix="Name" field="name" errors={state.errors} />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    className="contact-input w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                    required
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-700">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Enter your message"
                    rows={6}
                    className="contact-input w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                    required
                  ></textarea>
                  <ValidationError prefix="Message" field="message" errors={state.errors} />
                </div>

                <button
                  type="submit"
                  disabled={state.submitting}
                  className="contact-submit inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <FontAwesomeIcon icon={faPaperPlane} />
                  {state.submitting ? "Sending..." : "Submit"}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;






//----not responsive code----
// import "../App.css";
// import React from "react";
// import { useForm, ValidationError } from "@formspree/react";

// const ContactForm = () => {
//   const [state, handleSubmit] = useForm("meogblby");

//   return (
//     <>
//       <b>Contact~</b><br /> <br />
//       <section className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
//         <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden">
//           {/* Contact Info */}
//           <div className="bg-indigo-800 text-white flex flex-col justify-center items-center p-10 md:w-1/3">
//             <h4 className="uppercase tracking-widest text-indigo-200 mb-2">- Contact</h4>
//             <h2 className="text-2xl font-bold mb-6">Feel Free To Reach Out!</h2>
//             <div className="space-y-4 text-lg">
//               <p className="flex items-center gap-3">
//                 <i className="fa-brands fa-whatsapp text-2xl"></i>
//                 <span>+8801533985291</span>
//               </p>
//               <p className="flex items-center gap-3">
//                 <i className="fa-solid fa-envelope text-2xl"></i>
//                 <span>kawsar.arafat190@gmail.com</span>
//               </p>
//             </div>
//           </div>

//           {/* Contact Form */}
//           <form
//             onSubmit={handleSubmit}
//             className="flex-1 p-10 flex flex-col gap-4 bg-white"
//             autoComplete="off"
//           >
//             {state.succeeded ? (
//               <div className="text-center text-green-600 font-semibold text-lg">
//                 Message sent successfully!
//               </div>
//             ) : (
//               <>
//                 <label htmlFor="name" className="text-indigo-900 font-semibold">
//                   Name
//                 </label>
//                 <input
//                   type="text"
//                   id="name"
//                   name="name"
//                   placeholder="Enter your name"
//                   className="border border-indigo-200 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
//                   required
//                 />
//                 <ValidationError prefix="Name" field="name" errors={state.errors} />

//                 <label htmlFor="email" className="text-indigo-900 font-semibold">
//                   Email
//                 </label>
//                 <input
//                   type="email"
//                   id="email"
//                   name="email"
//                   placeholder="Enter your email"
//                   className="border border-indigo-200 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
//                   required
//                 />
//                 <ValidationError prefix="Email" field="email" errors={state.errors} />

//                 <label htmlFor="message" className="text-indigo-900 font-semibold">
//                   Message
//                 </label>
//                 <textarea
//                   id="message"
//                   name="message"
//                   placeholder="Enter your message"
//                   rows={5}
//                   className="border border-indigo-200 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
//                   required
//                 ></textarea>
//                 <ValidationError prefix="Message" field="message" errors={state.errors} />

//                 <button
//                   type="submit"
//                   disabled={state.submitting}
//                   className="mt-4 bg-indigo-700 hover:bg-indigo-900 text-white font-bold py-2 rounded transition-all duration-200 shadow"
//                 >
//                   {state.submitting ? "Sending..." : "Submit"}
//                 </button>
//               </>
//             )}
//           </form>
//         </div>
//       </section>
//     </>
//   );
// };

// export default ContactForm;
