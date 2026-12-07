"use client";

import { useForm, ValidationError } from "@formspree/react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const inputClass =
  "w-full rounded-lg border bg-background px-4 py-2.5 outline-none transition-shadow focus:ring-2 focus:ring-primary/40";

export function ContactForm() {
  const [state, handleSubmit] = useForm("xpwzklob");
  const { t } = useLanguage();
  const f = t.contact.form;

  if (state.succeeded) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center rounded-lg bg-primary/10 p-8 text-center"
      >
        <CheckCircle2 className="h-10 w-10 text-primary mb-3" />
        <h4 className="text-xl font-semibold mb-2">{f.successTitle}</h4>
        <p className="text-muted-foreground">{f.successText}</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            {f.name}
          </label>
          <input type="text" id="name" name="name" required className={inputClass} />
          <ValidationError prefix={f.name} field="name" errors={state.errors} className="mt-1 text-sm text-destructive" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            {f.email}
          </label>
          <input type="email" id="email" name="email" required className={inputClass} />
          <ValidationError prefix={f.email} field="email" errors={state.errors} className="mt-1 text-sm text-destructive" />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2">
          {f.message}
        </label>
        <textarea id="message" name="message" required rows={6} className={`${inputClass} resize-none`} />
        <ValidationError prefix={f.message} field="message" errors={state.errors} className="mt-1 text-sm text-destructive" />
      </div>

      <button
        type="submit"
        disabled={state.submitting}
        className="inline-flex w-full items-center justify-center rounded-lg bg-primary py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {state.submitting ? (
          <>
            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
            {f.sending}
          </>
        ) : (
          <>
            <Send className="h-4 w-4 mr-2" />
            {f.submit}
          </>
        )}
      </button>
    </form>
  );
}
