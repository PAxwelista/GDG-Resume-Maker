'use client';

// Reusable component for form sections
export const FormSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <section className="mb-6">
      <h3 className="text-base font-semibold text-gray-800 mb-3">{title}</h3>
      <div className="bg-white border rounded-lg shadow-sm p-4 space-y-4">
        {children}
      </div>
    </section>
  );