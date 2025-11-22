export default function Origins() {
  return (
    <main className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-[#990000] mb-12 text-center">
          Origins & Big Ideas
        </h1>

        <div className="prose prose-lg mx-auto text-gray-700 leading-relaxed space-y-8">
          {/* Core Ideas in Instructional Technology */}
          <div className="my-12 p-8 bg-white rounded-2xl shadow-lg border border-[#990000]/20">
            <h2 className="text-2xl font-bold text-[#990000] mb-6">
              Core Ideas in Instructional Technology
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-[#990000] mb-2">
                  The ADDIE Model
                </h3>
                <p>
                  The ADDIE model (Analysis, Design, Development,
                  Implementation, Evaluation) serves as a cornerstone process in
                  IT, offering a iterative framework for creating instructional
                  materials that align with learner goals and organizational
                  objectives, ensuring measurable outcomes.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#990000] mb-2">
                  Constructivism
                </h3>
                <p>
                  Constructivism, inspired by thinkers like Jean Piaget and Lev
                  Vygotsky, views learning as an active process where
                  individuals build knowledge through experiences and social
                  interaction, underpinning collaborative tools like online
                  forums and simulations in educational technology.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#990000] mb-2">
                  Behaviorism
                </h3>
                <p>
                  Behaviorism posits that learning occurs through
                  stimulus-response associations and reinforcement, driving the
                  development of gamified apps and microlearning platforms that
                  reward progress to motivate users.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#990000] mb-2">
                  Cognitive Load Theory
                </h3>
                <p>
                  Cognitive Load Theory, proposed by John Sweller, emphasizes
                  managing the mental effort required for learning by avoiding
                  overload through chunked information and multimedia
                  principles, optimizing digital interfaces for better
                  comprehension.
                </p>
              </div>
            </div>
          </div>

          {/* Core Ideas in Human Performance Technology */}
          <div className="my-12 p-8 bg-white rounded-2xl shadow-lg border border-[#990000]/20">
            <h2 className="text-2xl font-bold text-[#990000] mb-6">
              Core Ideas in Human Performance Technology
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-[#990000] mb-2">
                  The Systemic Approach
                </h3>
                <p>
                  The systemic approach in HPT treats performance as an outcome
                  of interactions between individuals, processes, and the
                  environment, promoting holistic interventions over isolated
                  training to achieve sustainable improvements in productivity.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#990000] mb-2">
                  Performance Analysis
                </h3>
                <p>
                  Performance analysis involves identifying gaps between desired
                  and actual outcomes through tools like cause analysis,
                  ensuring resources are allocated efficiently to non-training
                  solutions such as incentives or workflow optimizations.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#990000] mb-2">
                  The HPT Model
                </h3>
                <p>
                  The HPT model, akin to ADDIE but broader, encompasses
                  analysis, cause determination, intervention selection,
                  implementation, and evaluation, fostering a data-driven
                  culture that links human efforts directly to business results.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#990000] mb-2">
                  Interventions Beyond Training
                </h3>
                <p>
                  Interventions beyond training highlight HPT&apos;s innovation,
                  including electronic performance support systems, feedback
                  mechanisms, and organizational redesigns, which address root
                  causes like inadequate tools or unclear expectations for
                  comprehensive enhancement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
