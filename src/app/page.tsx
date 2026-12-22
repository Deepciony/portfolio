import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="container mx-auto max-w-6xl">
        <section className="text-center py-16 px-4">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">สวัสดีครับ ผมคือ Deep</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-8">
            นักศึกษา Computer Science ที่นี่รวมผลงานที่ผมทำ
          </p>
          <a
            href="#projects"
            className="inline-block bg-indigo-600 text-white text-lg font-medium px-8 py-3 rounded-full shadow-lg hover:bg-indigo-700 transition"
          >
            ดูผลงาน
          </a>
        </section>

        <section id="projects" className="py-16">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">ผลงาน</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition"
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-700 mb-4 grow">{project.description}</p>
                <ul className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <li key={tag} className="bg-purple-100 text-purple-800 text-sm font-medium px-3 py-1 rounded-full">
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-4">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title}: ${link.label}`}
                      className="text-indigo-600 font-medium hover:text-indigo-800"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="text-center py-16 px-4 bg-white rounded-xl shadow-lg">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">ติดต่อ</h2>
          <a href="https://github.com/Deepciony" className="text-indigo-600 text-xl font-medium hover:text-indigo-800">
            github.com/Deepciony
          </a>
        </section>
      </div>
    </main>
  );
}
