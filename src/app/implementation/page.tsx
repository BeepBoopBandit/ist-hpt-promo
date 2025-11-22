export default function Implementation() {
  return (
    <main className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-[#990000] mb-12 text-center">
          Implementation in My Organization
        </h1>

        <div className="prose prose-lg mx-auto text-gray-700 leading-relaxed space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-[#990000] mb-6">
              Continuing the Journey
            </h2>

            <p className="text-lg leading-relaxed mb-4">
              I now work at a startup building a learning management system
              (LMS) tailored specifically for flight schools and aviation
              companies—think of it as Canvas, but designed from the ground up
              for pilots, mechanics, and instructors who need to meet strict
              regulatory standards while training in a very hands-on industry.
              Every course, quiz, and progress tracker we create has to support
              both ground-school theory and real-world cockpit skills, often for
              students who are balancing full-time jobs or flying schedules.
            </p>

            <p className="text-lg leading-relaxed mb-4">
              Building this platform demands a solid grasp of effective
              instructional systems. We&apos;re constantly asking how to
              sequence lessons so knowledge builds naturally, when to use video
              demonstrations versus interactive scenarios, and how to give
              meaningful feedback that actually improves performance in the air.
              Good instructional design isn&apos;t optional here—it&apos;s the
              difference between a student passing a checkride on the first try
              and needing expensive extra training.
            </p>

            <p className="text-lg leading-relaxed mb-4">
              At the same time, everything has to translate into clean, reliable
              technology. We decide what features are actually feasible to build
              right now, which tools make life easiest for instructors and
              students, and how to keep the system fast and intuitive even on
              spotty airport Wi-Fi. Balancing strong pedagogy with what&apos;s
              practical to develop is a daily conversation.
            </p>

            <p className="text-lg leading-relaxed mb-4">
              Like most startups, we&apos;re small and everyone wears multiple
              hats. That environment gives me plenty of chances to apply
              instructional systems thinking beyond just the product. I&apos;ve
              helped reshape our own basic onboarding process for new hires,
              created quick internal training resources, and found ways to help
              teammates (and myself) upskill efficiently when we take on
              unfamiliar roles.
            </p>
          </div>

          <p className="text-lg leading-relaxed">
            I&apos;d encourage you to take a moment and consider where
            instructional systems technology could make a difference in your
            world—whether that&apos;s smoother employee training, better
            customer education, or even helping your kids grasp a tough subject.
            The principles are the same: clearer instruction, smarter systems,
            and the right tools can close almost any learning gap.
          </p>

          {/* Key Definitions Section */}
          <div className="my-12 p-8 bg-white rounded-2xl shadow-lg border border-[#990000]/20">
            <h2 className="text-2xl font-bold text-[#990000] mb-6">Key</h2>
            <dl className="space-y-4">
              <div>
                <dt className="font-semibold text-[#990000] mb-1">
                  Learning Management System (LMS):
                </dt>
                <dd className="ml-4">
                  A software platform for creating, delivering, and tracking
                  educational courses or training programs.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#990000] mb-1">
                  Onboarding:
                </dt>
                <dd className="ml-4">
                  The process of integrating and training a new employee so they
                  can become productive quickly.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#990000] mb-1">Upskill:</dt>
                <dd className="ml-4">
                  To teach or learn new or improved skills, usually to meet
                  current or future job demands.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </main>
  );
}
