"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

const services = [
  { value: "", label: "Select a service..." },
  { value: "liquid-bulk", label: "Liquid Bulk Transport" },
  { value: "dry-bulk", label: "Dry Bulk Transport" },
  { value: "dump-truck", label: "Dump Truck Services" },
  { value: "snow-removal", label: "Snow Removal" },
  { value: "other", label: "Other / Multiple Services" },
];

export function ContactForm() {
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setSubmitStatus("loading");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // For demo purposes, always succeed
    console.log("Form submitted:", data);
    setSubmitStatus("success");
    reset();

    // Reset success message after 5 seconds
    setTimeout(() => setSubmitStatus("idle"), 5000);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Name & Email Row */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-navy-800 mb-2"
          >
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            {...register("name")}
            className={`w-full px-4 py-3 rounded-lg border ${
              errors.name
                ? "border-red-500 focus:border-red-500"
                : "border-steel-200 focus:border-amber-500"
            } bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-colors`}
            placeholder="John Smith"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-navy-800 mb-2"
          >
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            {...register("email")}
            className={`w-full px-4 py-3 rounded-lg border ${
              errors.email
                ? "border-red-500 focus:border-red-500"
                : "border-steel-200 focus:border-amber-500"
            } bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-colors`}
            placeholder="john@company.com"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Phone & Company Row */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-navy-800 mb-2"
          >
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            {...register("phone")}
            className="w-full px-4 py-3 rounded-lg border border-steel-200 focus:border-amber-500 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-colors"
            placeholder="(905) 555-1234"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-sm font-medium text-navy-800 mb-2"
          >
            Company Name
          </label>
          <input
            type="text"
            id="company"
            {...register("company")}
            className="w-full px-4 py-3 rounded-lg border border-steel-200 focus:border-amber-500 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-colors"
            placeholder="Your Company Inc."
          />
        </div>
      </div>

      {/* Service Selection */}
      <div>
        <label
          htmlFor="service"
          className="block text-sm font-medium text-navy-800 mb-2"
        >
          Service Interested In *
        </label>
        <select
          id="service"
          {...register("service")}
          className={`w-full px-4 py-3 rounded-lg border ${
            errors.service
              ? "border-red-500 focus:border-red-500"
              : "border-steel-200 focus:border-amber-500"
          } bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-colors`}
        >
          {services.map((service) => (
            <option key={service.value} value={service.value}>
              {service.label}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="text-red-500 text-sm mt-1">{errors.service.message}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-navy-800 mb-2"
        >
          Message *
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          className={`w-full px-4 py-3 rounded-lg border ${
            errors.message
              ? "border-red-500 focus:border-red-500"
              : "border-steel-200 focus:border-amber-500"
          } bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-colors resize-none`}
          placeholder="Tell us about your transport needs, including material type, quantities, and delivery requirements..."
        />
        {errors.message && (
          <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
        )}
      </div>

      {/* Submit Button & Status */}
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={submitStatus === "loading"}
          className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitStatus === "loading" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Message
            </>
          )}
        </button>

        <AnimatePresence>
          {submitStatus === "success" && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-green-600"
            >
              <CheckCircle className="w-5 h-5" />
              <span>Message sent successfully!</span>
            </motion.div>
          )}
          {submitStatus === "error" && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-red-600"
            >
              <AlertCircle className="w-5 h-5" />
              <span>Something went wrong. Please try again.</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-sm text-steel-400">
        * Required fields. By submitting this form, you agree to our{" "}
        <a href="/privacy" className="text-navy-800 hover:text-amber-600">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
