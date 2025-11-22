"use client";

import Image from "next/image";
import { useState } from "react";

interface Writing {
  title: string;
  content: (string | { type: "image"; src: string; alt: string })[];
  date?: string;
}

interface Reference {
  id: string;
  citation: string;
  url?: string;
}

const writings: Writing[] = [
  {
    title: "Week 1: Foundations of Instructional Systems Technology",
    date: "Week 1",
    content: [
      "I read all five provided links to build a strong foundational understanding of Instructional Systems Technology (IST) during the first week of class and to explore my place within the field. Several readings noted that even experienced professionals struggle to articulate what IST professionals do and the value they provide. Since enrolling in this program, I've found myself similarly challenged in conversations about my learning goals, so it's reassuring to know I'm not alone in grappling with how to convey the field's significance.",
      'One of my goals this week was to deepen my understanding of IST\'s foundations to better communicate its value to others. The readings offered insightful definitions of IST professionals\' roles while also highlighting the limitations of overly rigid definitions. Chapter one of Issues in Technology, Learning, and Instructional Design: Classic and Contemporary Issues, titled "Instructional Design as Design," by Patrick Parrish, was particularly compelling. Parrish outlines four ways to foster enthusiasm for instructional design (his term for the field) and explores them through an interdisciplinary lens. His discussion deepened my understanding of my role in IST and showed that strictly defining this role can be limiting. In the final paragraph, he concludes, "In truth, design is more than the collection of disciplines that share processes—it is a cross-cutting, life-embracing activity, wherein our imaginations meet reality to create new possibilities." While defining instructional design through other disciplines may aid explanation, overly restrictive definitions can constrain the creativity and problem-solving freedom that IST enables.',
    ],
  },
  {
    title: "Week 2: Defining the Field and Theoretical Foundations",
    date: "Week 2",
    content: [
      "Hello everyone,",
      "As this week's moderator, I'm excited to kick off our discussion by summarizing three of the assigned articles, sharing my reflections, and posing questions for your input. Two notes: First, all three of the articles used a different term for what we could call Instructional Systems Technology. I use the terms interchangeably in these summaries. Second, I wrote an initial draft of this post, then had GenAI go through the post to restructure it for flow and add appropriate citations. I then went through that post and edited it to fit my voice and clarify my intent. If anyone is interested or prefers to see the original draft, I can share it with you.",
      "Januszewski, A., & Molenda, M. (2008). Definition. In Educational Technology: A Definition with Commentary (pp. 1–14). Routledge. This chapter provides a comprehensive definition of educational technology, breaking down its various components to clarify the field's purpose and significance.",
      "Reiser, R. A. (2018). What field did you say you were in? Defining and naming our field. In R. A. Reiser & J. V. Dempsey (Eds.), Trends and Issues in Instructional Design and Technology (4th ed., pp. 1–8). Pearson. Reiser traces the historical evolution of instructional technology definitions, highlighting how they reflect the field's expanding scope—starting from a focus on instructional media to encompassing both resources and design processes.",
      "Spector, J. M. (2008). Theoretical foundations. In J. M. Spector, M. D. Merrill, J. V. Merriënboer, & M. P. Driscoll (Eds.), Handbook of Research on Educational Communications and Technology (3rd ed., pp. 21–28). Routledge. Spector outlines the theoretical foundations of educational communications and technology, focusing on four key areas: psychology of learning, communications theory, human-computer interaction, and instructional design and development.",
      "Reiser's article underscores the dynamic nature of our field, echoing a comment I made from last week's discussion about the importance of adaptability in IST. The definitions of instructional technology have evolved from a narrow focus on \"instructional media\" to a broader emphasis on \"instructional technology and design,\" incorporating both resources and processes. I found the 1994 definition particularly compelling for its clarity and focus, though I appreciate the more recent definitions' inclusivity. I also appreciated the definition in Januszewski and Molenda's article. Which definition from Reiser's article or other readings resonated with you, and why?",
      'Januszewski and Molenda list and define several important terms. Personally, the definition of "learning" stood out the most. In the article, they state, "There is a heightened awareness of the difference between the mere retention of information for testing purposes and the acquisition of knowledge, skills, and attitudes used beyond the classroom walls" (Januszewski & Molenda, 2008, p. 6). This perspective shifted my thinking, as I\'ve often focused on rote memorization rather than deep application in my past learning. It\'s prompted me to prioritize mastery over temporary retention. Did any definition in Januszewski and Molenda\'s chapter reshape your understanding of the field? If so, how?',
      "Spector's framework, which builds on the psychology of learning, communications theory, human-computer interaction, and instructional design, highlights the importance of humility and openness in inquiry as the core of our field's theoretical foundations (Spector, 2008, p. 27). I've included the visual for his framework below. I appreciate how these areas interconnect to inform effective instructional design. However, I'm puzzled by why the psychology of learning and communications theory are presented as equally foundational. I view learning psychology as more fundamental, shaping how we communicate, rather than the reverse. What are your thoughts on Spector's framework? Do you agree with the equal weighting of learning psychology and communications theory? Was there an aspect of the model that particularly struck you?",
      "I'm eager to hear your perspectives on these points and questions. Enjoy your Labor Day, and I look forward to this week's discussion!",
      {
        type: "image",
        src: "/images/Screenshot 2025-11-22 at 4.44.26 PM.jpg",
        alt: "Figure 2.1 A framework for discussing theoretical foundations",
      },
    ],
  },
  {
    title: "Week 3: Process-Oriented Learning and Measurable Outcomes",
    date: "Week 3",
    content: [
      'This week, I read three articles: "The Future of the Field Is Not Design" (Spector, 2016), "Characteristics of Instructional Design Models" (Branch & Merrill, 2012), and "The Cultures of Contemporary Instructional Design Scholarship, Part One: Developments Based on Behavioral and Cognitive Science Foundations" (Bichelmeyer, 2005). I also attended the Zoom discussion with Dr. Jarek Janio, which deepened my understanding of the articles, particularly the characteristics of instructional design outlined by Branch and Merrill (2012).',
      "Dr. Janio's discussion emphasized the importance of helping students analyze, understand, and apply content by prioritizing process-oriented approaches over results-driven goals. This perspective resonated with me and enriched my understanding of the characteristics outlined in Branch and Merrill's article, particularly in relation to setting appropriate goals and measuring outcomes.",
      'Dr. Janio\'s emphasis on process-oriented learning prompted me to reflect on the second characteristic: "Instructional Design is goal-oriented". During my undergraduate studies, I often set results-based goals, such as "get good grades." This focus led me to prioritize assignment completion over deep learning, leaving me dissatisfied with both my grades and my understanding of course material by semester\'s end. Looking back, I realize that process-oriented goals-such as dedicating specific time daily to study a topic, completing a set number of practice exercises, or teaching concepts to a peer-would have fostered greater mastery and likely improved my grades. By aligning goals with learning processes, as Dr. Janio advocates, instructional design can better support meaningful skill development.',
      "The fourth characteristic, \"Instructional Design assumes outcomes can be measured in a reliable and valid way\", also took on new meaning after Dr. Janio's discussion. While it's important to have measurable outcomes, achieving these outcomes doesn't necessarily mean you have achieved the desired skills. Dr. Janio critiqued standardized testing as an imperfect measure of mastery, noting that outcomes like test scores can sometimes reflect luck rather than true understanding. He suggested alternative methods, such as having students present course topics to peers, who then assess the presenter's grasp of the material. This approach aligns with creating authentic assessments that try to focus on a learner's mastery.",
      'Another insight I had about this characteristic was the challenge of measuring subjective attributes. Imagine a hypothetical course to measure kindness. While one might quantify "kind" acts or use peer feedback surveys, these measures only indicate kindness, not definitively prove it. This underscores the need for instructional designers to develop nuanced, context-specific assessment methods that balance reliability with the complexity of human traits.',
    ],
  },
  {
    title: "Week 4: Learner-Centered Focus and Sequencing",
    date: "Week 4",
    content: [
      "This week's readings, including Merrill's \"First Principles of Instruction,\" Molenda's discussion of instructional systems, Driscoll's exploration of Gagné's theory, and Reigeluth's elaboration theory, highlighted two core principles of instructional design: a learner-centered focus and the importance of appropriate sequencing. These principles, woven through diverse models and theories, underscore the need to prioritize students' learning experiences and structure content delivery effectively. Each article approached these principles through a different perspective while still emphasizing their importance.",
      'When I use the term "principle", I\'m using Merrill\'s definition. Merrill defines principles as universal relationships that hold true under specific conditions, emphasizing that instructional practices—specific activities—and programs—sets of practices with a goal—must serve the learner\'s needs. Similarly, Reigeluth in the videos provided, advocates shifting the instructor\'s role from a "sage on the stage" to a "guide on the side," operating at three levels: designing student work, facilitating learning, and mentoring. This evolution reflects a commitment to guiding students toward mastery rather than merely delivering content. Driscoll, discussing Gagné\'s theory, highlights how instructional events should align with cognitive processes to support learner engagement and retention. These perspectives collectively underscore that instructional design must focus on creating meaningful, student-centered learning environments.',
      "The readings also emphasize the critical role of sequencing in enhancing the learner's experience. Proper sequencing ensures content, skills, and engagement methods are introduced in a logical, scaffolded manner. Reigeluth's elaboration theory, for instance, advocates starting with broad, foundational concepts before progressing to specific details, creating a structured learning path. Merrill reinforces this with his five principles, which stress activating prior knowledge and presenting new material in a progressive sequence to promote application. Driscoll notes that Gagné's nine events of instruction rely on a deliberate order, such as presenting material before providing practice opportunities, to optimize learning. Molenda also highlights sequencing as a key component of systematic design, ensuring alignment with learner needs. By carefully ordering instructional elements, designers can create a cohesive experience that supports skill development and deep understanding.",
    ],
  },
  {
    title: "Week 5: Radical Behaviorism and Observable Outcomes",
    date: "Week 5",
    content: [
      "While working on Task #3 last week, I read about \"Radical Behaviorism\" and recently explored Dr. Jarek Janio's articles, which offered valuable insights. Initially, I noticed that many learning theories dismiss behaviorism as outdated. However, Dr. Janio's perspective highlights its continued relevance, particularly in instructional design. He emphasizes that behavior is the only measurable outcome we can reliably assess, making behaviorism a practical foundation for shaping effective learning environments.",
      'Dr. Janio\'s focus on observable behaviors resonates with me. He argues, "The key is to identify the behaviors we want to see and design instructions that reinforce them. That\'s the educator\'s power. It\'s not in diagnosing invisible traits, but in shaping visible routines." This approach empowers instructional designers to take full responsibility for student outcomes. Too often, educators blame students for disengagement or failure, attributing it to unmeasurable traits like "lack of motivation" or "poor character." This mindset shifts responsibility away from us, undermining our ability to create impactful learning experiences. Instead, by focusing on designing instruction that reinforces desired behaviors, we can actively shape student success.',
      "Dr. Janio argues that instructional designers often err by attributing classroom failures to unmeasurable factors like students' internal traits or backgrounds, rather than focusing on observable behaviors. This misstep leads to overlooking students' actual learning needs and risks letting them slip through the cracks. As Janio states, \"We can't assess generalizations, but we keep trying. We assume students from certain backgrounds need different expectations or leniency. They may need support, but what they need is not our assumptions but our action—not our intentions but our design.\" By centering our efforts on measurable behaviors, we can create targeted, actionable instructional strategies that foster student success without relying on vague stereotypes or untestable assumptions.",
      "While I support Janio's behaviorist approach, I believe instructional design should also account for students' individual desires and personalities to ensure inclusivity. Janio's analogy of working with a single AI doesn't fully capture the diversity of a classroom, where students respond uniquely to instructional inputs. Even with well-designed reinforcement strategies, outliers—students who don't conform to expected behaviors—may emerge. To address this, we could advocate for systemic changes, such as smaller class sizes, progress-based assessments over binary pass/fail systems, or curricula tailored to individual interests. These adjustments would enhance the behaviorist framework, enabling instructional designers to create dynamic, responsive learning environments where all students can thrive.",
    ],
  },
  {
    title: "Week 6: Constructivism, Cognitivism, and the Role of Time",
    date: "Week 6",
    content: [
      "In reflecting on the readings by Oakley et al. (2025), Duffy and Raymer (2010), and Wilson (2018), I'm struck by how constructivism and cognitivism offer complementary lenses for understanding learning, especially in an age where AI tools are increasingly prevalent. These theories emphasize the internal processes of knowledge construction and cognitive development, moving beyond mere observable outcomes to foster deeper, more meaningful engagement. However, they also raise questions about time, flexibility, and the risks of overemphasizing certain aspects of learning.",
      'One aspect that stands out to me is the role of time in effective learning. As argued in "The Memory Paradox," our brains require active knowledge-building to avoid atrophy, even—or especially—in an AI-driven world. They advocate for integrating AI as a supportive tool rather than a replacement for human cognition. I see this as particularly relevant in educational structures like American universities, where courses are typically confined to fixed semesters (e.g., 16 weeks), with limited options for acceleration like summer sessions or 8-week formats. But is this one-size-fits-all approach sufficient for every learner? Not all students process information at the same pace; some may need more time to internalize complex concepts through reflection and experimentation, as highlighted in constructivist approaches. Duffy and Raymer\'s practical guide to inquiry-based learning underscores this by promoting student-driven exploration, which inherently requires flexible timelines to allow for iterative discovery and error correction. Without such adaptability, learners might resort to AI for quick fixes, undermining the cognitive "muscle-building" that both theories champion. To address this, educators could experiment with modular course designs or competency-based progression, where students advance based on mastery rather than calendar dates, ensuring AI enhances rather than supplants personal growth.',
      'What draws me to both cognitivism and constructivism is their shared focus on the "why" behind learning—the internal mechanisms that drive understanding. Cognitivism, with its emphasis on mental processes like memory, attention, and problem-solving, aligns well with Oakley\'s discussion of how AI can offload rote tasks, freeing cognitive resources for higher-order thinking. Constructivism, as Wilson describes, builds on this by positioning learning as an active, authentic process where learners construct knowledge through social interaction and real-world application. For instance, Duffy and Raymer provide a rationale for inquiry-based methods that encourage learners to build schemas from personal experiences, rather than passively receiving information. This contrasts with behaviorism, which, while useful for measuring observable behaviors, often overlooks these internal dynamics. I agree that behaviors are quantifiable, but fixating on them risks ignoring the journey to those outcomes.',
      'This leads me to Goodhart\'s Law: "When a measure becomes a target, it ceases to be a good measure." There\'s room to discuss how applicable this law is universally, but I feel that in educational contexts dominated by behavioral metrics—like grades or test scores—students might "game the system" by memorizing shortcuts or using AI to mimic success without developing underlying habits or conceptual depth. Wilson warns against superficial learning in constructivism, advocating for authentic tasks that resist such shortcuts, while cognitivism reminds us to monitor how information is processed and retained. Without careful oversight, any theory can falter: an overemphasis on results (e.g., in behaviorist-inspired assessments) encourages corner-cutting, potentially leaving graduates ill-equipped for real-world challenges. Conversely, an excessive focus on individualized methods and processes, as in pure constructivism, could lead to fragmented curricula where exceptions overshadow general principles, making it hard to scale effective instruction across diverse groups.',
      "Ultimately, a balanced approach—blending cognitivism's structured cognitive strategies with constructivism's emphasis on active, contextual learning—seems ideal, especially when augmented by AI. This could involve AI-assisted simulations for inquiry-based projects while ensuring students reflect on their cognitive processes to build lasting knowledge. How might we redesign assessments to value both process and product without falling into these pitfalls? I'd love to hear others' thoughts on implementing this in practice.",
    ],
  },
  {
    title: "Week 7: Authentic Learning and Knowledge Types",
    date: "Week 7",
    content: [
      'This week, I collected a number of quotes from the readings that sparked my interest. Before diving into the specific quotes, I want to share an idea I\'ve been considering about the nature of knowledge, which I believe connects to authentic learning. In many languages, distinct terms differentiate types of knowledge. For example, in Spanish, "saber" refers to factual or applied knowledge, such as stating a fact or completing a task, while "conocer" denotes familiarity with a person, place, or thing. This distinction is echoed in German with "wissenschaft" (formal knowledge) and "kenntnis" (experiential familiarity). I recently read Boys Adrift by Leonard Sax (2016), which argues that modern education overemphasizes "wissenschaft" at the expense of "kenntnis." Authentic learning, as discussed in the readings, seeks to address this imbalance by prioritizing experiential learning through realistic problem scenarios, simulations, or other applied contexts (Cognition and Technology Group at Vanderbilt [CTGV], 1993).',
      "Below, I highlight three quotes from the readings that resonated with me and connect them to my reflections on authentic learning.",
      'Quote 1: "Furthermore, though schooling seeks to encourage problem solving, it disregards most of the inventive heuristics that students bring to the classroom… [S]ome students feel it necessary to disguise effective strategies so that teachers believe the problems have been solved in the approved way." (Brown et al., 1989, p. 37, citing Lave, 1988)',
      'This quote from Brown, Collins, and Duguid (1989) critiques the rigid learning culture in schools, which often prioritizes prescribed methods over student ingenuity. Having studied learning theories recently, I see this as reinforcing a behaviorist mindset, where the focus is on specific inputs and outputs rather than fostering creative problem-solving. I\'ve experienced classes where I felt constrained to solve problems in a "correct" way, which stifled my creativity. Authentic learning, by contrast, encourages students to develop their own strategies, making the process more meaningful and relevant. Allowing students to choose their approach, while providing guidance when needed, aligns with a more flexible, student-centered pedagogy.',
      'Quote 2: "We have suggested to teachers that they allow students to guide the course of their learning to the extent that students are able. In trying to adopt this approach with their students, teachers report that one of the biggest challenges is knowing when students really need guidance versus when students are struggling in a constructive way with a problem or issue." (CTGV, 1993, p. 64)',
      'This quote from the Cognition and Technology Group at Vanderbilt (1993) highlights the delicate balance teachers must strike in authentic learning environments. While authentic learning requires a more hands-off approach, teachers remain essential as guides, helping students navigate challenges efficiently. This resonates with my view that teachers should facilitate "assembly" by providing resources and support to help students achieve their goals. The challenge lies in discerning when to intervene and when to allow productive struggle, ensuring students develop both independence and competence.',
      'Quote 3: "We note in several articles that our primary goal has not been to increase scores on typical tests of student achievement because most of these tests focus on isolated bits of skill and knowledge." (CTGV, 1993, p. 66)',
      "This response to a question about assessment in the CTGV (1993) article is particularly thought-provoking. It challenges the reliance on traditional tests, which often measure fragmented knowledge rather than deep understanding. This connects to a recent discussion with Dr. Jarek Janio, where we explored the limitations of standardized test scores in assessing meaningful learning. The more I reflect on this, the more I believe that systemic changes, such as adopting authentic learning principles, are necessary to prioritize holistic understanding over rote memorization.",
      'By allowing students to engage with real-world problems and develop their own strategies, educators can bridge the gap between "wissenschaft" and "kenntnis," creating a more balanced and effective learning environment.',
    ],
  },
  {
    title: "Week 8: Navigating Learning Theories",
    date: "Week 8",
    content: [
      "Sorry for posting the discussion starter so late in the day. I've been flying all day so I wasn't able to get this done as early as I would have liked. That may also be why my thoughts are more scattered than I would have liked. This is compounded by the fact that it felt like there was so much to absorb and so many perspectives to consider in this week's readings.",
      "I feel like in past weeks, I've been able to grasp the concepts we're learning quite well. But after going through several readings this week, my understanding feels a mile wide but only an inch deep. If you're feeling overwhelmed like I was, I'd recommend starting with the Reeves and Reeves (2015) article, \"Learning.\" It provides an overview of where several learning theories evolved from without diving too deeply into the details, and it includes relevant examples of each theory's application. Next, I'd suggest the Wagner and McCombs (1995) article, which outlines principles to shift focus from the instructor to the learner. I also read Chapter 6 in Driscoll (2018) from Trends and Issues in Instructional Design and Technology and the Perkins and Salomon (1989) article, both of which delve deeper into learning theories—Perkins and Salomon, for instance, explore how cognitive skills might be context-bound, challenging us to think about knowledge transfer beyond specific situations.",
      "Having encountered so many perspectives on learning theories this week, I don't feel I can cover them all adequately, so to kick off the discussion, I'll touch on a few interesting points I'd like to hear your thoughts on. I also have some questions to help sharpen our understanding.",
      "The first point was sparked by a quote in the Reeves and Reeves article, which discusses the evolution of learning theories and a shift toward emphasizing the individual over the group. It states: \"An environment scan on the future of learning suggests that learning opportunities will be increasingly ubiquitous, mobile, and tailored to 'just for me, just for now.' On the face of it, this seems positive. But when witnessing a family of four at dinner in a restaurant all individually 'interacting' with their own smart phones and interactive pads without any evident conversation among them, one has to wonder what is being learned.\" This serves as a good warning about the dangers of overfocusing on the individual in learning. On one hand, tailoring experiences to individuals can make education more effective. On the other, does this disconnect learners from real-world applications and social interactions? What are your thoughts?",
      "Another point comes from the Wagner and McCombs article, which outlines twelve learner-centered psychological principles. Principle five, on motivational influences, stood out to me the most. It highlights five key factors: self-awareness and beliefs about personal control, clarity of personal values, personal expectations, general state of mind, and the resulting motivation to learn. I've often struggled with maintaining motivation, and seeing these factors laid out has helped me reflect on past experiences where they positively or negatively impacted my learning. Which principle from this article resonated with you, and why?",
      "Finally, I'm grappling with recognizing the strengths and weaknesses of each learning theory—like drinking from a firehose this week. While I'd encountered several theories before, Chapter 6 in Driscoll introduced many more that I still struggle to fully grasp. To help, one application question in the chapter asks you to select three theories and describe activities aligned with them. For example, adhering to behaviorism might involve drill-and-practice exercises with immediate feedback, like flashcards for memorizing unit costs and conversions. I won't ask you to cover three, but I'd love to hear your example for at least one theory to better understand practical applications. Excited to hear your thoughts!",
    ],
  },
  {
    title: "Week 9: Learning Theories and Individual Focus",
    date: "Week 9",
    content: [
      "Sorry for posting the discussion starter so late in the day. I've been flying all day so I wasn't able to get this done as early as I would have liked. That may also be why my thoughts are more scattered than I would have liked. This is compounded by the fact that it felt like there was so much to absorb and so many perspectives to consider in this week's readings.",
      "I feel like in past weeks, I've been able to grasp the concepts we're learning quite well. But after going through several readings this week, my understanding feels a mile wide but only an inch deep. If you're feeling overwhelmed like I was, I'd recommend starting with the Reeves and Reeves (2015) article, \"Learning.\" It provides an overview of where several learning theories evolved from without diving too deeply into the details, and it includes relevant examples of each theory's application. Next, I'd suggest the Wagner and McCombs (1995) article, which outlines principles to shift focus from the instructor to the learner. I also read Chapter 6 in Driscoll (2018) from Trends and Issues in Instructional Design and Technology and the Perkins and Salomon (1989) article, both of which delve deeper into learning theories—Perkins and Salomon, for instance, explore how cognitive skills might be context-bound, challenging us to think about knowledge transfer beyond specific situations.",
      "Having encountered so many perspectives on learning theories this week, I don't feel I can cover them all adequately, so to kick off the discussion, I'll touch on a few interesting points I'd like to hear your thoughts on. I also have some questions to help sharpen our understanding.",
      "The first point was sparked by a quote in the Reeves and Reeves article, which discusses the evolution of learning theories and a shift toward emphasizing the individual over the group. It states: \"An environment scan on the future of learning suggests that learning opportunities will be increasingly ubiquitous, mobile, and tailored to 'just for me, just for now.' On the face of it, this seems positive. But when witnessing a family of four at dinner in a restaurant all individually 'interacting' with their own smart phones and interactive pads without any evident conversation among them, one has to wonder what is being learned.\" This serves as a good warning about the dangers of overfocusing on the individual in learning. On one hand, tailoring experiences to individuals can make education more effective. On the other, does this disconnect learners from real-world applications and social interactions? What are your thoughts?",
      "Another point comes from the Wagner and McCombs article, which outlines twelve learner-centered psychological principles. Principle five, on motivational influences, stood out to me the most. It highlights five key factors: self-awareness and beliefs about personal control, clarity of personal values, personal expectations, general state of mind, and the resulting motivation to learn. I've often struggled with maintaining motivation, and seeing these factors laid out has helped me reflect on past experiences where they positively or negatively impacted my learning. Which principle from this article resonated with you, and why?",
      "Finally, I'm grappling with recognizing the strengths and weaknesses of each learning theory—like drinking from a firehose this week. While I'd encountered several theories before, Chapter 6 in Driscoll introduced many more that I still struggle to fully grasp. To help, one application question in the chapter asks you to select three theories and describe activities aligned with them. For example, adhering to behaviorism might involve drill-and-practice exercises with immediate feedback, like flashcards for memorizing unit costs and conversions. I won't ask you to cover three, but I'd love to hear your example for at least one theory to better understand practical applications. Excited to hear your thoughts!",
    ],
  },
  {
    title: "Week 10: Navigating Technological Change",
    date: "Week 10",
    content: [
      "This week's readings have prompted me to reflect on how I will navigate the relentless pace of technological change in my career as an instructional technologist. At the core of our work must always remain the learner—ensuring that every decision enhances access, engagement, and outcomes. Yet I find myself grappling with a critical impasse: when, if ever, should we shift focus inward to develop our own skills, knowing that such investment ultimately serves the learner?",
      'The article "The Song Remains the Same" frames this dilemma as a constant choice facing educators with each technological shift: upgrade and invest time in mastering new tools, or continue with familiar systems to preserve immediate productivity. Opting for the status quo may feel efficient in the short term, but it carries two long-term costs. First, it leaves untapped the potential of new features to streamline workflows and enrich instruction. Second, it creates a widening gap between early adopters—who gain measurable productivity advantages—and those who lag behind.',
      'As Kling and Merrifield aptly describe, this dynamic constitutes "a race between individuals in their levels of capabilities, but it is a race whose terms are affected by technological advancement". The track is growing steeper and more crowded, with AI-driven platforms, immersive environments, and adaptive analytics emerging at an accelerating rate. Expecting practitioners to master every innovation is unrealistic; burnout and diminished instructional quality would surely follow.',
      "This reality reframes the central question: not whether we must evolve alongside technology, but how we can cultivate our expertise without compromising the learner experience. Strategic approaches might include:",
      "Curated, just-in-time learning: Prioritizing tools with clear pedagogical return on investment, supported by micro-credentials or peer learning communities.",
      "Protected professional time: Advocating for institutional policies that allocate dedicated hours for skill development, treating it as core to the role rather than an add-on.",
      "Iterative experimentation: Piloting innovations in low-stakes settings, gathering learner feedback early to refine applications before full implementation.",
      'By proactively managing our growth, we transform the "race" from a threat into an opportunity—equipping ourselves to design more responsive, equitable, and impactful learning environments. How are others in the field structuring their professional development to stay ahead without losing sight of the learner? I\'d like to hear your thoughts.',
    ],
  },
  {
    title: "Week 11: Human Performance Technology and Checklists",
    date: "Week 11",
    content: [
      'I found it amusing that this week\'s topic, human performance technology (HPT), opened with a reading on the power of checklists. When I hear "technology," my mind leaps to AI, space exploration, or digital media like streaming and video games. A checklist, by contrast, feels almost too modest to qualify as groundbreaking. Yet the article convinced me otherwise, revealing HPT\'s true essence. The Oxford dictionary defines technology as "the application of scientific knowledge for practical purposes, especially in industry." Under this lens, HPT is less about inventing flashy tools and more about applying diverse knowledge to boost performance. Some applications are simple, like Gawande\'s checklist; others are intricate and iterative, as in the models from Wilmoth, Prigmore, and Bray. Either way, we gain a broad toolkit to close the gap between ideal and actual results (Pershing, 2006).',
      'Knowing when and how to intervene emerged as a recurring theme across the readings. "Interventions" refer to deliberate changes designed to enhance performance, typically after a thorough problem evaluation. Our instinct might be to default to training, but the options are far richer. For instance, an organization may lack the resources needed for ideal performance, as illustrated in the kayak company case (Martin et al., 2009). Training alone won\'t suffice; additional resources must be supplied. Alternatively, leadership might exaggerate a minor issue and demand training where the return on investment is negligible. Here, the intervention involves guiding leaders to reprioritize and realign goals. Just as ecologists intervene in diverse ways to restore habitats and species, HPT practitioners deploy varied strategies to help organizations achieve their desired outcomes.',
      'The "HPT Models" chapter presents several frameworks, emphasizing that no single model is universally correct; discretion is essential when selecting one for a given context. I found the traditional model particularly illuminating (see attached image). Its five core categories—performance analysis, cause analysis, intervention selection/design/development, implementation/change, and evaluation—provide a clear roadmap. We begin by examining results, aligning with Pershing\'s principle that HPT must focus first and last on outcomes. Only then do we probe causes, select interventions, implement changes, and evaluate continuously. This iterative loop ensures decisions remain grounded in evidence. Grouping actions into these high-level stages clarifies where to direct effort and keeps the process systematic.',
    ],
  },
];

const references: Reference[] = [
  {
    id: "januszewski2008",
    citation:
      "Januszewski, A., & Molenda, M. (2008). Definition. In Educational Technology: A Definition with Commentary (pp. 1–14). Routledge.",
  },
  {
    id: "januszewski2008book",
    citation:
      "Januszewski, A., & Molenda, M. (Eds.). (2008). Educational technology: A definition with commentary. Routledge.",
  },
  {
    id: "reiser2018",
    citation:
      "Reiser, R. A. (2018). What field did you say you were in? Defining and naming our field. In R. A. Reiser & J. V. Dempsey (Eds.), Trends and Issues in Instructional Design and Technology (4th ed., pp. 1–8). Pearson.",
  },
  {
    id: "reiser2018book",
    citation:
      "Reiser, R. A., & Dempsey, J. V. (Eds.). (2018). Trends and issues in instructional design and technology (4th ed.). Pearson.",
  },
  {
    id: "spector2008",
    citation:
      "Spector, J. M. (2008). Theoretical foundations. In J. M. Spector, M. D. Merrill, J. V. Merriënboer, & M. P. Driscoll (Eds.), Handbook of Research on Educational Communications and Technology (3rd ed., pp. 21–28). Routledge.",
  },
  {
    id: "spector2008book",
    citation:
      "Spector, J. M., Merrill, M. D., van Merriënboer, J. J. G., & Driscoll, M. P. (Eds.). (2008). Handbook of research on educational communications and technology (3rd ed.). Routledge.",
  },
  {
    id: "bichelmeyer2005",
    citation:
      "Bichelmeyer, B. A. (2005). The cultures of contemporary instructional design scholarship, part one: Developments based on behavioral and cognitive science foundations. Educational Technology, 45(5), 3–10.",
  },
  {
    id: "branch2012",
    citation:
      "Branch, R. M., & Merrill, M. D. (2012). Characteristics of instructional design models. In R. A. Reiser & J. V. Dempsey (Eds.), Trends and issues in instructional design and technology (3rd ed., pp. 8–16). Pearson.",
  },
  {
    id: "driscoll2000",
    citation:
      "Driscoll, M. P. (2000). Psychology of learning for instruction (2nd ed.). Allyn & Bacon.",
  },
  {
    id: "merrill2002",
    citation:
      "Merrill, M. D. (2002). First principles of instruction. Educational Technology Research & Development, 50(3), 43–59.",
  },
  {
    id: "molenda1996",
    citation:
      "Molenda, M., Pershing, J. A., & Reigeluth, C. M. (1996). Designing instructional systems. In R. L. Craig (Ed.), The ASTD training and development handbook (4th ed., pp. 266–280). McGraw-Hill.",
  },
  {
    id: "reigeluth1999",
    citation:
      "Reigeluth, C. M. (Ed.). (1999). Instructional-design theories and models: A new paradigm of instructional theory (Vol. II). Lawrence Erlbaum Associates.",
  },
  {
    id: "spector2016",
    citation:
      "Spector, J. M. (2016). The future of the field is not design. Educational Technology, 56(1), 3–8.",
  },
  {
    id: "brown1989",
    citation:
      "Brown, J. S., Collins, A., & Duguid, P. (1989). Situated cognition and the culture of learning. Educational Researcher, 18(1), 32–42.",
  },
  {
    id: "ctgv1993",
    citation:
      "Cognition and Technology Group at Vanderbilt. (1993). Anchored instruction and situated cognition revisited. Educational Technology, 33(3), 52–70.",
  },
  {
    id: "sax2016",
    citation:
      "Sax, L. (2016). Boys adrift: The five factors driving the growing epidemic of unmotivated boys and underachieving young men. Basic Books.",
  },
];

export default function Writings() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? writings.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === writings.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-[#990000] mb-4 text-center">
          My Writings on Instructional Systems Technology
        </h1>
        <p className="text-center text-gray-600 mb-12">
          A collection of reflections and insights
        </p>

        <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Carousel Container */}
          <div className="relative h-[600px] md:h-[700px]">
            <div
              className="flex transition-transform duration-500 ease-in-out h-full"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {writings.map((writing, index) => (
                <div
                  key={index}
                  className="min-w-full px-8 md:px-12 py-12 pb-16 flex flex-col overflow-y-auto"
                >
                  <div className="max-w-3xl mx-auto">
                    {writing.date && (
                      <p className="text-sm text-[#990000] font-medium mb-3">
                        {writing.date}
                      </p>
                    )}
                    <h2 className="text-3xl md:text-4xl font-bold text-[#990000] mb-6">
                      {writing.title}
                    </h2>
                    <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                      {writing.content.map((item, pIndex) =>
                        typeof item === "string" ? (
                          <p key={pIndex}>{item}</p>
                        ) : (
                          <div
                            key={pIndex}
                            className="my-8 flex justify-center"
                          >
                            <Image
                              src={item.src}
                              alt={item.alt}
                              width={800}
                              height={600}
                              className="rounded-lg shadow-md max-w-full h-auto"
                            />
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#990000] p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-10"
            aria-label="Previous writing"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#990000] p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-10"
            aria-label="Next writing"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Dot Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {writings.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-[#990000] w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to writing ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Writing Counter */}
        <div className="text-center mt-6 text-gray-600">
          <span className="font-medium">
            {currentIndex + 1} of {writings.length}
          </span>
        </div>

        {/* References Section */}
        {references.length > 0 && (
          <div className="mt-16 bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#990000] mb-6">
              References
            </h2>
            <div className="space-y-4">
              {references.map((ref, index) => (
                <div
                  key={ref.id}
                  className="flex gap-4 pb-4 border-b border-gray-200 last:border-b-0"
                >
                  <span className="text-[#990000] font-semibold min-w-[3rem]">
                    [{index + 1}]
                  </span>
                  <div className="flex-1">
                    {ref.url ? (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 hover:text-[#990000] transition-colors duration-200 leading-relaxed"
                      >
                        {ref.citation}
                      </a>
                    ) : (
                      <p className="text-gray-700 leading-relaxed">
                        {ref.citation}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
