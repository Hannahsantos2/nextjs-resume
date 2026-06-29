export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      <div className="max-w-3xl mx-auto bg-white px-6 py-10">
        <header className="border-b border-gray-300 pb-6 mb-6">
          <h1 className="text-4xl font-bold">Hannah Santos</h1>
          <p className="text-sm text-gray-600 mt-2">
            Tampa, FL | hannahsantos2@gmail.com | 720-829-5072
          </p>
          <p className="mt-4 text-gray-700">
            Business Analytics and Information Systems student at the University
            of South Florida with experience in supplier enablement, reporting,
            compliance, and process improvement. I enjoy using technology to
            solve business problems and improve workflows.
          </p>
        </header>

        <section className="mb-6">
          <h2 className="text-xl font-semibold uppercase tracking-wide mb-3">
            Education
          </h2>
          <p className="font-semibold">University of South Florida</p>
          <p className="text-gray-700">
            Bachelor of Arts in Business Analytics and Information Systems
          </p>
          <p className="text-gray-600">Expected Graduation: Summer 2027</p>
        </section>

        <section className="border-t border-gray-300 pt-6 mb-6">
          <h2 className="text-xl font-semibold uppercase tracking-wide mb-3">
            Work Experience
          </h2>

          <div className="mb-4">
            <h3 className="font-semibold">Supplier Enablement Partner</h3>
            <p className="text-gray-600">Hays Talent Solutions</p>
            <ul className="list-disc list-inside mt-2 text-gray-700">
              <li>Help support supplier onboarding and compliance activities.</li>
              <li>Maintain reports and update supplier tracking spreadsheets.</li>
              <li>Assist with improving internal processes and documentation.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">
              Deal Processor / Administrative Support
            </h3>
            <p className="text-gray-600">Dex Imaging</p>
            <ul className="list-disc list-inside mt-2 text-gray-700">
              <li>Processed customer and contract information accurately.</li>
              <li>Supported internal teams with administrative workflows.</li>
              <li>Helped maintain organized records and documentation.</li>
            </ul>
          </div>
        </section>

        <section className="border-t border-gray-300 pt-6 mb-6">
          <h2 className="text-xl font-semibold uppercase tracking-wide mb-3">
            Skills
          </h2>
          <ul className="list-disc list-inside text-gray-700">
            <li>HTML, CSS, JavaScript, React basics, and Next.js basics</li>
            <li>Excel, Power Query, SharePoint, and reporting</li>
            <li>Supplier onboarding, compliance, and process improvement</li>
            <li>Communication, organization, and problem solving</li>
          </ul>
        </section>

        <section className="border-t border-gray-300 pt-6 mb-6">
          <h2 className="text-xl font-semibold uppercase tracking-wide mb-3">
            Projects
          </h2>
          <p className="font-semibold">
            Business Application Development Projects
          </p>
          <p className="text-gray-700">
            Built beginner JavaScript projects using arrays, objects, functions,
            classes, DOM events, and API fetch requests.
          </p>
        </section>

        <footer className="border-t border-gray-300 pt-6 text-sm text-gray-500">
          <p>Created with Next.js and Tailwind CSS.</p>
        </footer>
      </div>
    </main>
  );
}
