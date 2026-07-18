'use client';

import Container from '@/components/common/Container';
import SocialHoverCard from '@/components/pixel-perfect/social-hover-card';
import SoftPillButton from '@/components/pixel-perfect/soft-pill-button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ctaConfig } from '@/config/CTA';
import { socialLinks } from '@/config/Hero';
import { resumeConfig } from '@/config/Resume';
import Cal, { getCalApi } from '@calcom/embed-react';
import {
  Calendar,
  Check,
  Download,
  Eye,
  EyeOff,
  FileText,
  Mail,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';

export default function ResumeClientPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showCalPopup, setShowCalPopup] = useState(false);
  const [showPdf, setShowPdf] = useState(true);

  const email = 'hello@harshityadav.dev';

  useEffect(() => {
    const initCal = async () => {
      try {
        const calApi = await getCalApi();
        if (calApi) {
          calApi('on', {
            action: 'bookingSuccessful',
            callback: () => {
              setShowCalPopup(false);
            },
          });
        }
      } catch (error) {
        console.error('Failed to initialize Cal API:', error);
      }
    };
    initCal();
  }, []);

  const handleEmailClick = async () => {
    try {
      window.location.href = `mailto:${email}`;
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // fallback
    }
  };

  // Filter out Email from main socials list since we have a dedicated button for it
  const filteredSocials = socialLinks.filter((s) => s.name !== 'Email');

  return (
    <Container className="py-16">
      <div className="mx-auto max-w-2xl space-y-10">
        {/* Title */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Resume
          </h1>
          <p className="text-muted-foreground text-lg">
            My professional background, socials, and contact information.
          </p>
        </div>

        <div className="relative h-px w-full" aria-hidden="true">
          <div
            className="absolute inset-y-0 right-[-100vw] left-[-100vw] border-t border-black/30 dark:border-white/[0.15]"
            style={{
              maskImage:
                'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
              WebkitMaskImage:
                'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
            }}
          />
          <span className="corner-dot absolute top-0 -left-[47px] -translate-x-1/2 -translate-y-1/2" />
          <span className="corner-dot absolute top-0 -right-[47px] translate-x-1/2 -translate-y-1/2" />
        </div>

        {/* Bio Block exactly matching Portfolio B layout & styles */}
        <div className="space-y-4">
          <p className="font-sans text-[14px] leading-relaxed text-zinc-600 sm:text-[15px] dark:text-zinc-300">
            Engineer. I build, break, and ship until it works.
          </p>

          <ul className="list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-zinc-700 marker:text-zinc-700 dark:text-zinc-200 dark:marker:text-zinc-200">
            <li>Java, Spring Boot, React, Next.js.</li>
            <li>
              I fix what nobody sees, the stuff that makes it hold up under real
              use.
            </li>
            <li>
              Building{' '}
              <span className="font-semibold text-zinc-950 dark:text-white">
                ResuMate
              </span>{' '}
              now, an AI resume builder for people who deserve to sound as good
              as they are.
            </li>
          </ul>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <SoftPillButton
              onClick={() => setShowCalPopup(true)}
              variant="primary"
              className="cursor-pointer px-3.5 py-1.5 !text-[12px]"
            >
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                Book an intro call
              </div>
            </SoftPillButton>

            <SoftPillButton
              onClick={handleEmailClick}
              variant="secondary"
              className="cursor-pointer px-3.5 py-1.5 !text-[12px]"
            >
              <div className="flex items-center gap-1.5 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-green-400" />
                ) : (
                  <Mail className="h-3.5 w-3.5" />
                )}
                {copiedEmail ? 'Email Copied!' : 'Send an email'}
              </div>
            </SoftPillButton>
          </div>
        </div>

        {/* Socials section exactly matching Portfolio B */}
        <div className="space-y-3 pt-2">
          <h2 className="text-[14px] text-zinc-500">
            Here are my{' '}
            <span className="font-medium text-zinc-800 dark:text-zinc-200">
              socials
            </span>
          </h2>

          <div className="flex flex-wrap gap-1.5">
            {filteredSocials.map((social) => (
              <SocialHoverCard key={social.name} socialName={social.name}>
                <SoftPillButton
                  as="a"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  className="cursor-pointer px-3 py-1.5 !text-[12px]"
                >
                  <div className="flex items-center gap-1.5 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="size-[14px] shrink-0 transition-transform duration-150 group-hover:scale-110">
                      {social.icon}
                    </span>
                    {social.name}
                  </div>
                </SoftPillButton>
              </SocialHoverCard>
            ))}

            {/* Interactive Toggle/Action for PDF Resume */}
            <SoftPillButton
              onClick={() => setShowPdf(!showPdf)}
              variant="secondary"
              className="cursor-pointer px-3 py-1.5 !text-[12px]"
            >
              <span className="flex items-center gap-1.5 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                {showPdf ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
                {showPdf ? 'Hide PDF' : 'Show PDF'}
              </span>
            </SoftPillButton>

            <SoftPillButton
              as="a"
              href={resumeConfig.url.replace('/preview', '/view')}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              className="cursor-pointer px-3 py-1.5 !text-[12px]"
            >
              <span className="flex items-center gap-1.5 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                <Download className="h-3.5 w-3.5" />
                Download
              </span>
            </SoftPillButton>
          </div>
        </div>

        {/* PDF Resume Embed with toggle */}
        {showPdf && (
          <div className="animate-fade-in-blur space-y-4 pt-4">
            <div className="text-muted-foreground flex items-center justify-between px-1 text-xs">
              <span>PDF Viewer</span>
              <a
                href={resumeConfig.url.replace('/preview', '/view')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:underline"
              >
                Open in Google Drive <FileText className="h-3 w-3" />
              </a>
            </div>
            <div className="border-border bg-muted/20 overflow-hidden rounded-lg border">
              <iframe
                src={resumeConfig.url}
                className="min-h-[800px] w-full"
                title="Harshit Yadav Resume"
              ></iframe>
            </div>
          </div>
        )}
      </div>

      {/* Cal.com Popup Dialog */}
      <Dialog open={showCalPopup} onOpenChange={setShowCalPopup}>
        <DialogContent className="max-h-[90vh] max-w-[calc(100vw-2rem)] overflow-hidden sm:max-w-[calc(100vw-4rem)] md:max-w-4xl">
          <DialogHeader>
            <DialogTitle>Book a Meeting</DialogTitle>
            <DialogDescription>
              Schedule a time to connect and discuss opportunities
            </DialogDescription>
          </DialogHeader>

          <div className="max-h-[calc(90vh-220px)] overflow-y-auto rounded-lg">
            <Cal
              calLink={ctaConfig.calLink}
              config={{
                name: 'Portfolio Visitor',
                email: '',
                notes: 'Booked from resume page',
              }}
              className="h-[500px] w-full rounded-lg"
            />
          </div>
        </DialogContent>
      </Dialog>
    </Container>
  );
}
