import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Cpu,
  Terminal,
  GraduationCap,
  User,
  ArrowRight,
  Send,
  ExternalLink,
  ChevronDown,
  Briefcase,
  Menu,
  X,
  Home,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import profilePhotoAsset from "@/assets/me-2.jpeg.asset.json";

const contactSchema = z.object({
  name: z.string().trim().min(2, { message: "Name must be at least 2 characters" }).max(100),
  email: z.string().trim().email({ message: "Please enter a valid email" }).max(255),
  message: z.string().trim().min(10, { message: "Message must be at least 10 characters" }).max(1000),
});

type ContactForm = z.infer<typeof contactSchema>;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Amr Khaled | Portfolio" },
      { name: "description", content: "Portfolio of Amr Khaled Hesseny Mohamed — Computer & Systems Engineering student specializing in Full-Stack Web Development, Embedded Systems, and AI." },
      { property: "og:title", content: "Amr Khaled | Portfolio" },
      { property: "og:description", content: "Portfolio of Amr Khaled Hesseny Mohamed — Computer & Systems Engineering student specializing in Full-Stack Web Development, Embedded Systems, and AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navLinks = [
  { label: "Home", href: "#home", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Education", href: "#education", icon: GraduationCap },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Skills", href: "#skills", icon: Code2 },
  { label: "Projects", href: "#projects", icon: Github },
  { label: "Contact", href: "#contact", icon: Mail },
];

function scrollToSection(href: string) {
  const element = document.querySelector(href);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactForm) => {
    const subject = encodeURIComponent(`Portfolio Contact from ${data.name}`);
    const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`);
    window.location.href = `mailto:amr547976@gmail.com?subject=${subject}&body=${body}`;
    reset();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              setMobileMenuOpen(false);
            }}
            className="font-display text-xl font-bold tracking-tight text-gradient"
          >
            Amr.
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={() => scrollToSection("#contact")}
              className="hidden bg-emerald text-primary-foreground hover:bg-emerald/90 glow-emerald sm:inline-flex"
            >
              Hire Me
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileMenuOpen && (
          <div className="border-t border-border/50 bg-background/95 backdrop-blur-md md:hidden">
            <nav className="flex flex-col px-4 py-3">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <Icon className="h-4 w-4" />
                    {link.label}
                  </a>
                );
              })}
              <Button
                size="sm"
                onClick={() => {
                  scrollToSection("#contact");
                  setMobileMenuOpen(false);
                }}
                className="mt-3 w-full bg-emerald text-primary-foreground hover:bg-emerald/90 glow-emerald"
              >
                Hire Me
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,color-mix(in_oklab,var(--color-emerald)_12%,transparent),transparent_60%)]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-emerald">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
              </span>
              Available for opportunities
            </div>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Amr Khaled
              <br />
              <span className="text-gradient">Hesseny Mohamed</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
              I'm a Computer & Systems Engineering student specializing in building exceptional
              digital experiences and robust hardware control systems.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                onClick={() => scrollToSection("#contact")}
                className="bg-emerald text-primary-foreground hover:bg-emerald/90 glow-emerald group"
              >
                Hire Me
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("#contact")}
                className="border-emerald/30 text-emerald hover:bg-emerald/10 hover:text-emerald"
              >
                Let's Connect
              </Button>
            </div>
          </div>

          <div className="order-1 flex justify-center lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-full bg-emerald/20 blur-3xl" />
              <div className="relative h-64 w-64 sm:h-80 sm:w-80 md:h-96 md:w-96">
                <div className="absolute inset-0 rounded-full ring-emerald" />
                <img
                  src={profilePhotoAsset.url}
                  alt="Amr Khaled Hesseny Mohamed"
                  className="h-full w-full rounded-full object-cover"
                  width={1024}
                  height={1024}
                />
              </div>
            </div>
          </div>
        </div>

        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("#about");
          }}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-emerald"
          aria-label="Scroll to about section"
        >
          <span className="hidden sm:inline">Scroll down</span>
          <ChevronDown className="animate-bounce" />
        </a>
      </section>

      {/* About */}
      <section id="about" className="section-padding border-t border-border px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
              <User className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">About Me</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:p-10">
              <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
                A passionate Computer and Systems Engineering student specializing in Full-Stack Web
                Development, Embedded Systems, and AI. I love bridging the gap between hardware and
                software—from low-level microcontroller programming and IC design to building
                modern, responsive web applications. I am always eager to learn and tackle complex
                engineering problems.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-surface p-6 card-hover">
                <h3 className="font-display text-4xl font-bold text-emerald">Full-Stack</h3>
                <p className="mt-2 text-muted-foreground">Web & Software Development</p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-6 card-hover">
                <h3 className="font-display text-4xl font-bold text-emerald">Embedded</h3>
                <p className="mt-2 text-muted-foreground">Systems & Hardware Control</p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-6 card-hover sm:col-span-2">
                <h3 className="font-display text-4xl font-bold text-emerald">AI-Driven</h3>
                <p className="mt-2 text-muted-foreground">Problem solving & continuous learning</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="section-padding border-t border-border px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Education</h2>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-8 sm:p-10 lg:p-12">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold sm:text-3xl">B.Sc. Computer & Systems Engineering</h3>
                <p className="mt-2 text-lg text-emerald">Zagazig University</p>
                <p className="mt-1 text-muted-foreground">Focusing on software architecture, embedded systems, and control algorithms.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="rounded-xl border border-emerald/30 bg-emerald/10 px-5 py-3 text-center">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Date</p>
                  <p className="font-display text-xl font-bold text-emerald">2022 - 2027</p>
                </div>
                <div className="rounded-xl border border-emerald/30 bg-emerald/10 px-5 py-3 text-center">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Grade</p>
                  <p className="font-display text-2xl font-bold text-emerald">Excellent</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="section-padding border-t border-border px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
              <Briefcase className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Experience</h2>
          </div>
          <div className="relative max-w-3xl">
            <div className="absolute left-4 top-0 h-full w-px bg-emerald/30 md:left-6" />
            {experience.map((role) => (
              <div key={role.title} className="relative mb-10 pl-12 md:pl-16">
                <div className="absolute left-4 top-1.5 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-emerald ring-4 ring-background md:left-6" />
                <div className="rounded-2xl border border-border bg-surface p-6 card-hover">
                  <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold sm:text-2xl">{role.title}</h3>
                      <p className="text-lg text-emerald">{role.company}</p>
                    </div>
                    <span className="inline-flex w-fit items-center rounded-xl border border-emerald/30 bg-emerald/10 px-4 py-2 text-sm font-semibold text-emerald">
                      {role.date}
                    </span>
                  </div>
                  <p className="leading-relaxed text-muted-foreground">{role.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section-padding border-t border-border px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
              <Code2 className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Skills</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <SkillCard
              icon={<Code2 className="h-6 w-6" />}
              title="Web & Software"
              skills={["React", "JavaScript", "PHP Laravel", "HTML", "CSS", "Bootstrap", "MySQL", "Java / JavaFX"]}
            />
            <SkillCard
              icon={<Cpu className="h-6 w-6" />}
              title="Hardware & Systems"
              skills={["Arduino", "VHDL", "C / C++", "Embedded Systems", "PID Control"]}
            />
            <SkillCard
              icon={<Terminal className="h-6 w-6" />}
              title="Programming & Tools"
              skills={["Linux CLI", "Git", "GitHub"]}
            />
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section-padding border-t border-border px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
              <Github className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Projects</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ProjectCard
              title="React Project"
              description="A modern React application showcasing component-based architecture, hooks, and responsive UI design."
              link="https://github.com/amr547976-pixel/React-Project.git"
            />
            <ProjectCard
              title="CSE321 (Embedded Control Systems)"
              description="Embedded control systems coursework covering microcontrollers, PID control, and real-time hardware interfaces."
              link="https://github.com/amr547976-pixel/CSE321.git"
            />
            <ProjectCard
              title="Database Lab"
              description="Database lab exercises demonstrating SQL design, normalization, and relational data management with MySQL."
              link="https://github.com/amr547976-pixel/database-lab.git"
            />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section-padding border-t border-border px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Contact</h2>
          </div>
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold">Send a message</h3>
              <p className="mt-2 text-muted-foreground">
                Have a project in mind or want to collaborate? Drop me a message and I'll get back to you.
              </p>
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    {...register("name")}
                    className="mt-1.5 border-border bg-background focus-visible:ring-emerald"
                  />
                  {errors.name && <p className="mt-1 text-sm text-destructive">{errors.name.message}</p>}
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    {...register("email")}
                    className="mt-1.5 border-border bg-background focus-visible:ring-emerald"
                  />
                  {errors.email && <p className="mt-1 text-sm text-destructive">{errors.email.message}</p>}
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your project..."
                    rows={5}
                    {...register("message")}
                    className="mt-1.5 border-border bg-background focus-visible:ring-emerald"
                  />
                  {errors.message && <p className="mt-1 text-sm text-destructive">{errors.message.message}</p>}
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald text-primary-foreground hover:bg-emerald/90 glow-emerald"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold">Let's connect</h3>
              <p className="mt-2 text-muted-foreground">
                Prefer direct contact? Reach out through any of these channels.
              </p>
              <div className="mt-8 space-y-4">
                <ContactLink
                  icon={<Mail className="h-5 w-5" />}
                  label="Email"
                  value="amr547976@gmail.com"
                  href="mailto:amr547976@gmail.com"
                />
                <ContactLink
                  icon={<Linkedin className="h-5 w-5" />}
                  label="LinkedIn"
                  value="amr-khaled-750600371"
                  href="https://www.linkedin.com/in/amr-khaled-750600371"
                />
                <ContactLink
                  icon={<Github className="h-5 w-5" />}
                  label="GitHub"
                  value="amr547976-pixel"
                  href="https://github.com/amr547976-pixel"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Amr Khaled Hesseny Mohamed. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/amr547976-pixel"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-emerald"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/amr-khaled-750600371"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-emerald"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:amr547976@gmail.com"
              className="text-muted-foreground transition-colors hover:text-emerald"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

const experience = [
  {
    title: "Field Trainee",
    company: "Canal Company for Electricity Distribution",
    date: "Aug 2025 - Sep 2025",
    description:
      "Gained hands-on experience in electrical grid management, distribution system control, and applied theoretical engineering concepts in the field.",
  },
  {
    title: "Summer Trainee",
    company: "Information Technology Institute (ITI)",
    date: "July 2026 - Aug 2026",
    description:
      "Gained hands-on experience in building interactive, single-page web applications using React, focusing on component-based architecture, hooks, and modern frontend practices.",
  },
];

function SkillCard({
  icon,
  title,
  skills,
}: {
  icon: React.ReactNode;
  title: string;
  skills: string[];
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 card-hover">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
        {icon}
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-border bg-background px-3 py-1 text-sm font-medium text-foreground/80 transition-colors hover:border-emerald/50 hover:text-emerald"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ title, description, link }: { title: string; description: string; link: string }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-2xl border border-border bg-surface p-6 card-hover"
    >
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
          <Github className="h-6 w-6" />
        </div>
        <ExternalLink className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-emerald" />
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
      <p className="mt-2 flex-grow text-sm leading-relaxed text-muted-foreground">{description}</p>
      <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-emerald">
        View repository
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </div>
    </a>
  );
}

function ContactLink({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group flex items-center gap-4 rounded-xl border border-border bg-background p-4 transition-colors hover:border-emerald/50 hover:bg-emerald/5"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald/10 text-emerald transition-colors group-hover:bg-emerald group-hover:text-primary-foreground">
        {icon}
      </div>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-medium text-foreground transition-colors group-hover:text-emerald">{value}</p>
      </div>
    </a>
  );
}
