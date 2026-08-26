import { useRef, useState } from 'react';
import emailjs from 'emailjs-com';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const sendEmail = (e) => {
    e.preventDefault();

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY).then(
      () => {
        setStatus('success');
        form.current.reset();
      },
      () => {
        setStatus('error');
      }
    );
  };

  return (
    <div id="contact" className="bg-navy scroll-mt-20 py-16 px-4">
      <div className="flex flex-col items-center">
        <h2 className="text-white text-3xl font-bold mb-2 text-center">Contact Me</h2>
        <p className="text-muted text-sm sm:text-base mb-8 text-center">
          Have a project in mind or a question? Send a message below.
        </p>

        <div className="bg-navy-light w-full max-w-3xl mx-auto rounded-lg p-6 sm:p-8 shadow-card border border-white/5">
          <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <input
                type="text"
                name="first_name"
                placeholder="First Name"
                required
                className="w-full py-2 px-1 text-sm text-white bg-transparent border-b-2 border-white/20 focus:outline-none focus:border-accent transition-colors"
              />
              <input
                type="text"
                name="last_name"
                placeholder="Last Name"
                required
                className="w-full py-2 px-1 text-sm text-white bg-transparent border-b-2 border-white/20 focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full py-2 px-1 text-sm text-white bg-transparent border-b-2 border-white/20 focus:outline-none focus:border-accent transition-colors"
            />

            <textarea
              name="message"
              placeholder="Write your message"
              className="w-full h-40 p-4 text-sm text-white bg-white/5 rounded-md border border-white/20 focus:outline-none focus:ring-2 focus:ring-accent resize-none transition"
              rows={6}
              required
            ></textarea>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="bg-accent text-navy px-6 py-3 mt-2 rounded-md font-semibold hover:bg-accent-dark transition duration-300 w-full sm:w-auto self-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? 'Sending…' : 'Send'}
            </button>

            {status === 'success' && (
              <p role="status" className="text-accent text-sm text-center font-semibold">
                Message sent successfully — thank you for reaching out!
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="text-red-400 text-sm text-center font-semibold">
                Something went wrong. Please try again, or email directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
