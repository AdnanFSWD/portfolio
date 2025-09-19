export default function Experience() {
  const experiences = [
    {
      role: "Software Engineer",
      company: "Soulax (Citridot Solutions)",
      period: "May 2024 – Present",
      tasks: [
        "Built URL shortener system for image collections with email & tinyurl sharing → boosted onboarding by 12%",
        "Optimized fleet management UI with reusable components → reduced redundancy by 30%",
        "Improved performance with lazy loading → 25% faster load times",
        "Implemented Multi-Language support for global users"
      ]
    },
    {
      role: "Associate Software Engineer",
      company: "FNP (Ferns N Petals)",
      period: "Jul 2022 – May 2024",
      tasks: [
        "Implemented wallet functionality with refund handling & toggle",
        "Added international currency conversion for global pricing",
        "Developed Cookie Consent feature (GDPR compliance)",
        "Revamped website with reusable components & Jest unit testing → reduced bugs by 45%"
      ]
    },
    {
      role: "Associate UI Developer",
      company: "MS GPA Four Educational Services",
      period: "Jan 2022 – Jun 2022",
      tasks: [
        "Built subject-specific landing pages with HTML, CSS, JS",
        "Created interactive, dynamic & responsive UI optimized for desktop"
      ]
    }
  ];

  return (
    <section id="experience" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Work Experience</h2>

        <div className="space-y-10">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-600">{exp.role}</h3>
              <p className="text-gray-700 font-medium">{exp.company}</p>
              <p className="text-sm text-gray-500 mb-4">{exp.period}</p>

              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                {exp.tasks.map((task, i) => (
                  <li key={i}>{task}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
