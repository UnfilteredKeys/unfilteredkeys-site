// Blog posts. Add new posts to the top or bottom; the index sorts newest first.
// Body blocks support inline **bold**, *italic* and [text](/link) markup.
export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string };

export interface PostFaq { q: string; a: string }

export interface Post {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  date: string; // ISO yyyy-mm-dd
  excerpt: string;
  readTime: string;
  body: PostBlock[];
  faqs: PostFaq[];
  disclaimer?: string;
}

const CALENDLY = "https://calendly.com/shalanda-securechoicelending/30min";
const p = (text: string): PostBlock => ({ type: "p", text });
const h2 = (text: string): PostBlock => ({ type: "h2", text });

export const posts: Post[] = [
  {
    slug: "va-loan-denied-manual-underwrite",
    title: "\u201CWe Can't Get You Approved.\u201D Before You Believe That, Read This.",
    seoTitle: "VA Loan Denied? What a Manual Underwrite Can Do | Keys by Shalanda",
    metaDescription:
      "Told your VA loan can't be approved? Here's what really happened, what makes or breaks a manual underwrite, and why a no from one lender isn't always final.",
    date: "2026-12-05",
    excerpt:
      "A no from one lender is not always a no. Here's what really happens behind the scenes, and what makes or breaks a VA file.",
    readTime: "7 min read",
    body: [
      p("*Grab a coffee. I'll walk you through it the way I would if you were sitting across from me.*"),
      p("So you finally got the call. Maybe it was your lender, maybe it was your agent passing along the news. *\u201CI'm sorry, we can't get this approved.\u201D*"),
      p("And just like that, the house you'd already pictured your kids in feels gone."),
      p("I want you to hear this first: **a no from one lender is not always a no.**"),
      p("I've sat with a lot of veterans in this exact spot. Good people. People who served, who work hard, who pay their bills. They had a rough year once, or their credit file is thin, or the numbers are just a little tight. And somebody told them it couldn't be done."),
      p("Here's what often happened behind the scenes. Most loans get checked by a computer program first. It reads your credit, your income and your debts in about four seconds. When it can't approve you on its own, it doesn't actually say no. It flags your file for a real person to review by hand. That's called a manual underwrite."),
      p("But a lot of lenders don't do manual underwrites. It takes more time, more skill, and more work to build the file. So when the computer won't approve it, they stop there, and you hear \u201Cdenied.\u201D"),
      p("Your file may never have had a real chance to be looked at."),
      h2("What a Real Review Looks Like"),
      p("When a file is manually underwritten, an underwriter reviews everything by hand using [VA's rules](/va-loan-texas). That person isn't looking for a reason to say no. They're looking for a reason to say yes that they can stand behind."),
      p("My job is to hand them that reason, clearly, before they even have to ask."),
      h2("What Makes an Underwriter Say Yes"),
      p("**You've got breathing room every month.** VA cares about something called residual income, which is the money left over after your house payment, your bills and normal living costs. It's VA's way of asking, *Can this family actually live?* Not just pay the mortgage, but buy groceries and fix the car. If your debts run high compared to your income (over 41%), VA wants to see that breathing room at least 20% above their minimum. When it's there, it carries a lot of weight."),
      p("**Your last 12 months are clean.** I'm going to be real with you: the underwriter cares way more about this past year than about whatever happened back then. If you've paid your rent, your car and your cards on time lately, that tells them who you are *now*."),
      p("**Your new payment isn't a big jump.** If you're paying $1,800 in rent and your new house payment is close to that, you've basically been proving you can do this for months already. That matters."),
      p("**You've been steady at work.** Around two years in the same line of work. And yes, your military time counts."),
      p("**You've got a little cushion.** VA doesn't require savings. But a few months of money in the bank tells the underwriter that one surprise bill won't knock you down."),
      p("**Your income goes further than it looks.** VA disability pay and housing allowance aren't taxed, so every one of those dollars stretches. Underwriters know that."),
      p("**You told the truth about the hard stuff.** Life happens. Divorce, a medical bill, a job that disappeared. A good explanation letter isn't a sob story. It's simple: here's what happened, here's why, and here's what's different now. I'll help you write it."),
      h2("What Quietly Sinks a File"),
      p("These are the ones that break my heart, because most of them are avoidable:"),
      p("**A late payment in the last year,** especially on rent. One can sometimes be explained. A pattern is hard to overcome."),
      p("**Buying something big in the middle of the process.** I know the new house needs furniture. Please, *please* wait until after closing. New debt can undo an approval."),
      p("**Cash you can't trace.** If money shows up in your account and there's no paper trail, the underwriter can't use it, even if it's legitimately yours."),
      p("**An old government debt.** A defaulted federal student loan, for example, shows up in a database every lender has to check. It has to be handled first. Good news: it usually *can* be handled."),
      p("**Timing that's just a little too soon.** After a Chapter 7 bankruptcy or a foreclosure, it's generally about two years. In a Chapter 13, it's usually about 12 months of on-time plan payments plus your trustee's okay. Sometimes the answer isn't no, it's \u201Cnot yet.\u201D"),
      p("**A story that doesn't match the paperwork.** If the letter says one thing and the bank statements say another, trust breaks down fast."),
      p("**A loan officer who just hits submit and hopes.** A manual file isn't a form. It's a case. Someone has to build it."),
      h2("That's What I Do"),
      p("I don't process files. I build them."),
      p("Before your file ever lands on an underwriter's desk, I've already run your numbers, checked your residual income, pulled together every strength you have, and written a summary that says: *Here's this family. Here's why this makes sense. Here's the proof.* By the time the underwriter opens it, most of their questions already have answers."),
      p("That's the difference between a file that gets \u201Cconditioned to death\u201D (buried in endless requests for more documents) and a file that closes."),
      h2("If You're an Agent Reading This"),
      p("You already know how this goes. Your buyer is perfect for the house, the seller accepts, and then the lender calls: *\u201CWe can't get this one approved.\u201D* Or worse, it drags for three weeks of \u201Cwe need one more thing\u201D before they say it. And you're the one stuck in the middle with a buyer in tears and a seller losing patience."),
      p("Here's what I want you to know: manual VA files don't scare me. They're a big part of what I do. I'll tell you upfront whether a file is strong, fixable, or not ready yet, *before* you write the offer, so you're never blindsided. You'll hear from me directly. You won't be chasing updates."),
      p(`If you've got a veteran buyer that another lender passed on, or one you're just not sure about, call me. [Let's look at it together](${CALENDLY}).`),
      h2("If You've Already Been Told No"),
      p("Ask your lender one question: *\u201CDid a person actually review my file, or did it stop at the computer?\u201D*"),
      p("If it stopped at the computer, your answer may not be final. Send me what you have. I'll give you a straight, honest answer. And if it really is \u201Cnot yet,\u201D I'll tell you exactly what to work on so we can get there."),
    ],
    faqs: [
      { q: "Does a manual underwrite take longer?", a: "Usually a little, because a real person is reviewing it. We'll plan for it from day one." },
      { q: "Is there a minimum credit score for VA loans?", a: "VA doesn't set one. Lenders do, and many set a higher bar for manual files. Let's look at yours." },
      { q: "Can I buy a home after a bankruptcy?", a: "Often, yes, once enough time has passed and your credit since then has been clean." },
      { q: "Can you help me write my explanation letter?", a: "Yes. That's part of building your file." },
    ],
    disclaimer:
      "Educational only. Not a commitment to lend. Every file is different, and all loans are subject to credit approval and program guidelines. Shalanda Smith, NMLS #554554 | Secure Choice Lending, NMLS #1689518. Equal Housing Opportunity.",
  },
];

export const sortedPosts = () => [...posts].sort((a, b) => b.date.localeCompare(a.date));
export const getPost = (slug: string) => posts.find((x) => x.slug === slug);
export const formatPostDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
