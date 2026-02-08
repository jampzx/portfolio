"use client";

import { motion } from "framer-motion";
import { skills, skillCategories } from "@/lib/data";
import type { SkillCategory } from "@/lib/types";
import {
  SectionHeader,
  FadeInUp,
  StaggerContainer,
  fadeInUp,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiFlutter,
  SiPhp,
  SiLaravel,
  SiCodeigniter,
  SiDotnet,
  SiMysql,
  SiSqlite,
  SiPostgresql,
  SiAmazon,
  SiGit,
  SiStripe,
} from "react-icons/si";
import { BiCodeAlt, BiQrScan, BiData } from "react-icons/bi";
import { FaMapMarkedAlt } from "react-icons/fa";
import { MdIntegrationInstructions } from "react-icons/md";

export function Skills() {
  // Map skill names to their corresponding icons
  const skillIcons: Record<string, React.ElementType> = {
    "Next.js": SiNextdotjs,
    React: SiReact,
    TypeScript: SiTypescript,
    JavaScript: SiJavascript,
    "Tailwind CSS": SiTailwindcss,
    "HTML/CSS": SiHtml5,
    Flutter: SiFlutter,
    Dart: SiFlutter,
    PHP: SiPhp,
    Laravel: SiLaravel,
    CodeIgniter: SiCodeigniter,
    "VB.NET": SiDotnet,
    MySQL: SiMysql,
    "MS SQL Server": BiData,
    SQLite: SiSqlite,
    PostgreSQL: SiPostgresql,
    AWS: SiAmazon,
    Git: SiGit,
    "CI/CD": MdIntegrationInstructions,
    "REST APIs": BiCodeAlt,
    Stripe: SiStripe,
    "GPS/Location Services": FaMapMarkedAlt,
    CMS: BiCodeAlt,
    "QR Code Scanning": BiQrScan,
  };

  const groupedSkills = skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill.name);
      return acc;
    },
    {} as Record<SkillCategory, string[]>,
  );

  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          title="Skills & Technologies"
          subtitle="The tools and technologies I work with"
        />

        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(
            Object.entries(skillCategories) as [
              SkillCategory,
              typeof skillCategories.frontend,
            ][]
          ).map(([category, { label, color }]) => (
            <motion.div
              key={category}
              variants={fadeInUp}
              className="group relative"
            >
              {/* Card */}
              <div className="relative rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-lg">
                {/* Gradient Header */}
                <div
                  className={cn(
                    "mb-4 h-1 w-16 rounded-full bg-linear-to-r",
                    color,
                  )}
                />

                {/* Category Label */}
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  {label}
                </h3>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {groupedSkills[category]?.map((skill, index) => {
                    const Icon = skillIcons[skill];
                    return (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1.5 text-sm bg-muted rounded-lg text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors cursor-default flex items-center gap-2"
                      >
                        {Icon && <Icon className="w-4 h-4" />}
                        {skill}
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </StaggerContainer>

        {/* Tech Stack Summary */}
        <FadeInUp className="mt-16 text-center">
          <p className="text-muted-foreground">
            ...and always learning new technologies to stay ahead of the curve.
          </p>
        </FadeInUp>
      </div>
    </section>
  );
}
