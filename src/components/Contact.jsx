import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Contact</h2>
      <p className="text-gray-300">
        Email me at{' '}
        <a href="mailto:hollandgilm@gmail.com" className="underline hover:text-blue-400">
          hollandgilm@gmail.com
        </a>
        . I’m open to any and all business inquiries. Please don't hesitate to reach out.
      </p>
    </section>
  );
}
