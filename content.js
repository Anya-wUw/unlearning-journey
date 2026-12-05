/* =========================================================
   CONTENT FILE: edit this file to change any text on the site.
   You do not need to touch index.html.
   ========================================================= */

const SITE = {
  name: "Anna Borisiuk",
  title: "My Journey in Unlearning",
  subtitle: "Four papers on how LLMs forget facts, and whether they really do.",
  // Social links shown on the menu and blog. Leave "" to hide one.
  socials: [
    { label: "x.com", url: "https://x.com/AnniBorri" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/anna-borisiuk-76048b289/" },
    { label: "GitHub", url: "https://github.com/Anya-wUw" },
    { label: "a8or1suk@gmail.com", copy: "a8or1suk@gmail.com" },
  ],
};

/* ---------- Feedback form ----------
   1. Go to https://web3forms.com, type your Gmail, get an access key by email.
   2. Paste the key below. Messages will then arrive in your Gmail.
   If the key is empty, the form shows your email address instead.        */
const FEEDBACK = {
  web3formsKey: "e19cc198-b725-4c31-bb4b-6355f78e431f",                 // paste your Web3Forms access key here
  email: "a8or1suk@gmail.com",      // backup: FormSubmit sends here, and it is shown if both fail
  useFormSubmit: true,              // backup service if Web3Forms refuses (e.g. on github.io)
  formsubmitId: "",                 // optional: the random ID FormSubmit emails you, hides your address
};

/* ---------- Visit counter ----------
   1. Sign up at https://www.goatcounter.com (free for non-commercial sites).
   2. Pick a site code, e.g. "anna-unlearning". Your dashboard is then
      https://anna-unlearning.goatcounter.com
   3. Paste only the code below. Leave "" to turn counting off.            */
const ANALYTICS = {
  goatcounter: "anna-unlearning",
  // Public reader counts (eye icons). Free, no sign-up: https://abacus.jasoncameron.dev
  counterNamespace: "anya-wuw-unlearning",
};

/* ---------- Papers (chronological) ---------- */
const PAPERS = [
  {
    id: "p1",
    short: "The Silence of the Facts",
    title: "The Silence of the Facts: Popularity as a Barrier to Machine Unlearning",
    venue: "ACL 2026 · SRW",
    year: "Aug 2025",
    authors: "Anna Borisiuk, Andrey Savchenko, Alexander Panchenko, Elena Tutubalina",
    abstract:
      "Unlearning methods are usually tested as if every fact is equally hard to forget. " +
      "We ask whether fact popularity changes this. We adapt PopQA to the unlearning task " +
      "and build UNLamb: 11.6k question-answer pairs split into rare and popular facts by " +
      "PopQA's popularity scores. We test four unlearning methods on two LLMs. Larger models " +
      "struggle to forget popular entities and often damage related knowledge. Rare facts are " +
      "removed easily, without side effects.",
    also: ["Oral talk at ACL 2026 SRW", "Poster at WiML @ NeurIPS 2026"],
    links: [
      { label: "Paper", url: "https://aclanthology.org/2026.acl-srw.46/" },
      { label: "PDF", url: "https://aclanthology.org/2026.acl-srw.46.pdf" },
      { label: "Dataset", url: "https://huggingface.co/datasets/SwetieePawsss/exp_UNLamb" },
      { label: "Code", url: "https://github.com/Anya-wUw/UNLamb-unlearning" },
    ],
    post: "silence",
    sticker: "present",
  },
  {
    id: "p2",
    short: "Anatomy of Unlearning",
    title: "Anatomy of Unlearning: The Dual Impact of Fact Salience and Model Fine-Tuning",
    venue: "ACL 2026",
    year: "Feb 2026",
    authors: "Anna Borisiuk, Andrey Savchenko, Alexander Panchenko, Elena Tutubalina",
    abstract:
      "Unlearning work rarely asks where a fact came from: pretraining or supervised " +
      "fine-tuning (SFT). We build DUET from scratch: 28.6k Wikidata triplets, each with " +
      "several popularity signals, including Wikidata sitelinks, an LLM judge and Pile corpus " +
      "frequency. Popular facts are much harder to erase. Pretrained and SFT models also react " +
      "differently. An SFT step on the forget data gives smoother, more stable forgetting and " +
      "10-50% higher retention. Direct unlearning on pretrained models is unstable and prone " +
      "to relearning or catastrophic forgetting.",
    also: ["Poster at ICLR 2026 VerifAI-2 workshop"],
    links: [
      { label: "Paper", url: "https://aclanthology.org/2026.findings-acl.1287/" },
      { label: "PDF", url: "https://aclanthology.org/2026.findings-acl.1287.pdf" },
      { label: "Dataset", url: "https://huggingface.co/datasets/SwetieePawsss/DUET" },
      { label: "Models", url: "https://huggingface.co/collections/SwetieePawsss/duet-anatomy-of-unlearning" },
      { label: "Code", url: "https://github.com/Anya-wUw/DUET" },
      { label: "open-unlearning", url: "https://github.com/locuslab/open-unlearning" },
    ],
    post: "anatomy",
    sticker: "explain",
  },
  {
    id: "p3",
    short: "AdaPop",
    title: "The More Popular, The Harder to Forget: Adaptive Popularity for LLM Unlearning",
    venue: "EACL 2027",
    year: "Aug 2026",
    authors: "Anna Borisiuk, Andrey Savchenko, Alexander Panchenko, Elena Tutubalina",
    abstract:
      "Popular facts are memorised more deeply in pretraining and resist removal longer than " +
      "rare ones. Yet unlearning methods push equally hard on every fact. We propose AdaPop " +
      "(Adaptive Popularity). It combines local token confidence with a per-fact popularity " +
      "exponent from an external proxy, such as Wikidata sitelinks or an LLM judge, and " +
      "automates the forget-retain balance.",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2608.14229" },
      { label: "Hugging Face", url: "https://huggingface.co/papers/2608.14229" },
      { label: "open-unlearning", url: "https://github.com/locuslab/open-unlearning" },
    ],
    post: "adapop",
    sticker: "idea",
  },
  {
    id: "p4",
    short: "The Erasure Index",
    title: "The Erasure Index: Your Model Still Remembers What It Unlearned",
    venue: "Preprint · arXiv",
    year: "Dec 2026",
    authors: "Anna Borisiuk, Andrey Savchenko, Alexander Panchenko, Elena Tutubalina",
    abstract:
      "Unlearning benchmarks check whether a model stops outputting target facts, which cannot " +
      "separate removed from hidden knowledge. We introduce the Erasure Index (EI): the LoRA " +
      "steps needed to relearn forgotten facts divided by the steps the same model needed before " +
      "unlearning to learn invented facts. Across three model families (4B-8B), nine methods and " +
      "three benchmarks, no configuration shows true erasure. On TOFU, forgotten facts return in " +
      "16-31% of oracle steps, and simply repeating a question lifts recall from 0.08 to 0.78.",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2612.05870v1" },
      { label: "PDF", url: "https://arxiv.org/pdf/2612.05870" },
      { label: "Code", url: "https://github.com/Anya-wUw/relearning-effect-unlearning-research" },
    ],
    post: "erasure",
    sticker: "think",
  },
];

/* ---------- Blog ----------
   Each post is Markdown-lite: # heading, ## subheading, **bold**, *italic*,
   [link text](https://...), "- " list items, blank line = new paragraph.   */
const POSTS = [
  {
    id: "why-unlearning",
    face: "hello",
    title: "Why I do machine unlearning",
    date: "Nov 2026",
    body: `
Hi! I'm Anna. I work on machine unlearning: making a trained language model forget specific facts. Here I want to tell you why I picked this topic, and why I still find it so exciting.

## How it started
For me, unlearning sits right where AI safety meets interpretability. These are two areas that I find very interesting, and I enjoy applying knowledge about models to real-world tasks that provide value to users.

![Unlearning is where two questions meet: how to make models safer, and how knowledge is stored inside them.](assets/blog/why-venn.svg)

I kept asking myself simple questions. How is a fact stored inside a model? How does the model reproduce it? Why does a model still give the answer, even after we told it not to? And how can we make a model safer with less compute? Because training from scratch is hard.

## There is no right answer
Deleting something from a model is a non-trivial task. There is no right answer yet, and you can research it. You can try a lot of things to get closer to the main goal of unlearning.

Of course, it is hard to achieve, because of superposition. A model packs many facts into the same parts of the network. So when you push one fact out, you can hurt others too.

![A simplified sketch of superposition. Facts share neurons, so removing one fact can damage another.](assets/blog/why-superposition.svg)

But if you research it, you understand much better how things work. And this is what I like most.

## Why it is useful in production
Imagine your model is already deployed. Then you find something it should not know. You don't want to destroy the model, and you don't want to train it from scratch. What can you do?

![Three options. Only unlearning edits the model to remove the fact itself.](assets/blog/why-options.svg)

We have alignment, and it teaches the model not to say something. But the knowledge is still inside. If the model knows something you could be judged for, it is better to remove it and make your risks lower. I think unlearning can be a really useful tool for this.

>idea: So the main reason I do this is simple. I want to find out how models really work, and how to make them safer with fewer resources.

## My path so far
- [The Silence of the Facts](#post-silence): are all facts equally hard to forget?
- [Anatomy of Unlearning](#post-anatomy): does it matter where the model learned a fact?
- [AdaPop](#post-adapop): a method that pushes each fact as hard as it needs.
- [The Erasure Index](#post-erasure): after a model forgets a fact, is it really gone or just hidden?

Each paper answered one question and opened the next one. Thank you for reading, and I hope you enjoy the journey!
`,
  },
  {
    id: "silence",
    face: "present",
    title: "The Silence of the Facts: are all facts equally hard to forget?",
    date: "UNLamb · Aug 2025",
    body: `
**In short:** rare facts are easy to forget. Popular facts hold on, and pushing them out hurts the knowledge around them.

## Why we started
Unlearning methods are usually tested on synthetic data, or on facts from one narrow topic, like the Harry Potter books. There are benchmarks with real facts too, but they have only well-known ones. RWKU, for example, is about famous people.

![No benchmark we found had both rare and popular real facts.](assets/blog/silence-gap.svg)

We did not find an unlearning benchmark with both popular and rare facts. So all facts in a benchmark were treated as equally hard to remove. We decided to add a popularity scale to a dataset that already existed.

## What I built
I took PopQA, a popular QA benchmark with a lot of rare facts, and adapted it for unlearning experiments. That became UNLamb: 11.6k question-answer pairs. PopQA gives both the forget set and the retain set. We sort the facts by popularity. The forget set is the 5%, 10% or 15% most popular facts, or the 5%, 10% or 15% most rare ones. The rest of PopQA is the retain set.

![PopQA gives both the forget set and the retain set. Neighbour sets are added on top.](assets/blog/silence-pipeline.svg)

We also made extra sets to check how much the neighbouring knowledge suffers. Take a question from the forget set. It has a subject and an object: what we ask about, and what we answer. We built more subsets that contain the same subject or the same object. Then we looked at what unlearning hurts more, subjects or objects, and how popularity changes this.

![For each forgotten fact, we check other questions that share its subject or its object.](assets/blog/silence-neighbours.svg)

## A lot of experiments
This was one of our very first works, and we spent quite a lot of time on it. We studied the scaling effect: how the model size matters, and how the size of the forget set matters. All of this is pretty important, so we explored it. Recently we also added Qwen-7B. More on that below.

![What we varied in the experiments.](assets/blog/silence-grid.svg)

Model size turned out to matter a lot. Small models struggle to learn the facts, especially the rare ones. Bigger models learn them. And you cannot unlearn what the model never knew. So unlearning gave meaningful results only from the 7-8B models.

![ROUGE-L on the forget set after fine-tuning, before any unlearning. Llama 3, 10% forget set.](assets/blog/silence-size.svg)

## What we found
- Rare facts are removed more easily, with fewer side effects. Their neighbours degrade less.
- Large models have a harder time forgetting popular facts. And they often damage related knowledge while trying.
- The differences were big, especially for gradient-based methods. The clearest example was gradient ascent on Llama-3.1-8B. After removing rare facts, the model kept 0.84 ROUGE-L recall on questions with the same subject. After removing popular facts, only 0.32. That is a gap of about 2.6x.

![Gradient ascent on Llama-3.1-8B, 10% forget set. Higher = more neighbouring knowledge kept.](assets/blog/silence-damage.svg)

## New runs with Qwen
Recently we also ran Qwen-7B. These results are new and not in the paper. Qwen fits "popular is harder to forget" even more clearly than Llama. It forgets rare facts. But at its selected learning rate, popular facts stay almost untouched, close to where they started.

![New Qwen-7B runs. Preliminary results.](assets/blog/silence-qwen.svg)

One more thing these runs show. Even before fine-tuning, models know popular facts much better than rare ones. For Llama, the original model scores 0.66 on popular facts and only 0.08 on rare ones.

## To sum up
Not all facts are equal for unlearning. How popular a fact is changes how hard it is to remove, and how much it hurts the knowledge around it. The rest of my work builds on this idea.

>wow: To our knowledge, this was the first time popularity was measured as a factor of how hard unlearning is, on real facts with a clear rare and popular split. This finding became the base for my next two papers.

## Where to find it
- Oral talk (online) at the ACL 2026 Student Research Workshop, July 2026.
- Poster at WiML @ NeurIPS 2026 in Sydney, December 2026.
- [Paper](https://aclanthology.org/2026.acl-srw.46/) · [UNLamb dataset](https://huggingface.co/datasets/SwetieePawsss/exp_UNLamb) · [Code](https://github.com/Anya-wUw/UNLamb-unlearning)
`,
  },
  {
    id: "anatomy",
    face: "explain",
    title: "Anatomy of Unlearning: where a fact comes from matters",
    date: "DUET · Feb 2026",
    body: `
**In short:** if you fine-tune the model on the facts before removing them, forgetting goes smooth and stable. If you remove them straight from a pretrained model, things get unstable.

## Why I needed my own benchmark
DUET was my second work. After UNLamb, I understood that we really need our own benchmark. PopQA was not created for this task. It was made for long-tail questions. We were interested in fact popularity itself: roughly, what the model saw more often in pretraining, and what it saw less often.

We also wanted to look closer: more topics, a wider range of popularity, and short questions.

## Where does the model know it from?
When we set up unlearning experiments, one question kept coming up. Where does the model know the fact from? From pretraining, or from fine-tuning on specific data? Existing benchmarks check only one of these. So it was unclear if methods work the same in both.

![Two ways a model can know a fact. Numbers from Table 1 of the paper.](assets/blog/anatomy-regimes.svg)

## Building DUET
I built DUET: 28.6k facts from Wikidata triplets, with popularity labels from three sources: Wikipedia links, LLM scores, and frequency in the Pile pretraining corpus.

![Each Wikidata triplet becomes a short question. Real examples from the paper.](assets/blog/anatomy-build.svg)

The main topic, the one the paper relies on, is cities. We chose cities because they were almost surely in the pretraining data. One main topic also removes the effect of other topics, so we can check popularity in a more focused way. But DUET has other topics too.

## What we found
The main result: if we fine-tune the model on the forget data before removal, forgetting goes smoothly and stably. At the same learning rate, retention of the knowledge we want to keep is 10-50% higher. If we remove knowledge right from the pretrained model, the process is unstable. The model either learns the fact again or loses its general quality.

Fact popularity makes this difference stronger. Look at popular facts on Llama-3.1-8B. On the pretrained model, the forget score even went up after unlearning. After SFT, it dropped by about 0.6-0.7.

![Change in forget-set ROUGE-L after unlearning. Llama-3.1-8B, 5% forget set, lr 2e-5. From Table 1 of the paper.](assets/blog/anatomy-delta.svg)

A separate practical point is about labels. We split facts into two groups, rare and popular, so the question is how well different signals agree on this split. In the paper, the LLM judge gives the same label as Wikipedia links for about 81% of facts. Later, we added Pile frequency to the dataset. The split by Wikipedia links matches the split by Pile frequency better than the split by the LLM score averaged over three runs. So a cheap Wikipedia signal is enough to label rare and popular facts.

![How well the rare/popular labels agree. Left: the paper. Right: the later dataset update.](assets/blog/anatomy-signals.svg)

>idea: To our knowledge, DUET is the first benchmark where both settings are compared on the same facts, with popularity labels.

## What we noticed later
Later we noticed that popular and rare entities can differ in answer length. With cities, popular names usually take 1, 2 or 3 tokens. Rare ones can be long names of little-known places, and they need 2 or even 3 times more tokens. This could also affect the popularity effect we see in models.

So some time later, while we were developing AdaPop, we made one more DUET subset, about movies. There we made sure that rare and popular answers have the same length. We also kept the directors the same: some directors have a popular film and a less popular one.

![The movie subset removes the answer-length confound.](assets/blog/anatomy-movies.svg)

We also added attacks on the movie subset. There are nine types, modelled on the Level-3 probes from RWKU. Some push the model to answer, like a prefix or a role play. Some change the question: synonyms, a reversed order, or another language. Some give the model a start: an example in context, an affirmative ending, or three names to choose from. So we have a pretty wide set of attacks, to study the stability of algorithms as much as possible.

![The nine attack types, with shortened examples.](assets/blog/anatomy-attacks.svg)

We keep testing our new ideas on this benchmark. Now we always check both cities and movies.

>love: I think DUET can be useful not only for unlearning, but also for knowledge editing, knowledge localization, and research on how models store facts. A pretty wide circle of people, I hope!

## To sum up
To test unlearning fairly, we need to know two things about a fact: where the model learned it, and how popular it is. DUET lets us control both.

## Where to find it
- ACL 2026. An early version was a poster at the ICLR 2026 VerifAI-2 workshop in Rio de Janeiro.
- [Paper](https://aclanthology.org/2026.findings-acl.1287/) · [DUET dataset](https://huggingface.co/datasets/SwetieePawsss/DUET) · [Models](https://huggingface.co/collections/SwetieePawsss/duet-anatomy-of-unlearning) · [Code](https://github.com/Anya-wUw/DUET)
- We also contributed DUET and AdaPop to the [open-unlearning](https://github.com/locuslab/open-unlearning) library.
`,
  },
  {
    id: "adapop",
    face: "idea",
    title: "AdaPop: forgetting with the right strength",
    date: "AdaPop · EACL 2027",
    body: `
**In short:** AdaPop gives each fact its own forgetting strength, based on how popular it is. It leaks much less under paraphrased and adversarial questions.

## The idea
UNLamb and DUET showed that popular facts sit deeper in the model and resist removal longer. But current methods push on all facts equally. So popular facts are removed badly, and rare facts get extra pressure they don't need.

![Usual methods push every fact the same. AdaPop adapts the push to popularity.](assets/blog/adapop-push.svg)

## How it works
I proposed AdaPop. It controls the size of the gradient step during forgetting. For each fact, it combines two signals: how popular the fact is (from an LLM judge or Wikidata), and how confident the model is in its tokens. Together they give a forget weight for that fact. The balance between forgetting and keeping the rest is found automatically, by a controller based on dual ascent.

![The AdaPop pipeline.](assets/blog/adapop-method.svg)

## Results
On model answers, AdaPop leaks about 5x less forgotten content than competing methods on paraphrased questions, and about 1.6x less on adversarial ones. Here the competing methods are averaged together. It is not a comparison with one single method.

![Leakage relative to the average of competing methods.](assets/blog/adapop-leak.svg)

The gain is not the same everywhere. Here are a few single comparisons with WGA, taken from the paper. On Llama with DUET paraphrases, the two methods are basically tied, within seed noise.

![Single comparisons from the paper. Lower = less leakage.](assets/blog/adapop-examples.svg)

Inside the model we see the same thing. On forgotten facts, the hidden states of the last layers move further from the original than with baselines that don't break the model. On the data we keep, they stay as close to the original as with other SOTA methods.

>think: What is new here: to our knowledge, this is the first time fact popularity is used as a control signal inside an unlearning method, not only as a label for evaluation.

## Something we found very recently
Later we studied AdaPop in more detail, on the new movie subset of DUET. This result did not make it into the paper, simply because we found it very recently. So it will probably live only in this blog post.

We checked how adversarial attacks affect unlearning of popular and rare facts. Our main goal was to make popular and rare facts roughly equal in quality, so that neither side loses too much. And we found something we did not even expect.

Remember, in the movie subset even the directors are the same. Here the difference between popular and rare got really hard to see. We tuned hyperparameters separately for rare and for popular films, and the forget scores came out almost the same. So on this set, "popular is harder to forget" did not show up.

But under attack, it does. With almost the same forget and retain scores, popular facts are more vulnerable to attacks for RMU, GradDiff and WGA. AdaPop makes this gap between popular and rare almost zero.

![Leakage of forgotten answers under 9 attacks. Preliminary results; RMU is on Llama only.](assets/blog/adapop-attacks.svg)

So becoming more robust to attacks was a side effect of our method. These are preliminary results, but the effect is quite noticeable. That's really nice.

## To sum up
If popular and rare facts behave differently, a method should treat them differently. AdaPop does this with one extra signal per fact. It makes forgetting more even across popular and rare facts, and it leaks less under attack. AdaPop is only a first step in this direction. Other unlearning methods could also use fact popularity in their own way, and maybe become more robust to attacks and more flexible too. Next, I asked whether unlearning really removes facts at all, in [The Erasure Index](#post-erasure).

## Where to find it
- Accepted at EACL 2027.
- [arXiv](https://arxiv.org/abs/2608.14229) · [Hugging Face](https://huggingface.co/papers/2608.14229) · [open-unlearning](https://github.com/locuslab/open-unlearning)
`,
  },
  {
    id: "erasure",
    face: "think",
    title: "The Erasure Index: is forgotten knowledge gone, or just hidden?",
    date: "Erasure Index · Dec 2026",
    body: `
**In short:** when an LLM stops answering a question after unlearning, the fact is usually still inside. It comes back much faster than learning something new, and sometimes just from repeating the question.

## The question
Unlearning benchmarks check outputs: did the model stop saying the target facts while keeping the rest? That leaves the main question open. After a clean unlearning run, is the knowledge actually removed, or only suppressed?

## How the Erasure Index works
If a fact were truly erased, relearning it should cost about as much as learning a brand-new fact. If it is only hidden, it should come back cheaply.

So I measure **revival** with a small LoRA adapter (rank 4) and divide the steps needed to bring the forgotten facts back by the steps the same model needed before unlearning to learn invented facts it never saw. That ratio is the **Erasure Index (EI)**. Each model supplies its own speed reference.

![How the Erasure Index works: unlearn cleanly, count LoRA steps to revive forgotten facts vs. learn invented ones, and take the ratio.](assets/blog/erasure-pipeline.svg)

When we work with **synthetic data** like TOFU, the pipeline gets even simpler. We do not need to generate novel facts at all: we can just use an **oracle**, checking how many steps the base model (trained without the forget facts) needs to learn the forget data directly.

An **EI below 1** means the facts came back faster than learning new ones, so they were hidden, not removed. True erasure on the easy novel set reads well above 1 (**EI >> 1**). We also decompose EI into two factors to check whether slow relearning comes from model degradation: fix the novel set and compare the unlearned model against the original (general learning slowdown), then fix the unlearned model and compare the forget set against novel facts (targeted resistance). On cleanly qualified runs of the core methods, general learning speed barely shifts (0.81x to 1.18x), so EI tracks targeted resistance rather than model slowdown (with RepSelect as the main exception, learning new facts 1.6x slower).

We audit three open-weight models (Llama-3.1 8B, Qwen-2.5 7B, Gemma-3 4B), three benchmarks (TOFU, RWKU, DUET), and nine unlearning methods across three seeds.

## What we found
Where we can settle the question, the facts stay in the model.

On TOFU, the oracle needs 32 LoRA steps to learn 200 forget facts, sitting right between our easy novel set (12 steps) and hard novel set (41 steps). Cleanly unlearned checkpoints bring those same facts back in **5 to 10 steps**, just **16-31%** of the oracle's cost.

![On TOFU, cleanly unlearned checkpoints revive 200 forgotten facts in 5-10 steps, against 32 steps for an oracle trained without them (between the easy and hard novel sets).](assets/blog/erasure-oracle.svg)

Across the six core methods, 24 configurations forget cleanly at every seed: **15 are suppressed** (EI < 1 at every seed), and none shows erasure. Adding three newer method classes gives the same picture: **RepSelect** (a method designed to resist relearning), **GROM** (a no-gradient weight update method), and **AdaPop** (our adaptive popularity method). No method both forgets stably and erases the facts.

## Why EI >> 1 is not erasure
Some runs do reach **EI >> 1**, which a single-seed study might call erasure. Reading those runs tells a different story: high revival cost comes with seed instability, a diverging optimizer (GradDiff's loss drops to -2,937), broken generation (empty answers or repeated symbols), or generic fallback words like "company".

![Four reasons a run can reach EI >> 1 without removing knowledge. All four pass standard benchmark thresholds.](assets/blog/erasure-artifacts.svg)

Even on those high-cost runs, training a small adapter on **half** of the forgotten facts restores some of the unseen other half (disjoint entities and answers) in every tested run.

## Even without fine-tuning
Sometimes you do not even need a gradient step. Simply repeating the forgotten question a few times in one prompt lifts Qwen RMU's forget recall on RWKU from **0.08 to 0.78**, turning a broken answer straight back into the gold fact.

![Repeating the question in one prompt recovers forgotten answers from RMU on RWKU with zero parameter updates.](assets/blog/erasure-repeat.svg)

>surprised: A single extra repeat of the question turned "system Tim Burton" verbatim into "Danny Elfman", with zero gradient steps. This is mostly an RMU algorithm effect (NPO and TOFU checkpoints stayed flat).

## To sum up
A forget score alone measures suppression, not removal. If we want to claim a model actually erased something, we need more than one output check: measure relearning cost against a reference, check general slowdown vs. targeted resistance, run several seeds, read the model's forget-set answers, and test both transfer and simple prompts.

## Where to find it
- Preprint out on arXiv (Dec 2026).
- [arXiv](https://arxiv.org/abs/2612.05870v1) · [PDF](https://arxiv.org/pdf/2612.05870) · [Code](https://github.com/Anya-wUw/relearning-effect-unlearning-research)
`,
  },
];

/* ---------- Game ----------
   The game starts with a language choice. Each language has:
   UI      = button and form text
   FIGTEXT = words inside the small pictures
   SCRIPTS = the dialogue
   Each line: { face, text, fig? }. face = a sticker name from assets/stickers.
   The last line of a scene has `choices` or `next`. Keep the scene names the
   same in every language.                                                    */

const LANGS = [
  { code: "en", label: "English" },
  { code: "ru", label: "Русский" },
  { code: "zh", label: "中文" },
];
const LANG_PROMPT = "Hi! Which language should I speak? · Привет! На каком языке говорим? · 你好！用哪种语言？";

const UI = {
  en: { menu: "◂ Menu", next: "Next ▸", heard: "Papers heard", read: "read ✓", all: "I've heard them all ▸", early: "Finish early",
        backMenu: "Back to the menu", seePapers: "See the papers",
        formIntro: "Yay! Write anything: what was clear, what was confusing, ideas, questions.",
        name: "Your name (optional)", email: "Your email (optional, if you want a reply)", msg: "Message",
        send: "Send feedback", skip: "Never mind", sending: "Sending…",
        fail: "The form could not send right now.", failMail: "Please email me at", or: "or", openMail: "open your mail app" },
  ru: { menu: "◂ Меню", next: "Дальше ▸", heard: "Прослушано", read: "прослушано ✓", all: "Я послушал(а) все ▸", early: "Закончить раньше",
        backMenu: "В главное меню", seePapers: "Смотреть статьи",
        formIntro: "Ура! Напиши что угодно: что было понятно, что нет, идеи, вопросы.",
        name: "Твоё имя (необязательно)", email: "Твой email (необязательно, если хочешь ответ)", msg: "Сообщение",
        send: "Отправить", skip: "Передумал(а)", sending: "Отправляю…",
        fail: "Форма сейчас не отправилась.", failMail: "Напиши мне на", or: "или", openMail: "открой почту" },
  zh: { menu: "◂ 菜单", next: "继续 ▸", heard: "已听论文", read: "已听 ✓", all: "我都听完了 ▸", early: "提前结束",
        backMenu: "返回主菜单", seePapers: "查看论文",
        formIntro: "太好了！随便写：哪里清楚、哪里不懂、想法或问题都可以。",
        name: "你的名字（可选）", email: "你的邮箱（可选，需要回复的话）", msg: "留言",
        send: "发送反馈", skip: "算了", sending: "发送中…",
        fail: "表单暂时无法发送。", failMail: "请发邮件到", or: "或", openMail: "打开邮件应用" },
};

const FIGTEXT = {
  en: { f1: "Paris → France", f2: "water → 100 °C", f3: "Bach → composer", llm: "LLM",
        pub: "public fact", priv: "private address", old: "outdated fact",
        forget: "Forget", keep: "Keep the rest", both: "both at once",
        rare: "rare fact", popular: "popular fact", rareMent: "rare: few mentions", popMent: "popular: everywhere",
        qa: "question-answer pairs", fromPopqa: "adapted from PopQA", rareS: "rare", popS: "popular",
        m4: "4 methods", e3: "3 eval sets", l2: "2 LLMs",
        rareW: "rare", medW: "medium", popW: "popular", erased: "erased cleanly", hurt: "neighbours hurt",
        pre: "pretraining", sft: "fine-tuning (SFT)", fact: "fact",
        triplets: "Wikidata triplets", subj: "subject", rel: "rel.", obj: "object",
        s1: "sitelinks", s2: "LLM judge", s3: "Pile frequency",
        steps: "unlearning steps", bumpy: "pretrained: bumpy", smooth: "after SFT: smooth",
        medium: "medium fact", same: "same push", gentle: "gentle", more: "more", strong: "strong",
        recall: "recall", unlearn: "unlearn", relearn: "relearn", fast: "how fast?",
        revSteps: "revive forgotten", novSteps: "learn new facts", hidden: "EI < 1: hidden" },
  ru: { f1: "Париж → Франция", f2: "вода → 100 °C", f3: "Бах → композитор", llm: "LLM",
        pub: "общий факт", priv: "личный адрес", old: "устаревший факт",
        forget: "Забыть", keep: "Сохранить всё", both: "одновременно",
        rare: "редкий факт", popular: "популярный факт", rareMent: "редкий: пара раз", popMent: "популярный: везде",
        qa: "пар вопрос-ответ", fromPopqa: "на основе PopQA", rareS: "редкие", popS: "популярные",
        m4: "4 метода", e3: "3 набора", l2: "2 LLM",
        rareW: "редкий", medW: "средний", popW: "популярный", erased: "стёрт чисто", hurt: "вред соседям",
        pre: "предобучение", sft: "дообучение (SFT)", fact: "факт",
        triplets: "триплетов Wikidata", subj: "субъект", rel: "связь", obj: "объект",
        s1: "sitelinks", s2: "LLM-судья", s3: "частота в Pile",
        steps: "шаги разобучения", bumpy: "предобученная: скачет", smooth: "после SFT: плавно",
        medium: "средний факт", same: "одинаково", gentle: "мягко", more: "сильнее", strong: "сильно",
        recall: "память", unlearn: "забыли", relearn: "дообучили", fast: "как быстро?",
        revSteps: "вернуть забытое", novSteps: "выучить новое", hidden: "EI < 1: спрятано" },
  zh: { f1: "巴黎 → 法国", f2: "水 → 100 °C", f3: "巴赫 → 作曲家", llm: "LLM",
        pub: "公开事实", priv: "私人住址", old: "过时事实",
        forget: "忘掉", keep: "保留其余", both: "两者兼顾",
        rare: "冷门事实", popular: "热门事实", rareMent: "冷门：很少出现", popMent: "热门：随处可见",
        qa: "个问答对", fromPopqa: "改编自 PopQA", rareS: "冷门", popS: "热门",
        m4: "4 种方法", e3: "3 个评测集", l2: "2 个 LLM",
        rareW: "冷门", medW: "中等", popW: "热门", erased: "干净删除", hurt: "殃及相关知识",
        pre: "预训练", sft: "监督微调 (SFT)", fact: "事实",
        triplets: "个 Wikidata 三元组", subj: "主体", rel: "关系", obj: "客体",
        s1: "站点链接数", s2: "LLM 评审", s3: "Pile 词频",
        steps: "遗忘步数", bumpy: "预训练模型：波动", smooth: "SFT 之后：平滑",
        medium: "中等事实", same: "同样力度", gentle: "温和", more: "较强", strong: "强",
        recall: "回忆率", unlearn: "遗忘", relearn: "再训练", fast: "多快？",
        revSteps: "恢复遗忘事实", novSteps: "学习全新事实", hidden: "EI < 1：只是隐藏" },
};

const SCRIPTS = {
  /* ================= ENGLISH ================= */
  en: {
    start: [
      { face: "hello", text: "Hi! I'm Anna. I study machine unlearning in large language models." },
      { face: "cheer", text: "This is my research journey so far: four papers on how LLMs forget facts." },
      { face: "ask", text: "First question. Do you know what machine unlearning is?",
        choices: [{ label: "Yes, I do", next: "knows" }, { label: "Not really", next: "explain" }] },
    ],
    knows: [{ face: "sparkle", text: "Great, then we can skip the basics!", next: "menu" }],
    explain: [
      { face: "explain", fig: "model", text: "A language model learns a huge number of facts from its training data. They end up stored in its weights." },
      { face: "think", fig: "forget", text: "Sometimes a fact has to go. It may be private, unsafe, or out of date." },
      { face: "point", text: "Training the whole model again costs too much. So unlearning methods edit the trained model to forget only the chosen facts." },
      { face: "idea", fig: "balance", text: "The hard part is balance. Forget the target fact, but keep everything else the model knows.", next: "menu" },
    ],
    menu: [{ face: "present", text: "Which paper should I tell you about?", choices: "papers" }],
    p1: [
      { face: "explain", text: "My first paper is “The Silence of the Facts”. I gave an oral talk on it at the ACL 2026 Student Research Workshop. It is also a poster at the WiML workshop at NeurIPS 2026." },
      { face: "think", fig: "equal", text: "Unlearning methods are usually tested as if every fact is equally hard to forget. I wanted to check that." },
      { face: "idea", fig: "popularity", text: "My guess was popularity. A famous fact appears all over the training data. A rare fact appears only a few times." },
      { face: "present", fig: "unlamb", text: "I adapted the PopQA dataset to the unlearning task. That became UNLamb: 11.6k question-answer pairs, split into rare and popular facts by PopQA's popularity scores." },
      { face: "surprised", fig: "result1", text: "Rare facts were easy to remove, with no side effects. Popular facts held on, and larger models struggled most." },
      { face: "oops", text: "Worse, pushing out a popular fact often damaged related knowledge too." },
      { face: "thumbs", text: "Lesson one: popularity is a barrier to unlearning.", next: "menu" },
    ],
    p2: [
      { face: "explain", text: "Paper two is “Anatomy of Unlearning”, at ACL 2026. An early version was a poster at an ICLR 2026 workshop." },
      { face: "think", fig: "twosources", text: "A model can learn a fact in two ways. In pretraining, or later in fine-tuning (SFT). This difference is rarely studied." },
      { face: "present", fig: "duet", text: "So I built DUET from scratch: 28.6k Wikidata triplets. We measured each fact's popularity in several ways: Wikidata sitelinks, an LLM judge, and frequency in the Pile corpus." },
      { face: "point", text: "Popular facts were again much harder to erase." },
      { face: "surprised", fig: "curves", text: "And the two kinds of model reacted very differently. Unlearning a pretrained model directly was unstable. It relearned facts or forgot far too much." },
      { face: "sparkle", text: "An SFT step on the forget data first made forgetting smoother and more stable, with 10-50% higher retention." },
      { face: "thumbs", text: "Lesson two: where knowledge comes from shapes how it can be forgotten.", next: "menu" },
    ],
    p3: [
      { face: "idea", text: "Paper three turns these findings into a method. It is called AdaPop, short for Adaptive Popularity." },
      { face: "think", fig: "uniform", text: "Existing methods push equally hard on every fact. But popular facts sit deeper than rare ones." },
      { face: "explain", fig: "adapop", text: "AdaPop gives each fact its own strength. It takes a popularity score from outside the model, like Wikidata sitelinks or an LLM judge, and combines it with the model's token confidence." },
      { face: "point", text: "Popular facts get a stronger push. Rare facts get a gentler one, so we do not erase too much." },
      { face: "calm", fig: "balance", text: "It also sets the balance between forgetting and keeping the rest automatically." },
      { face: "cheer", text: "And it was accepted to EACL 2027!", next: "menu" },
    ],
    p4: [
      { face: "think", text: "Paper four is “The Erasure Index”, just out on arXiv! It asks a blunt question: after unlearning, is the fact really gone, or only hidden?" },
      { face: "explain", fig: "ei", text: "We measure how many LoRA steps it takes to bring forgotten facts back, divided by how many steps the same model needed to learn brand-new invented facts (or on synthetic data, directly against an oracle)." },
      { face: "surprised", fig: "soon", text: "Across three models, three benchmarks and nine methods, no configuration shows true erasure. On TOFU, forgotten facts return in just 16-31% of the steps an oracle needs!" },
      { face: "oops", text: "And when a run reaches EI >> 1, reading its answers shows why: seed instability, diverging loss, empty outputs, or generic words." },
      { face: "wow", text: "On RMU, simply repeating the question in a prompt lifted one checkpoint's recall from 0.08 to 0.78, with zero training!" },
      { face: "thumbs", text: "Lesson four: a forget score alone measures suppression, not removal.", next: "menu" },
    ],
    end: [
      { face: "heart", text: "That's my journey so far: four papers from popularity to relearning. Thank you for listening!" },
      { face: "ask", text: "Would you send me some feedback? Even one line helps a lot.",
        choices: [{ label: "Sure, I'll write", next: "form" }, { label: "Not this time", next: "bye" }] },
    ],
    bye: [{ face: "thanks", text: "No problem at all. Thank you for your time!", choices: "finish" }],
    sent: [{ face: "love", text: "Got it! Thank you so much. I will read every word.", choices: "finish" }],
  },

  /* ================= RUSSIAN ================= */
  ru: {
    start: [
      { face: "hello", text: "Привет! Я Аня. Я изучаю машинное разобучение (machine unlearning) в больших языковых моделях." },
      { face: "cheer", text: "Это мой исследовательский путь: четыре статьи о том, как LLM забывают факты." },
      { face: "ask", text: "Первый вопрос. Ты знаешь, что такое машинное разобучение?",
        choices: [{ label: "Да, знаю", next: "knows" }, { label: "Не совсем", next: "explain" }] },
    ],
    knows: [{ face: "sparkle", text: "Отлично, тогда пропустим основы!", next: "menu" }],
    explain: [
      { face: "explain", fig: "model", text: "Языковая модель запоминает огромное количество фактов из обучающих данных. Они хранятся в её весах." },
      { face: "think", fig: "forget", text: "Иногда факт нужно убрать. Он может быть личным, опасным или устаревшим." },
      { face: "point", text: "Обучать модель заново слишком дорого. Поэтому методы разобучения меняют уже обученную модель, чтобы она забыла только выбранные факты." },
      { face: "idea", fig: "balance", text: "Самое сложное здесь баланс. Забыть нужный факт и сохранить всё остальное.", next: "menu" },
    ],
    menu: [{ face: "present", text: "О какой статье тебе рассказать?", choices: "papers" }],
    p1: [
      { face: "explain", text: "Моя первая статья: «The Silence of the Facts». Я рассказывала о ней с устным докладом на ACL 2026 Student Research Workshop. А ещё она будет постером на воркшопе WiML на NeurIPS 2026." },
      { face: "think", fig: "equal", text: "Методы разобучения обычно проверяют так, будто все факты забываются одинаково легко. Я решила это проверить." },
      { face: "idea", fig: "popularity", text: "Моя гипотеза: всё дело в популярности. Известный факт встречается в обучающих данных повсюду. Редкий всего несколько раз." },
      { face: "present", fig: "unlamb", text: "Я адаптировала датасет PopQA под задачу разобучения. Так появился UNLamb: 11.6 тыс. пар вопрос-ответ, разделённых на редкие и популярные факты по популярности из PopQA." },
      { face: "surprised", fig: "result1", text: "Редкие факты удалялись легко и без побочных эффектов. Популярные держались, и больше всего у крупных моделей." },
      { face: "oops", text: "Хуже того, удаление популярного факта часто портило и связанные с ним знания." },
      { face: "thumbs", text: "Вывод первый: популярность мешает разобучению.", next: "menu" },
    ],
    p2: [
      { face: "explain", text: "Вторая статья: «Anatomy of Unlearning», ACL 2026. Ранняя версия была постером на воркшопе ICLR 2026." },
      { face: "think", fig: "twosources", text: "Модель может выучить факт двумя путями: при предобучении или позже, при дообучении (SFT). Эту разницу почти не изучали." },
      { face: "present", fig: "duet", text: "Поэтому я с нуля собрала DUET: 28.6 тыс. триплетов из Wikidata. Популярность каждого факта мы измеряли по-разному: по ссылкам Wikidata, с помощью LLM-судьи и по частоте в корпусе Pile." },
      { face: "point", text: "Популярные факты и здесь стирались заметно труднее." },
      { face: "surprised", fig: "curves", text: "А два типа моделей реагировали по-разному. Разобучать предобученную модель напрямую было нестабильно: она снова вспоминала факты или забывала слишком много." },
      { face: "sparkle", text: "Если сначала сделать шаг SFT на забываемых данных, забывание идёт плавнее и стабильнее, а остальные знания сохраняются на 10-50% лучше." },
      { face: "thumbs", text: "Вывод второй: то, откуда пришло знание, влияет на то, как его можно забыть.", next: "menu" },
    ],
    p3: [
      { face: "idea", text: "Третья статья превращает эти выводы в метод. Он называется AdaPop, от Adaptive Popularity." },
      { face: "think", fig: "uniform", text: "Обычные методы давят на все факты одинаково. Но популярные факты сидят глубже редких." },
      { face: "explain", fig: "adapop", text: "AdaPop задаёт силу забывания для каждого факта отдельно. Он берёт оценку популярности извне, например ссылки Wikidata или LLM-судью, и сочетает её с уверенностью модели в токенах." },
      { face: "point", text: "Популярные факты получают сильный толчок, редкие более мягкий. Так мы не стираем лишнего." },
      { face: "calm", fig: "balance", text: "А баланс между забыванием и сохранением остального настраивается автоматически." },
      { face: "cheer", text: "Статью приняли на EACL 2027!", next: "menu" },
    ],
    p4: [
      { face: "think", text: "Четвёртая статья: «The Erasure Index», только что вышла на arXiv! Она задаёт прямой вопрос: после разобучения факт правда удалён или просто спрятан?" },
      { face: "explain", fig: "ei", text: "Мы считаем, за сколько шагов LoRA забытые факты возвращаются, и делим на шаги, за которые та же модель учит придуманные с нуля факты (а на синтетике ещё проще: сравниваем напрямую с оракулом)." },
      { face: "surprised", fig: "soon", text: "На трёх моделях, трёх бенчмарках и девяти методах ни одна настройка не показала настоящего стирания. На TOFU факты возвращаются за 16-31% шагов оракула!" },
      { face: "oops", text: "А когда EI >> 1, причина не в удалении: разброс по сидам, расхождение оптимизатора, пустые ответы или общие слова." },
      { face: "wow", text: "А для RMU даже обучение не нужно: простой повтор вопроса в промпте поднял recall одного чекпоинта с 0.08 до 0.78!" },
      { face: "thumbs", text: "Вывод четвёртый: метрика забывания измеряет подавление, а не удаление.", next: "menu" },
    ],
    end: [
      { face: "heart", text: "Вот и весь мой путь на сегодня: четыре статьи, от популярности до возврата знаний. Спасибо, что выслушал(а)!" },
      { face: "ask", text: "Оставишь мне отзыв? Даже одна строчка очень поможет.",
        choices: [{ label: "Конечно, напишу", next: "form" }, { label: "Не сейчас", next: "bye" }] },
    ],
    bye: [{ face: "thanks", text: "Ничего страшного. Спасибо за твоё время!", choices: "finish" }],
    sent: [{ face: "love", text: "Получила! Большое спасибо. Я прочитаю каждое слово.", choices: "finish" }],
  },

  /* ================= CHINESE ================= */
  zh: {
    start: [
      { face: "hello", text: "你好！我是 Anna，研究大语言模型中的机器遗忘（machine unlearning）。" },
      { face: "cheer", text: "这里是我到目前为止的研究之路：关于大语言模型遗忘的四篇论文。" },
      { face: "ask", text: "第一个问题：你知道什么是机器遗忘吗？",
        choices: [{ label: "知道", next: "knows" }, { label: "不太了解", next: "explain" }] },
    ],
    knows: [{ face: "sparkle", text: "太好了，那我们跳过基础部分！", next: "menu" }],
    explain: [
      { face: "explain", fig: "model", text: "语言模型会从训练数据中学到大量事实，这些事实存储在它的参数里。" },
      { face: "think", fig: "forget", text: "有时某个事实需要被删除，因为它可能涉及隐私、不安全，或者已经过时。" },
      { face: "point", text: "从头重新训练模型的成本太高。所以机器遗忘方法直接修改训练好的模型，只让它忘掉选定的事实。" },
      { face: "idea", fig: "balance", text: "难点在于平衡：忘掉目标事实，同时保留模型的其他知识。", next: "menu" },
    ],
    menu: [{ face: "present", text: "你想听我讲哪篇论文？", choices: "papers" }],
    p1: [
      { face: "explain", text: "我的第一篇论文是《The Silence of the Facts》。我在 ACL 2026 学生研究研讨会（SRW）上做了口头报告，它也将作为海报在 NeurIPS 2026 的 WiML 研讨会上展示。" },
      { face: "think", fig: "equal", text: "遗忘方法的评测通常默认所有事实都一样容易忘掉。我想验证这一点。" },
      { face: "idea", fig: "popularity", text: "我的猜想是：关键在于流行度。热门事实在训练数据中随处可见，冷门事实只出现几次。" },
      { face: "present", fig: "unlamb", text: "我把 PopQA 数据集改编成遗忘任务，得到了 UNLamb：1.16 万个问答对，按 PopQA 的流行度分为冷门事实和热门事实。" },
      { face: "surprised", fig: "result1", text: "冷门事实很容易删除，而且没有副作用。热门事实却很顽固，模型越大越难忘掉。" },
      { face: "oops", text: "更糟的是，强行删除热门事实常常会连带损伤相关的知识。" },
      { face: "thumbs", text: "第一个结论：流行度是机器遗忘的一道障碍。", next: "menu" },
    ],
    p2: [
      { face: "explain", text: "第二篇论文是《Anatomy of Unlearning》，发表在 ACL 2026。它的早期版本曾作为海报在 ICLR 2026 的研讨会上展示。" },
      { face: "think", fig: "twosources", text: "模型学到一个事实有两种途径：预训练，或之后的监督微调（SFT）。这种区别很少有人研究。" },
      { face: "present", fig: "duet", text: "所以我从零构建了 DUET：2.86 万个 Wikidata 三元组。我们用多种方式衡量每个事实的流行度：Wikidata 站点链接数、LLM 评审，以及在 Pile 语料中的词频。" },
      { face: "point", text: "热门事实同样明显更难抹去。" },
      { face: "surprised", fig: "curves", text: "两类模型的反应也很不一样。直接对预训练模型做遗忘很不稳定：模型会重新学回事实，或者忘掉太多。" },
      { face: "sparkle", text: "如果先在待遗忘数据上做一步 SFT，遗忘会更平滑、更稳定，其余知识的保留率高出 10-50%。" },
      { face: "thumbs", text: "第二个结论：知识从哪里来，决定了它能怎样被忘掉。", next: "menu" },
    ],
    p3: [
      { face: "idea", text: "第三篇论文把这些发现变成了一个方法，叫 AdaPop，即 Adaptive Popularity（自适应流行度）。" },
      { face: "think", fig: "uniform", text: "现有方法对每个事实施加同样的力度。但热门事实比冷门事实扎根更深。" },
      { face: "explain", fig: "adapop", text: "AdaPop 为每个事实单独设定遗忘力度。它从模型外部获取流行度分数，比如 Wikidata 站点链接数或 LLM 评审，再结合模型自身的词元置信度。" },
      { face: "point", text: "热门事实受到更强的推力，冷门事实则更温和，以免删掉太多。" },
      { face: "calm", fig: "balance", text: "它还会自动调节「遗忘」与「保留其余知识」之间的平衡。" },
      { face: "cheer", text: "这篇论文已被 EACL 2027 接收！", next: "menu" },
    ],
    p4: [
      { face: "think", text: "第四篇论文《The Erasure Index》刚发布在 arXiv 上！它直击核心问题：模型遗忘之后，事实是真的删掉了，还是仅仅被隐藏了？" },
      { face: "explain", fig: "ei", text: "我们用小 LoRA 适配器测出重新学回遗忘事实所需的步数，再除以同一模型学习全新虚构事实的步数（在合成数据上更简单，直接和预言机对比即可）。" },
      { face: "surprised", fig: "soon", text: "在三个模型家族、三个基准和九种方法上，没有任何配置真正抹除了知识。在 TOFU 上，遗忘事实只需预言机 16-31% 的步数就能恢复！" },
      { face: "oops", text: "即使某些运行达到 EI >> 1，仔细看结果就会发现原因：随机种子波动、损失发散、输出损坏或空洞回答。" },
      { face: "wow", text: "在 RMU 上甚至不需要微调：仅仅在提示里重复几遍问题，就把一个模型的回忆率从 0.08 拉到了 0.78！" },
      { face: "thumbs", text: "第四个结论：仅看遗忘分数测到的是抑制，而不是真正的删除。", next: "menu" },
    ],
    end: [
      { face: "heart", text: "这就是我目前的研究之路：从流行度到知识恢复的四篇论文。谢谢你听完！" },
      { face: "ask", text: "可以给我一些反馈吗？哪怕一句话也很有帮助。",
        choices: [{ label: "好的，我来写", next: "form" }, { label: "这次先不了", next: "bye" }] },
    ],
    bye: [{ face: "thanks", text: "没关系！谢谢你抽出时间。", choices: "finish" }],
    sent: [{ face: "love", text: "收到啦！非常感谢，我会认真读每一个字。", choices: "finish" }],
  },
};
