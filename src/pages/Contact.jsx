import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaCommentDots } from "react-icons/fa";

const contactDetails = [
  { label: "Email", value: "mdshahjalalsojib@gmail.com", icon: FaEnvelope, href: "mailto:mdshahjalalsojib@gmail.com" },
  { label: "Phone", value: "+880 1732077391", icon: FaPhoneAlt, href: "tel:+8801732077391" },
  { label: "Location", value: "Khilkhet,Namapara,Dhaka, Bangladesh", icon: FaMapMarkerAlt },
];

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio contact from ${form.get("name")}`);
    const body = encodeURIComponent(`Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`);
    window.location.href = `mailto:mdshahjalalsojib@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="mx-auto max-w-[1340px] py-1 text-left" aria-labelledby="contact-title">
      <header className="mb-12 flex flex-col items-center gap-5 text-center">
        <h1 id="contact-title" className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
          Get In <span className="text-indigo-500">Touch</span>
        </h1>
        <div className="h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
        <p className="text-base leading-7 text-slate-400 sm:text-lg">
          Have a project in mind? Let's collaborate and build something amazing together.
        </p>
      </header>

      <div className="mx-auto grid max-w-[1340px] items-start gap-8 lg:grid-cols-[1fr_1fr] lg:gap-[60px]">
        <div className="space-y-10">
          <article className="rounded-2xl border border-slate-700/50 bg-[#0c1422] p-7 sm:p-[30px]">
            <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold text-slate-100">
              <FaCommentDots className="text-blue-500" aria-hidden="true" /> Let's Talk
            </h2>
            <ul className="space-y-5">
              {contactDetails.map(({ label, value, icon: Icon, href }) => (
                <li key={label} className="flex items-center gap-5">
                  <span className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <Icon className="text-lg" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm text-slate-400">{label}</p>
                    {href ? <a className="text-lg text-slate-100 hover:text-blue-400" href={href}>{value}</a> : <p className="text-lg text-slate-100">{value}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-slate-700/50 bg-[#0c1422] p-5 font-mono text-sm leading-7 sm:p-5">
            <p className="text-emerald-400">$ echo "message from dev"</p>
            <p className="text-slate-100">"Open to remote opportunities and collaborative projects."</p>
            <p className="mt-1 flex items-center gap-1 text-emerald-400">$ <span className="h-5 w-px animate-pulse bg-emerald-400" aria-hidden="true" /><span className="sr-only">Ready for the next command</span></p>
          </article>
        </div>

        <article className="rounded-2xl border border-slate-700/50 bg-[#0c1422] p-7 sm:p-[30px]">
          <h2 className="mb-8 text-2xl font-bold text-slate-100">Send a Message</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <label className="block text-base text-slate-100">
              Name
              <input name="name" type="text" autoComplete="name" required placeholder="Your name" className="mt-3 block h-[52px] w-full rounded-xl border border-slate-700/60 bg-[#0a1120] px-5 text-base text-slate-100 outline-none placeholder:text-slate-500 focus:border-blue-500" />
            </label>
            <label className="block text-base text-slate-100">
              Email
              <input name="email" type="email" autoComplete="email" required placeholder="your@email.com" className="mt-3 block h-[52px] w-full rounded-xl border border-slate-700/60 bg-[#0a1120] px-5 text-base text-slate-100 outline-none placeholder:text-slate-500 focus:border-blue-500" />
            </label>
            <label className="block text-base text-slate-100">
              Message
              <textarea name="message" required rows="5" placeholder="Your message..." className="mt-3 block min-h-[172px] w-full resize-y rounded-xl border border-slate-700/60 bg-[#0a1120] px-5 py-3 text-base text-slate-100 outline-none placeholder:text-slate-500 focus:border-blue-500" />
            </label>
            <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400">
              Send Message
            </button>
          </form>
        </article>
      </div>
    </section>
  );
}

export default Contact;
