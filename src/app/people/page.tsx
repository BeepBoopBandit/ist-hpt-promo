import Image from "next/image";

export default function People() {
  return (
    <main className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-[#990000] mb-12 text-center">
          Influential Thinkers
        </h1>

        <div className="prose prose-lg mx-auto text-gray-700 leading-relaxed space-y-8">
          {/* Introduction */}
          <p className="text-lg leading-relaxed">
            Instructional Technology (IT) and Human Performance Technology (HPT)
            are interconnected fields dedicated to enhancing learning and
            productivity through systematic, evidence-based approaches. IT
            focuses on designing effective educational experiences, often
            leveraging media and processes to facilitate knowledge acquisition,
            while HPT extends this to workplace performance improvement,
            addressing not just training but broader systemic factors. Together,
            they empower organizations to foster skilled, efficient teams.
            Below, we highlight key influencers and big ideas that have shaped
            these disciplines, drawing from their historical roots to modern
            applications.
          </p>

          {/* Pioneers in Instructional Technology */}
          <div className="my-12 p-8 bg-white rounded-2xl shadow-lg border border-[#990000]/20">
            <h2 className="text-2xl font-bold text-[#990000] mb-6">
              Pioneers in Instructional Technology
            </h2>

            <div className="space-y-8">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-shrink-0 w-full md:w-48">
                  <Image
                    src="/images/B.F._Skinner_at_Harvard_circa_1950_(cropped).jpg"
                    alt="B.F. Skinner"
                    width={200}
                    height={200}
                    className="w-full h-48 object-cover rounded-lg shadow-md"
                  />
                  <p className="text-sm text-gray-600 mt-2 text-center italic">
                    B.F. Skinner at Harvard circa 1950
                  </p>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[#990000] mb-2">
                    B.F. Skinner
                  </h3>
                  <p>
                    B.F. Skinner, a psychologist whose work in the mid-20th
                    century laid foundational principles for IT through
                    behaviorism, emphasized operant conditioning and programmed
                    instruction, where learners receive immediate feedback to
                    reinforce correct responses, influencing modern adaptive
                    learning systems.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-shrink-0 w-full md:w-48">
                  <Image
                    src="/images/gagne.jpg"
                    alt="Robert Gagné"
                    width={200}
                    height={200}
                    className="w-full h-48 object-cover rounded-lg shadow-md"
                  />
                  <p className="text-sm text-gray-600 mt-2 text-center italic">
                    Robert Gagné
                  </p>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[#990000] mb-2">
                    Robert Gagné
                  </h3>
                  <p>
                    Robert Gagné advanced IT with his &quot;Conditions of
                    Learning&quot; theory in the 1960s, outlining nine events of
                    instruction—such as gaining attention, presenting stimuli,
                    and assessing performance—that guide educators in
                    structuring lessons for optimal retention and transfer of
                    skills.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#990000] mb-2">
                  Benjamin Bloom
                </h3>
                <p>
                  Benjamin Bloom, in collaboration with others, developed the
                  Taxonomy of Educational Objectives in 1956, categorizing
                  learning into cognitive domains from basic knowledge to
                  advanced evaluation, providing a framework still used today to
                  design curricula and assessments that promote higher-order
                  thinking.
                </p>
              </div>

              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-shrink-0 w-full md:w-48">
                  <Image
                    src="/images/M._David_Merrill_(3662310676)_(2).jpg"
                    alt="David Merrill"
                    width={200}
                    height={200}
                    className="w-full h-48 object-cover rounded-lg shadow-md"
                  />
                  <p className="text-sm text-gray-600 mt-2 text-center italic">
                    M. David Merrill
                  </p>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[#990000] mb-2">
                    David Merrill
                  </h3>
                  <p>
                    David Merrill contributed the Component Display Theory in
                    the 1980s, which posits that instruction should present
                    content in primary forms (rules, examples) and secondary
                    strategies (practice, feedback), enabling tailored
                    e-learning modules that adapt to individual learner needs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Pioneers in Human Performance Technology */}
          <div className="my-12 p-8 bg-white rounded-2xl shadow-lg border border-[#990000]/20">
            <h2 className="text-2xl font-bold text-[#990000] mb-6">
              Pioneers in Human Performance Technology
            </h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-[#990000] mb-2">
                  Thomas Gilbert
                </h3>
                <p>
                  Thomas Gilbert, often called the father of HPT, introduced the
                  concept of &quot;worthy performance&quot; in the 1970s,
                  arguing that performance gaps stem from environmental factors
                  rather than individual deficits, and developed the Behavior
                  Engineering Model (six boxes) to diagnose and address them
                  systematically.
                </p>
              </div>

              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-shrink-0 w-full md:w-48">
                  <Image
                    src="/images/geary-rummler.jpeg"
                    alt="Geary Rummler"
                    width={200}
                    height={200}
                    className="w-full h-48 object-cover rounded-lg shadow-md"
                  />
                  <p className="text-sm text-gray-600 mt-2 text-center italic">
                    Geary Rummler
                  </p>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[#990000] mb-2">
                    Geary Rummler
                  </h3>
                  <p>
                    Geary Rummler, a systems thinker, co-authored
                    &quot;Improving Performance&quot; in 1990, advocating for
                    viewing organizations as interconnected processes where
                    performance improvement requires aligning human, process,
                    and organizational levels to eliminate bottlenecks.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#990000] mb-2">
                  Joe Harless
                </h3>
                <p>
                  Joe Harless pioneered front-end analysis in the 1960s, a
                  diagnostic tool that identifies root causes of performance
                  issues before designing interventions, shifting focus from
                  reactive training to proactive solutions like job aids or
                  process redesigns.
                </p>
              </div>

              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-shrink-0 w-full md:w-48">
                  <Image
                    src="/images/Robert_F._Mager.jpg"
                    alt="Robert Mager"
                    width={200}
                    height={200}
                    className="w-full h-48 object-cover rounded-lg shadow-md"
                  />
                  <p className="text-sm text-gray-600 mt-2 text-center italic">
                    Robert F. Mager
                  </p>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[#990000] mb-2">
                    Robert Mager
                  </h3>
                  <p>
                    Robert Mager, known for criterion-referenced instruction,
                    co-wrote &quot;Analyzing Performance Problems&quot; in 1970,
                    providing a flowchart method to determine if issues are
                    skill-based or motivational, influencing HPT&apos;s emphasis
                    on targeted, measurable objectives.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
