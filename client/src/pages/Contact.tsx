import { MessageCircle, Mail, Phone } from "lucide-react";

export default function Contact() {

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        alert("Thank you. Your request has been sent successfully.");

        setTimeout(() => {
          window.location.href = "/";
        }, 1500);

        form.reset();
      } else {
        alert("An error occurred. Please try again.");
      }
    } catch (error) {
      alert("An error occurred. Please try again.");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-serif-display font-bold mb-6 text-foreground">
            Get in Touch
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Ready to partner with Soraya’z Cosmetics?  
            Please complete the form below and our team will contact you.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">

          {/* Contact cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="border border-border rounded-lg p-6 text-center">
              <Mail className="w-8 h-8 text-accent mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Email</h3>
              <a
                href="mailto:sales@sorayazcosmetics.com"
                className="text-accent hover:underline"
              >
                sales@sorayazcosmetics.com
              </a>
            </div>

            <div className="border border-border rounded-lg p-6 text-center">
              <MessageCircle className="w-8 h-8 text-accent mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">WhatsApp</h3>
              <a
                href="https://wa.me/212677092060"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                +212 677 092 060
              </a>
            </div>

            <div className="border border-border rounded-lg p-6 text-center">
              <Phone className="w-8 h-8 text-accent mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Business Hours</h3>
              <p className="text-muted-foreground">
                Monday – Friday<br />
                9:00 – 18:00 (GMT)
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="max-w-2xl mx-auto bg-card border border-border rounded-lg p-8">
            <h2 className="text-3xl font-serif-display font-bold mb-8">
              Business Inquiry
            </h2>

            <form
  action="https://formsubmit.co/sales@sorayazcosmetics.com"
  method="POST"
  className="space-y-6"
>
  <input type="hidden" name="_captcha" value="false" />
  <input type="hidden" name="_template" value="table" />
  <input
    type="hidden"
    name="_next"
    value="https://sorayazcosmetics.com/?success=true"
  />

              <input type="hidden" name="_subject" value="New B2B Contact Request" />

              <div>
                <label className="block mb-2 font-semibold">Company Name *</label>
                <input
                  type="text"
                  name="company"
                  required
                  className="w-full border border-border rounded-lg px-4 py-2"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-semibold">First Name *</label>
                  <input
                    type="text"
                    name="first_name"
                    required
                    className="w-full border border-border rounded-lg px-4 py-2"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-semibold">Last Name *</label>
                  <input
                    type="text"
                    name="last_name"
                    required
                    className="w-full border border-border rounded-lg px-4 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 font-semibold">Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full border border-border rounded-lg px-4 py-2"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block mb-2 font-semibold">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  placeholder="Your phone / WhatsApp number"
                  className="w-full border border-border rounded-lg px-4 py-2"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Country *</label>
                <input
                  type="text"
                  name="country"
                  required
                  className="w-full border border-border rounded-lg px-4 py-2"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Partnership Type *</label>
                <select
                  name="partnership_type"
                  required
                  className="w-full border border-border rounded-lg px-4 py-2"
                >
                  <option value="">Select</option>
                  <option value="Distributor">Distributor</option>
                  <option value="Retailer">Retailer</option>
                  <option value="Spa / Hammam">Spa / Hammam</option>
                  <option value="Private Label">Private Label</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 font-semibold">Message *</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  className="w-full border border-border rounded-lg px-4 py-2"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent text-accent-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Send Request
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
