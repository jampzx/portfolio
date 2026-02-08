"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, GraduationCap, Download, Mail, Phone } from "lucide-react";
import { personalInfo, education } from "@/lib/data";
import { SectionHeader, FadeInUp, Card } from "@/components/ui";

export function About() {
  const stats = [
    { label: "Years Experience", value: `${personalInfo.yearsOfExperience}+` },
    { label: "Projects Completed", value: "20+" },
    { label: "Companies Worked", value: "4" },
  ];

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader title="About Me" subtitle="Get to know me better" />

        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left: Photo/Avatar Area */}
          <FadeInUp>
            <div className="relative space-y-6">
              {/* Decorative Elements */}
              <div className="absolute -inset-4 bg-linear-to-r from-primary/20 to-accent/20 rounded-3xl blur-2xl opacity-50" />

              <Card className="relative overflow-hidden">
                {/* Profile Image Section */}
                <div className="bg-linear-to-br from-primary/10 to-accent/10 rounded-2xl flex flex-col items-center justify-center p-8 pb-6">
                  <div className="relative w-40 h-40 rounded-full overflow-hidden ring-4 ring-primary/20 shadow-2xl mb-4">
                    <Image
                      src="/profile.JPEG"
                      alt={personalInfo.name}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  <h3 className="text-xl font-bold text-foreground text-center">
                    {personalInfo.name}
                  </h3>
                  <p className="text-sm text-muted-foreground text-center mt-1">
                    {personalInfo.title}
                  </p>
                </div>

                {/* Info Cards */}
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-muted-foreground text-sm">
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    <span>{personalInfo.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground text-sm">
                    <Mail className="w-4 h-4 text-primary shrink-0" />
                    <span className="truncate">{personalInfo.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground text-sm">
                    <Phone className="w-4 h-4 text-primary shrink-0" />
                    <span>{personalInfo.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground text-sm">
                    <GraduationCap className="w-4 h-4 text-primary shrink-0" />
                    <span className="line-clamp-1">
                      {education[0].degree} in {education[0].field}
                    </span>
                  </div>
                </div>

                {/* Download Resume Button */}
                <div className="mt-6 pt-6 border-t border-border">
                  <a
                    href="/resume.pdf"
                    download="Jay_Arvie_Mendoza_Resume.pdf"
                    className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:bg-primary/90 transition-all duration-200 hover:shadow-lg cursor-pointer group"
                  >
                    <Download className="w-5 h-5 group-hover:animate-bounce" />
                    Download Resume
                  </a>
                </div>
              </Card>
            </div>
          </FadeInUp>

          {/* Right: Bio */}
          <div className="space-y-8">
            <FadeInUp>
              <h3 className="text-2xl font-semibold text-foreground">
                Crafting Digital Experiences
              </h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                {personalInfo.about}
              </p>
            </FadeInUp>

            {/* Stats */}
            <FadeInUp>
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center p-4 rounded-2xl bg-background border border-border"
                  >
                    <div className="text-3xl font-bold bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </FadeInUp>

            {/* Education */}
            <FadeInUp>
              <Card hover={false} className="bg-background">
                <h4 className="font-semibold text-foreground flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  Education
                </h4>
                <div className="mt-3">
                  <p className="font-medium text-foreground">
                    {education[0].institution}
                  </p>
                  <p className="text-muted-foreground">
                    {education[0].degree} in {education[0].field}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {education[0].startYear} - {education[0].endYear}
                  </p>
                </div>
              </Card>
            </FadeInUp>
          </div>
        </div>
      </div>
    </section>
  );
}
