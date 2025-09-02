"use client";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Form";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen">
      {/* Global Navbar in layout */}
      <section className="max-w-xl mx-auto py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Contact Handyflows</h1>
        <p className="text-lg md:text-xl text-gray-500 dark:text-gray-300 mb-8">
          Have questions or want to book a free consultation? Fill out the form below and we’ll get back to you soon!
        </p>
        {!submitted ? (
          <form className="card-glass glow-border rounded-2xl p-8 text-left flex flex-col gap-4" onSubmit={e => {e.preventDefault(); setSubmitted(true);}}>
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required placeholder="Jane Doe" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required placeholder="you@company.com" />
            </div>
            <div>
              <Label htmlFor="businessType">Business Type</Label>
              <Input id="businessType" name="businessType" required placeholder="e.g., Landscaping, Accounting" />
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" required rows={4} placeholder="How can we help?" />
            </div>
            <Button type="submit" className="mt-2 self-center">Send Message</Button>
          </form>
        ) : (
          <div className="card-glass rounded-2xl p-8">
            <h2 className="text-2xl font-semibold mb-2">Thank you!</h2>
            <p className="text-gray-600 dark:text-gray-300">We’ve received your message and will be in touch soon.</p>
          </div>
        )}
        <div className="mt-10">
          <iframe src="https://calendly.com/" title="Book a Call" className="w-full h-96 rounded-xl border-none card-glass" />
        </div>
      </section>
    </main>
  );
}
