'use client';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Check, Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';

const contactFormSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  message: z
    .string()
    .min(10, {
      message: 'Message must be at least 10 characters.',
    })
    .max(1000, {
      message: 'Message must not exceed 1000 characters.',
    }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.success !== false) {
        setStatus('success');
        toast.success('Message sent successfully!');
        form.reset();
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
        toast.error(
          result.message ||
            result.error ||
            'Failed to send message. Please try again.',
        );
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
      toast.error('Something went wrong. Please try again later.');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const dashedLineMask = {
    maskImage:
      'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
    WebkitMaskImage:
      'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
  };

  return (
    <div
      id="contact"
      className="relative z-10 mt-0 flex w-full scroll-mt-24 flex-col"
    >
      {/* Top horizontal line */}
      <div
        className="pointer-events-none absolute top-0 right-[-100vw] left-[-100vw] h-0 border-t border-black/30 dark:border-white/[0.15]"
        style={dashedLineMask}
      />
      {/* Intersections */}
      <div className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
      <div className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />

      {/* Heading Row */}
      <div className="relative mt-1 w-full py-2">
        <h2 className="text-[18px] font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Contact
        </h2>

        {/* Horizontal line below Contact heading */}
        <div
          className="pointer-events-none absolute right-[-100vw] bottom-0 left-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15]"
          style={dashedLineMask}
        />
        {/* Intersections */}
        <div className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
        <div className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
      </div>

      {/* Contact Form Wrapper */}
      <div className="relative mx-auto flex w-full max-w-xl flex-col px-5 py-5">
        <div className="mb-5 border-l border-zinc-300 pl-3 text-left dark:border-white/20">
          <p className="text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">
            Available for full-time roles, freelance projects, collaborations,
            or just helping you build something cool. Let&apos;s build something
            together!
          </p>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-3"
            aria-label="Contact form"
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="flex w-full flex-col gap-1.5 space-y-0">
                  <FormLabel className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                    Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Joe Smith"
                      className="rounded-[5px] border-zinc-200 bg-zinc-50/70 font-mono text-sm dark:border-white/10 dark:bg-white/[0.03]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="flex w-full flex-col gap-1.5 space-y-0">
                  <FormLabel className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                    Email
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="joe@example.com"
                      type="email"
                      className="rounded-[5px] border-zinc-200 bg-zinc-50/70 font-mono text-sm dark:border-white/10 dark:bg-white/[0.03]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex w-full flex-col gap-1.5 space-y-0">
                  <FormLabel className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                    Message
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Hi, this is my message"
                      className="h-24 resize-none rounded-[5px] border-zinc-200 bg-zinc-50/70 font-mono text-sm dark:border-white/10 dark:bg-white/[0.03]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              variant="outline"
              disabled={status === 'submitting'}
              className={`mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-[5px] border-zinc-300 bg-zinc-100 text-zinc-800 shadow-none transition-all duration-300 hover:bg-zinc-200 dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-200 dark:hover:bg-white/[0.12] ${
                status === 'success'
                  ? 'bg-green-600 text-white hover:bg-green-600'
                  : status === 'error'
                    ? 'bg-red-600 text-white hover:bg-red-600'
                    : ''
              }`}
            >
              <AnimatePresence mode="wait">
                {status === 'submitting' && (
                  <motion.div
                    key="submitting"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-2"
                  >
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </motion.div>
                )}
                {status === 'success' && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <Check className="h-4 w-4" />
                    Message Sent!
                  </motion.div>
                )}
                {status === 'error' && (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <AlertCircle className="h-4 w-4" />
                    Failed to Send
                  </motion.div>
                )}
                {status === 'idle' && (
                  <motion.span
                    key="idle"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    Send message
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
