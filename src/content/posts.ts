import { BOOKING_LINKS } from "@/lib/bookingLinks";

// Blog posts. Add new posts to the top or bottom; the index sorts newest first.
// Body blocks support inline **bold**, *italic* and [text](/link) markup.
export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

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
  readNextSlug?: string;
}

const p = (text: string): PostBlock => ({ type: "p", text });
const h2 = (text: string): PostBlock => ({ type: "h2", text });

export const posts: Post[] = [
  {
    slug: "va-new-construction-vs-renovation-loan",
    title: "Is New Construction Right for You?",
    seoTitle: "Is New Construction Right for You? A VA Buyer's Guide in Texas | Keys by Shalanda",
    metaDescription: "Before you sign at the model home: the tax jump, warranty gaps and exit plan nobody mentions, plus how a renovation loan can make an older home yours.",
    date: "2026-12-15",
    excerpt: "A brand-new home is tempting after PCS orders. Here's what the model home doesn't tell you, and another path worth a look.",
    readTime: "7 min read",
    readNextSlug: "va-loan-denied-manual-underwrite",
    body: [
      p("*Pull up a chair. This one's for anyone standing in a model home right now, feeling the pull.*"),
      h2("The Pull Is Real"),
      p("You just got PCS orders. You'll likely be at this duty station four or five years, and you want a home that feels like a fresh start. Nobody else's scuffs on the walls. Nobody else's carpet."),
      p("Then you walk into the model home. It smells like new paint. The agent tells you it only takes a small deposit to hold your lot. There are builder incentives: help with closing costs, a rate buydown, maybe even money toward paying off a car or a credit card."),
      p("I get it. I'd be tempted too. But I've closed enough of these to know what shows up after the keys, and nobody at the model home is paid to tell you."),
      h2("What the Model Home Doesn't Tell You"),
      p("**1. The tax jump.** When you buy a brand-new home, the first property tax bill is often based on the lot alone, because the house wasn't finished when the county last valued it. Your lender sets up your escrow (the account that pays your taxes and insurance from your monthly payment) using that lower number."),
      p("Then the county values the finished house. Your taxes go up, and your escrow comes up short. Your payment rises twice: once for the higher taxes going forward, and again to make up the shortage. That shortage is usually spread over the next 12 months, so you can feel it for a full year. Depending on the county, the jump can be hundreds of dollars a month."),
      p("*What I'd do:* Ask for the tax estimate based on the finished home's value, not the lot. Budget for that number from day one."),
      p("**2. The incentive comes with strings.** Many builder incentives only apply if you use the builder's own lender. That isn't automatically bad, but it means nobody is comparing that offer to anything else. An incentive can look generous and still cost you more over the life of the loan."),
      p("*What I'd do:* Get the builder's loan estimate in writing, then ask an independent broker to quote the same loan. Compare the full picture, not just the incentive."),
      p("**3. The warranty is only as good as the follow-through.** New homes come with a builder warranty. Builders have been in the news over warranty disputes, and when something goes wrong, you're the one making the calls. The people who sold you the home have moved on to the next sale."),
      p("*What I'd do:* Read the warranty before you sign. Know what's covered, for how long, and how to file a claim. Get an independent inspection before closing and again before the one-year warranty ends."),
      p("**4. Maintenance nobody budgeted for.** New doesn't mean free. Lawns, sprinklers, gutters and HVAC filters still need care. In an HOA community, there may be strict rules about your yard, fence, paint colors and what you can park in the driveway. Break them and the fines add up."),
      p("*What I'd do:* Ask for the HOA rules, fees and fine schedule before you sign. Set aside money every month for upkeep."),
      p("**5. Your exit strategy.** This is the one nobody talks about. In four or five years, new orders come. Now you either sell or become a landlord."),
      p("If you sell, you may be competing with the builder down the street, who is still offering brand-new homes with incentives. That's tough competition for a home that's no longer new."),
      p("If you rent it out, you're a landlord from another duty station. And part of your VA entitlement (the VA's backing that lets you buy with VA) stays tied up in that home. You may still be able to buy your next home with VA using what's left, but plan for it now."),
      p("*What I'd do:* Before you sign, ask: *\"If I get orders in four years, what's my plan?\"* Look at what resale homes in that community sell for compared with new ones."),
      h2("The Other Path: Buy the Neighborhood, Then Make It Yours"),
      p("What if you bought in an established neighborhood you love, with mature trees, a short commute and resale homes that hold their value, and then made the house feel new?"),
      p("That's what a renovation loan does. It rolls the price of the home and the cost of the updates into one loan. Renovation versions exist for VA, FHA and conventional buyers, and each has its own rules."),
      p("**What you can do with it:**"),
      { type: "ul", items: ["Replace the flooring", "Paint inside and out", "Remodel the kitchen", "Update the bathrooms"] },
      p("**How it works, in plain English:**"),
      { type: "ul", items: ["You pick the home and get bids from a contractor for the work.", "The appraiser values the home as it will be after the updates, not as it is today. That's the \"after-improved value.\"", "You close on the purchase like any other home loan.", "The renovation money goes into an account and is paid to the contractor as the work gets done."] },
      p("You move into a home that feels new, in a neighborhood that's already proven, and you chose every finish. With AI design tools, you and your agent can mock up the kitchen before you ever make an offer. Dream big, then let's see what the numbers support."),
      h2("Before You Sign at the Model Home"),
      p("Ask these five questions:"),
      { type: "ul", items: ["What will my taxes be once the finished home is valued, not just the lot?", "Is this incentive tied to using your lender? What does it look like if I don't?", "What does the warranty cover, for how long, and how do I file a claim?", "Can I see the HOA rules, fees and fine schedule?", "If I get orders in four years, what do resale homes here sell for?"] },
      p("New construction can be the right call. It just should be a choice you make with your eyes open, not one the incentives make for you."),
      h2("If You're an Agent Reading This"),
      p("Your buyer trusts you to see around corners. Walk them through the tax jump and the exit plan before they fall for the model home. If they'd be happier in an established neighborhood, bring me in early and we'll look at a renovation loan together. You keep the client, and they get a home that fits."),
      h2("Let's Talk It Through"),
      p(`Weighing new construction against a home you can make your own? [Book a free 30-minute call](${BOOKING_LINKS.homebuyer}) and we'll look at both paths with your real numbers.`),
    ],
    faqs: [
      { q: "Can I use a VA loan to buy new construction?", a: "Yes. The builder and the home have to meet VA's requirements, so ask about that early." },
      { q: "Do I have to use the builder's lender to get the incentives?", a: "Some builders tie incentives to their lender. You're always free to compare. Get both offers in writing." },
      { q: "Can I use a VA loan to renovate a home?", a: "Yes. VA, FHA and conventional all have renovation loan options, each with its own rules. Let's see which fits." },
      { q: "What happens to my VA entitlement if I keep my home as a rental?", a: "Part of it stays tied to that loan. You may still have enough left to buy again. Let's look at your Certificate of Eligibility together." },
    ],
    disclaimer: "Educational only. Not a commitment to lend. Every file is different, and all loans are subject to credit approval and program guidelines. Shalanda Smith, NMLS #554554 | Secure Choice Lending, NMLS #1689518. Equal Housing Opportunity.",
  },
{
  slug: "va-loan-military-allotment",
  "title": "The $900 That Cost Me a Loan, and Why I'd Handle It the Same Way Again",
  "seoTitle": "Military Allotments & VA Loans: The $900 That Cost Me a Loan | Keys by Shalanda",
  "metaDescription": "A $900 allotment on one service member's LES changed everything in underwriting. What allotments are, why they can count as debt, and what to know before you apply.",
  "date": "2026-12-05",
  "excerpt": "One line on his pay statement. $900 a month. Here's why it mattered, and what every military buyer should know before applying.",
  "readTime": "7 min read",
  "body": [
    {
      "type": "p",
      "text": "*Pull up a chair. This one's about a buyer, a $900 line on his pay statement, and why the details matter more than people think.*"
    },
    {
      "type": "p",
      "text": "Let me tell you about a buyer I worked with."
    },
    {
      "type": "p",
      "text": "He was an active-duty service member. Good guy, steady career, ready to buy his family a home. His file needed a [manual underwrite](/blog/va-loan-denied-manual-underwrite), which means a real person reviews everything by hand instead of a computer approving it. So we knew going in that we had some things to overcome."
    },
    {
      "type": "p",
      "text": "And we did the work. We lined up his explanation letters. We matched every story to the paperwork. Everything was checking out. I remember feeling good about it."
    },
    {
      "type": "p",
      "text": "Then the underwriter landed on one number. **$900.**"
    },
    {
      "type": "p",
      "text": "It was listed as an allotment on his pay statement. And that one line changed everything."
    },
    {
      "type": "h2",
      "text": "First, What Is an Allotment?"
    },
    {
      "type": "p",
      "text": "If you're in the military, your pay statement (your LES, or Leave and Earnings Statement) shows everything that comes out of your check before it hits your bank account. An allotment is money you've set up to go automatically from your pay to a person, a bank, or a company, every single month."
    },
    {
      "type": "p",
      "text": "Allotments can pay for all kinds of things:"
    },
    {
      "type": "ul",
      "items": [
        "A savings account, yours or someone else's",
        "Support for a spouse, child or parent",
        "Child support or alimony",
        "Rent or a mortgage payment",
        "Insurance premiums",
        "Repayment of a loan to a bank or credit union",
        "Charitable giving"
      ]
    },
    {
      "type": "p",
      "text": "Some of those are just you moving your own money around. Some of them are debts. And on the LES, they can all look exactly the same: a label, an amount, and that's it."
    },
    {
      "type": "p",
      "text": "I see allotments on military files all the time. In 20+ years, I've always been able to explain them and get the proof. The buyer pulls a statement from the account it's going to, we show the underwriter where the money lands, and we move on. Usually that takes about ten minutes."
    },
    {
      "type": "p",
      "text": "This one was different."
    },
    {
      "type": "h2",
      "text": "Why One Line Can Change Everything"
    },
    {
      "type": "p",
      "text": "When an underwriter reviews a file, they have to account for every dollar that leaves your paycheck. Their job isn't to assume the best. It's to *verify*."
    },
    {
      "type": "p",
      "text": "So when they see $900 going out every month, the question is simple: **Is this a debt?**"
    },
    {
      "type": "p",
      "text": "If you can prove it isn't, like showing it lands in your own savings account, it doesn't count against you. But if you can't prove it, the underwriter has to treat it like an obligation. That's not personal. It's the rule. An unverified $900 payment can't be assumed away."
    },
    {
      "type": "p",
      "text": "And here's what that does to a file:"
    },
    {
      "type": "ul",
      "items": [
        "**Your debt-to-income ratio goes up.** That's your monthly debts compared to your monthly income. Adding $900 a month can push a borderline file over the line.",
        "**Your residual income goes down.** That's the money left over each month for your family to actually live on, and VA weighs it heavily. $900 less every month is $10,800 a year the underwriter now sees as spoken for."
      ]
    },
    {
      "type": "p",
      "text": "In a manual underwrite, where every number is already being looked at closely, that's often enough to change the answer."
    },
    {
      "type": "h2",
      "text": "Here's Where It Got Hard"
    },
    {
      "type": "p",
      "text": "This buyer had set up the allotment himself, going to an account **he said he didn't have access to.**"
    },
    {
      "type": "p",
      "text": "No statements. No login. No letter showing where the money went or what it was for. Whether he couldn't get the documents or wouldn't, the result was the same: there was nothing to show the underwriter."
    },
    {
      "type": "p",
      "text": "And in underwriting, *\"trust me\"* isn't documentation."
    },
    {
      "type": "p",
      "text": "So that $900 had to be counted as a debt, because it couldn't be proven that it wasn't one."
    },
    {
      "type": "h2",
      "text": "How It Ended"
    },
    {
      "type": "p",
      "text": "I didn't close this loan."
    },
    {
      "type": "p",
      "text": "My buyer was frustrated, and I don't blame him one bit. He'd been patient. And now one line was standing between his family and their home."
    },
    {
      "type": "p",
      "text": "In the end, his agent moved the file to another lender. That lender had him remove the allotment, and they submitted his file without it. And it closed."
    },
    {
      "type": "p",
      "text": "So you might be wondering: *Why couldn't you just do that?*"
    },
    {
      "type": "p",
      "text": "Here's the honest answer. Once an underwriter has seen a document, it's part of the file. You can't un-see it. That $900 was already on the record, and the underwriter needed an explanation for it. Stopping the allotment after the fact didn't answer the question of what it had been paying all along. It only raised a new one: *why did it stop right now?*"
    },
    {
      "type": "p",
      "text": "I don't know every detail of how the other file was handled, and I'm not here to judge it. What I know is my side. When something shows up in a file I submit, I have to explain it, with proof. I won't paper over a question just because it's inconvenient. That protects my license, and it protects my buyer too, because a loan built on a question nobody answered can come back on the borrower later."
    },
    {
      "type": "p",
      "text": "Did losing that loan sting? Absolutely. But I sleep fine."
    },
    {
      "type": "p",
      "text": "Here's what I want every buyer to understand: **I can explain almost anything, as long as you can give me the paper to back it up.** Allotments, deposits, gaps in work, old credit problems. I've documented all of it. The only thing I can't build a file on is a question with no answer."
    },
    {
      "type": "h2",
      "text": "What I Want You to Take From This"
    },
    {
      "type": "p",
      "text": "**If you're in the military and thinking about buying:**"
    },
    {
      "type": "ul",
      "items": [
        "Pull up your LES and look at every single line *before* you apply.",
        "Know what each allotment is for and where it goes.",
        "Make sure you can get statements for any account your money lands in.",
        "If an allotment goes somewhere you can't access, tell your loan officer on day one, not day 30.",
        "Don't cancel or change allotments in the middle of the process without talking to me first. A sudden change raises questions of its own."
      ]
    },
    {
      "type": "p",
      "text": "**If you're an agent:**"
    },
    {
      "type": "p",
      "text": "Ask your lender one question before you write the offer: *\"Have you gone through the LES line by line?\"*"
    },
    {
      "type": "p",
      "text": "Most deals don't fall apart over the big things. They fall apart over the small thing nobody looked at until underwriting found it. I read every line upfront, because I'd rather find the $900 on day one than have your buyer stuck on day 30. And when I submit a file, it's built to hold up, not just to get through."
    }
  ],
  "faqs": [
    {
      "q": "Do military allotments count as debt on a VA loan?",
      "a": "It depends on what they're for. Allotments to your own savings generally don't count, as long as you can prove it. Allotments that pay a debt or a support obligation do."
    },
    {
      "q": "Do TSP contributions count against me?",
      "a": "Retirement contributions like TSP are generally not treated as a debt."
    },
    {
      "q": "What if I can't get statements for the account?",
      "a": "Tell your loan officer right away. The sooner we know, the more options we have to document it or plan around it."
    },
    {
      "q": "Can I just stop the allotment before I apply?",
      "a": "Talk to me first. If it's truly your money, there may be a clean way to show that. But changing things mid-process without a plan can create new questions."
    }
  ],
  "disclaimer": "Educational only. Not a commitment to lend. Every file is different, and all loans are subject to credit approval and program guidelines. Shalanda Smith, NMLS #554554 | Secure Choice Lending, NMLS #1689518. Equal Housing Opportunity.",
  "readNextSlug": "va-loan-denied-manual-underwrite"
},
  {
    slug: "va-loan-denied-manual-underwrite",
    readNextSlug: "va-loan-military-allotment",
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
      p("**Your new payment isn't a big jump.** If your new house payment is close to what you pay in rent now, you've basically been proving you can do this for months already. That matters."),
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
      p(`If you've got a veteran buyer that another lender passed on, or one you're just not sure about, call me. [Let's look at it together](${BOOKING_LINKS.preapproval}).`),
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
