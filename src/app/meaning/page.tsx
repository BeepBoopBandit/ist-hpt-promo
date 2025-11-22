import Image from "next/image";
import Link from "next/link";

export default function Meaning() {
  return (
    <main className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="mx-auto max-w-4xl">
        {/* Introduction Section with Image */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8">
            <div className="flex-shrink-0">
              <Image
                src="/atticus-lee.jpg"
                alt="Atticus Lee"
                width={300}
                height={300}
                className="rounded-full object-cover shadow-lg border-4 border-[#990000]/20"
                priority
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-[#990000] mb-4">
                The importance of Instructional Systems Technology in my life
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                An Introduction to My Journey with IST
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Instructional Systems Technology is a niche field. To help you
                understand its importance, I'd like to relate my story with IST
                in hopes that it can help you see how it can benefit you.
              </p>
            </div>
          </div>
        </div>

        <div className="prose prose-lg mx-auto text-gray-700 leading-relaxed space-y-8">
          {/* Example section */}
          <div className="my-12 p-8 bg-white rounded-2xl shadow-lg border border-[#990000]/20">
            <h2 className="text-2xl font-bold text-[#990000] mb-4">
              Personal Connection
            </h2>
            <p className="mb-6">
              Throughout school, I genuinely enjoyed the subjects I was studying
              – math, science, history, whatever was on the schedule. But
              something always felt off. The ideas behind education made perfect
              sense: help students grow, spark curiosity, build real skills. In
              practice, though, a lot of it felt disconnected. Lessons moved at
              one speed whether you were keeping up or falling behind, and it
              was hard not to notice how much the way something was taught
              affected whether anyone actually learned it. That quiet
              frustration stuck with me – there had to be a better bridge
              between the theory of teaching and what actually happened in the
              classroom.
            </p>
            <p className="mb-6">
              When I served a two-year mission for my church right after high
              school, teaching became the center of my life for the first time.
              Every day was about helping people understand ideas that really
              mattered to them, often in conversations that lasted just a few
              minutes on a doorstep or hours around a kitchen table. I had to
              figure out what someone already believed, where they were
              confused, and how to explain things clearly without overwhelming
              them. It was raw, real-time instruction with immediate feedback.
              Those experiences showed me how powerful good teaching can be when
              it's focused, adaptable, and truly centered on the learner.
            </p>
            <p className="mb-6">
              Back home, I started substitute teaching in local schools while
              figuring out my next step. Jumping between grade levels and
              subjects gave me a front-row seat to different instructional
              systems – some classrooms ran smoothly because materials, pacing,
              and activities all worked together; others felt chaotic even when
              the teacher was trying hard. I saw how small changes in structure
              or clarity could make a huge difference in whether students stayed
              engaged or just tuned out. It drove home that teaching isn't only
              about knowing your content; it's about designing the whole
              experience so learning actually happens.
            </p>
            <p className="mb-6">
              A few years later I joined Intel in the tech industry, and the
              learning curve hit me like a wave. New tools, processes, and
              technologies showed up constantly. I'd barely master one skill set
              before being moved to a new team that required a completely
              different one. The training materials varied wildly – some were
              clear and hands-on, others were dense walls of text that left
              everyone confused and behind. Watching smart, capable people
              struggle because the instruction was poorly built made me think
              about all the workplaces dealing with the same problem. Good
              training wasn't a nice-to-have; it was the difference between a
              team that thrived and one that burned out.
            </p>
            <p className="mb-6">
              That's when I really started digging into Instructional Systems
              Technology. The name sounds intimidating until you break it down:
              "instruction" is simply how we help people learn, "systems" means
              doing it in an organized, repeatable way, and "technology" is just
              using the best tools available – whether that's software, videos,
              job aids, or even smart use of conversation. Put together, it's a
              practical framework for closing the gap between what people can do
              today and what they need to do tomorrow. I've seen that gap in
              classrooms, missionary work, corporate training rooms, and my own
              life. Instructional Systems Technology gives us a way to tackle it
              intentionally, no matter the setting. That's why it's become such
              a big part of how I approach both work and helping others grow.
            </p>
            <p>
              As I've progressed through my education in my Master's of
              Instructional Systems Technology at Indiana University, I've had
              the opportunity to write and respond to a number of articles and
              videos that have helped me understand the field better. Below is a
              link to several of the writings I've completed. Feel free to look
              at them and see my views on different topics about Instructional
              Systems Technology.
            </p>
          </div>
        </div>

        {/* Link to Writings Page */}
        <div className="mt-16 text-center">
          <Link
            href="/writings"
            className="inline-block px-8 py-4 bg-[#990000] text-white font-semibold rounded-lg shadow-lg hover:bg-[#B00000] transition-all duration-300 hover:shadow-xl"
          >
            Explore My Writings on IST →
          </Link>
        </div>
      </div>
    </main>
  );
}
