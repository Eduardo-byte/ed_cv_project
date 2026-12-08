import { CheckCircle2, Clock, Mail, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ContactForm } from '@/components/portfolio/ContactForm';
import { SocialLinks } from '@/components/portfolio/SocialLinks';
import { PROFILE_INFO, SOCIAL_PROFILES } from '@/types/portfolio.type';

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#0B1120]/60 px-4 py-16 sm:px-6 md:py-24"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="space-y-2.5">
          <Badge variant="success">Direct Line</Badge>
          <h2
            id="contact-heading"
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Get In Touch
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Have a project in mind or want to talk through an engineering role? Send a message
            below or reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <div
              aria-hidden="true"
              className="h-1 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
            />
            <CardHeader>
              <CardTitle id="contact-form-heading">Send a Message</CardTitle>
              <CardDescription>
                Messages go straight to my inbox. Fill in your details and I will reply promptly.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <ContactForm />
            </CardContent>
          </Card>

          <div className="space-y-6 lg:col-span-5">
            <Card>
              <CardHeader>
                <CardTitle>Connect Directly</CardTitle>
                <CardDescription>
                  Prefer email or social links? Find me on any of these platforms.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <SocialLinks layout="vertical" showLabels />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-6 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                    <MapPin size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Location</p>
                    <p className="font-medium text-white">{PROFILE_INFO.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 text-indigo-300">
                    <Mail size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Email</p>
                    <a
                      href={SOCIAL_PROFILES.emailHref}
                      className="font-medium text-cyan-300 underline decoration-cyan-400/50 underline-offset-4 transition-colors hover:text-cyan-200"
                    >
                      {PROFILE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/15 text-amber-300">
                    <Clock size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Availability</p>
                    <p className="leading-relaxed text-slate-300">{PROFILE_INFO.availabilityNote}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-semibold text-emerald-200">
                  <CheckCircle2 size={15} className="shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>Open to Remote &amp; Contract Engineering</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
