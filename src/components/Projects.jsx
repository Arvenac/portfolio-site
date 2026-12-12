import React from 'react';

const projects = [
  {
    title: 'Retail Sales & Operations Analytics',
    desc: 'Built a Python ETL pipeline for 2,037 synthetic retail records and validated Power BI metrics against SQL queries.',
    tech: ['Python', 'pandas', 'SQL', 'Power BI'],
    link: 'https://github.com/Arvenac/retail-sales-analytics',
  },
  {
    title: 'Inventory Management System (SQL)',
    desc: 'Relational schema, sample data, analytics queries (joins, windows), and constraints.',
    tech: ['MySQL', 'SQL', 'ERD'],
    link: 'https://github.com/Arvenac/inventory-management-system',
  },
  {
    title: 'Portfolio Website',
    desc: 'This site. Built with React + Tailwind, responsive layout, clean components.',
    tech: ['React', 'Tailwind'],
    link: 'https://github.com/Arvenac/portfolio-site',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Projects</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="block rounded-2xl border border-gray-800 bg-gray-900/70 p-5 hover:border-blue-500 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-gray-300">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="text-xs rounded-full border border-gray-700 px-2 py-1">
                  {t}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
