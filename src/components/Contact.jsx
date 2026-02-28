"use client";
import { useState } from "react";
import {
  Send,
  Mail,
  MessageSquare,
  User,
  CheckCircle,
  Phone,
  MapPin,
  Clock,
  Leaf,
  Users,
  GraduationCap,
} from "lucide-react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      setSubmitted(true);
      e.target.reset();
      // Reset after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }
    setLoading(false);
  }

  return (
    <section
      className="py-24 bg-gradient-to-b from-white via-slate-50 to-white"
      id="contact"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Let's Help Your{" "}
            <span className="text-green-600">Botanical Journey</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Questions about plant identification feature? Need academic access?
            Want to collaborate? Our team and AI experts is here to support your
            research and learning.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left: Contact Info & FAQ */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Cards */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6">
                Contact Information
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="p-3 bg-green-50 rounded-xl text-green-600 group-hover:bg-green-100 transition">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 mb-1">
                      Email Support
                    </p>
                    <a
                      href="mailto:teamdevance@gmail.com"
                      className="text-green-600 hover:text-green-700 font-medium"
                    >
                      teamdevance@gmail.com
                    </a>
                    <p className="text-xs text-slate-500 mt-1">
                      For general inquiries & support
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 mb-1">
                      Response Time
                    </p>
                    <p className="text-slate-600 text-sm">Within 24-48 hours</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Monday - Saturday, 9 AM - 6 PM IST
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-purple-50 rounded-xl text-purple-600">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 mb-1">
                      Location
                    </p>
                    <p className="text-slate-600 text-sm">
                      Supporting researchers worldwide
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Remote-first botanical AI team
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Who Should Contact */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Who Should Contact Us?
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <GraduationCap className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">
                      BSc Botany Students
                    </p>
                    <p className="text-xs text-slate-600">
                      Help with plant identification, study tips, feature
                      requests
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">
                      Professors & Educators
                    </p>
                    <p className="text-xs text-slate-600">
                      University partnerships, bulk access, teaching resources
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Leaf className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">
                      Field Researchers
                    </p>
                    <p className="text-xs text-slate-600">
                      Collaboration opportunities, API access, data partnerships
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Enhanced Form */}
          <div className="lg:col-span-3">
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border-2 border-slate-100 relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-green-50 to-transparent rounded-full -translate-y-32 translate-x-32 opacity-50"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-blue-50 to-transparent rounded-full translate-y-24 -translate-x-24 opacity-50"></div>

              {submitted ? (
                <div className="text-center py-12 animate-in zoom-in duration-500 relative z-10">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                    <CheckCircle className="w-12 h-12 text-green-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-3">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-slate-600 text-lg mb-2">
                    Thank you for reaching out to PhytoAI
                  </p>
                  <p className="text-slate-500 text-sm mb-6">
                    Our botanical team will respond to{" "}
                    <span className="font-semibold">teamdevance@gmail.com</span>{" "}
                    within 24-48 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 text-green-600 font-bold hover:text-green-700 hover:gap-3 transition-all"
                  >
                    Send another message
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="relative z-10">
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      Send Us a Message
                    </h3>
                    <p className="text-slate-600">
                      Fill out the form below and we'll get back to you as soon
                      as possible
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-1">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                          <input
                            required
                            name="name"
                            type="text"
                            placeholder="Dr. Priya Sharma"
                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all hover:border-slate-300"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-1">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                          <input
                            required
                            name="email"
                            type="email"
                            placeholder="priya@university.edu"
                            className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all hover:border-slate-300"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-1">
                        Subject <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                        <input
                          required
                          name="subject"
                          type="text"
                          placeholder="e.g., University Access Request for BSc Botany Class"
                          className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all hover:border-slate-300"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-1">
                        Your Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        required
                        name="message"
                        rows="5"
                        placeholder="Tell us about your inquiry - whether it's help with plant identification, partnership opportunities, or feature suggestions. Please include relevant details like your institution name, student/researcher status, or specific plants you're working with."
                        className="w-full p-4 bg-slate-50 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all resize-none hover:border-slate-300"
                      ></textarea>
                      <p className="text-xs text-slate-500 ml-1">
                        Minimum 20 characters
                      </p>
                    </div>

                    {/* User Type Selection */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">
                        I am a...
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        <label className="relative cursor-pointer">
                          <input
                            type="radio"
                            name="userType"
                            value="student"
                            className="peer sr-only"
                          />
                          <div className="px-4 py-3 border-2 border-slate-200 rounded-lg text-center text-sm font-medium text-slate-600 peer-checked:border-green-500 peer-checked:bg-green-50 peer-checked:text-green-700 hover:border-slate-300 transition">
                            Student
                          </div>
                        </label>
                        <label className="relative cursor-pointer">
                          <input
                            type="radio"
                            name="userType"
                            value="professor"
                            className="peer sr-only"
                          />
                          <div className="px-4 py-3 border-2 border-slate-200 rounded-lg text-center text-sm font-medium text-slate-600 peer-checked:border-green-500 peer-checked:bg-green-50 peer-checked:text-green-700 hover:border-slate-300 transition">
                            Professor
                          </div>
                        </label>
                        <label className="relative cursor-pointer">
                          <input
                            type="radio"
                            name="userType"
                            value="researcher"
                            className="peer sr-only"
                          />
                          <div className="px-4 py-3 border-2 border-slate-200 rounded-lg text-center text-sm font-medium text-slate-600 peer-checked:border-green-500 peer-checked:bg-green-50 peer-checked:text-green-700 hover:border-slate-300 transition">
                            Researcher
                          </div>
                        </label>
                      </div>
                    </div>

                    <button
                      disabled={loading}
                      type="submit"
                      className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl hover:shadow-green-200 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message to PhytoAI Team
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </button>

                    <p className="text-xs text-center text-slate-500">
                      By submitting this form, you agree to receive responses
                      from PhytoAI team at{" "}
                      <span className="font-semibold">
                        teamdevance@gmail.com
                      </span>
                    </p>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            Prefer Immediate Assistance?
          </h3>
          <p className="text-green-50 mb-6 max-w-2xl mx-auto">
            For urgent queries or technical support, email us directly at{" "}
            <a
              href="mailto:teamdevance@gmail.com"
              className="font-bold underline hover:text-white"
            >
              teamdevance@gmail.com
            </a>
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:teamdevance@gmail.com?subject=PhytoAI Support Request"
              className="inline-flex items-center gap-2 bg-white text-green-600 px-6 py-3 rounded-xl font-bold hover:bg-green-50 transition shadow-lg"
            >
              <Mail className="w-5 h-5" />
              Email Support
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
