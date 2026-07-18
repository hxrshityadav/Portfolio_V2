import Container from '@/components/common/Container';
import { devices, software, webExtensions } from '@/config/Gears';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { Link2 } from 'lucide-react';
import { Metadata } from 'next';
import { Link } from 'next-view-transitions';
import React from 'react';

export const metadata: Metadata = {
  ...getMetadata('/gears'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const dashedLineStyle = {
  backgroundImage:
    'repeating-linear-gradient(to right, currentColor 0, currentColor 1px, transparent 1px, transparent 6px)',
};

function DashedLine({ className = '' }: { className?: string }) {
  return (
    <div
      className={`h-px text-black/30 dark:text-white/[0.15] ${className}`}
      style={dashedLineStyle}
    />
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  const fullBleedStyle = {
    ...dashedLineStyle,
    left: 'calc(50% - 50vw)',
    width: '100vw',
  };

  return (
    <div className="relative py-3">
      <div
        className="absolute top-0 h-px text-black/30 dark:text-white/[0.15]"
        style={fullBleedStyle}
      />
      <span className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
      <span className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />
      <div className="relative flex items-center gap-4 px-4">{children}</div>
      <div
        className="absolute bottom-0 h-px text-black/30 dark:text-white/[0.15]"
        style={fullBleedStyle}
      />
      <span className="corner-dot bottom-0 -left-4 -translate-x-1/2 translate-y-1/2" />
      <span className="corner-dot -right-4 bottom-0 translate-x-1/2 translate-y-1/2" />
    </div>
  );
}

function GearRow({
  children,
  leading,
}: {
  children: React.ReactNode;
  leading: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 px-4 py-2.5">
      {leading}
      {children}
    </div>
  );
}

export default function GearsPage() {
  return (
    <Container className="pt-[58px] pb-0">
      <div>
        <div className="space-y-3 px-4 py-2 text-center">
          <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
            Gears
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg">
            My gears and tools i use to get my work done.
          </p>
        </div>
        <div className="relative h-px">
          <div
            className="absolute top-0 h-px w-screen text-black/30 dark:text-white/[0.15]"
            style={{ ...dashedLineStyle, left: 'calc(50% - 50vw)' }}
          />
          <span className="corner-dot top-0 -left-4 -translate-x-1/2 -translate-y-1/2" />
          <span className="corner-dot top-0 -right-4 translate-x-1/2 -translate-y-1/2" />
        </div>

        <section>
          <SectionHeading>
            <h2 className="text-2xl font-semibold">Devices</h2>
          </SectionHeading>
          <div className="py-2">
            {devices.map((device) => (
              <GearRow
                key={device.name}
                leading={
                  <div className="bg-muted flex items-center justify-center rounded-md border border-black/10 p-2 text-[#736F70] dark:border-white/10">
                    {device.icon}
                  </div>
                }
              >
                <h3 className="text-secondary flex items-center gap-1 text-sm">
                  {device.href ? (
                    <Link
                      target="_blank"
                      href={device.href}
                      className="flex items-center gap-1 hover:underline"
                    >
                      {device.name}
                      <Link2 className="text-muted-foreground size-3.5" />
                    </Link>
                  ) : (
                    device.name
                  )}
                </h3>
              </GearRow>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading>
            <h2 className="text-2xl font-semibold">Web Extensions</h2>
          </SectionHeading>
          <div className="py-2">
            {webExtensions.map((extension, index) => (
              <GearRow
                key={extension.name}
                leading={
                  <div className="bg-muted flex items-center justify-center rounded-md border border-black/10 px-2 py-1 text-[#736F70] dark:border-white/10">
                    <span className="text-secondary text-sm">{index + 1}</span>
                  </div>
                }
              >
                <h3 className="text-secondary flex items-center gap-1 text-sm">
                  <Link target="_blank" href={extension.href}>
                    {extension.name}
                  </Link>
                  <Link2 className="text-muted-foreground size-3.5" />
                </h3>
              </GearRow>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading>
            <h2 className="text-2xl font-semibold">Software</h2>
          </SectionHeading>
          <div className="py-2">
            {software.map((app, index) => (
              <GearRow
                key={app.name}
                leading={
                  <div className="bg-muted flex items-center justify-center rounded-md border border-black/10 px-2 py-1 text-[#736F70] dark:border-white/10">
                    <span className="text-secondary text-sm">{index + 1}</span>
                  </div>
                }
              >
                <h3 className="text-secondary flex items-center gap-1 text-sm">
                  <Link target="_blank" href={app.href}>
                    {app.name}
                  </Link>
                  <Link2 className="text-muted-foreground size-3.5" />
                </h3>
              </GearRow>
            ))}
          </div>
        </section>
      </div>
    </Container>
  );
}
