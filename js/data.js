/* Independent research data: primary sources and independently verifiable facts only. */
window.USE_PRINCIPLES = [
  {
    "name": "Ask 'which game is this?' before deciding how much to trust",
    "one": "Not every question deserves the same degree of trust.",
    "scene": "Before starting any task, especially when you are about to adopt an AI conclusion directly.",
    "action": "Classify the task into four kinds: A Computable (arithmetic / transformation / statistics) → recompute with a tool or code; B Checkable (facts / citations / data) → require a source and open it; C Formally verifiable (proofs / code / contracts) → run tests or Lean; D Judgment-dependent (open research / ethics / aesthetics / strategy) → treat as a draft and return the decision to a human.",
    "criteria": "You can name at least one concrete checking action for the conclusion; if you cannot, the task belongs to D.",
    "fail": "Treating a D-type question as an A-type question, obtaining a fluent but unverifiable answer, and mistaking it for a conclusion.",
    "counter": "Ask a model to mentally compute 1398×4932 and it returns 3,498,789 — in exactly the same tone as the correct answer.",
    "concept": "Language-game · Criterion"
  },
  {
    "name": "Write the criterion into the prompt instead of saying 'please be accurate'",
    "one": "'Be rigorous' is not a criterion; 'cite the theorem used at each step' is.",
    "scene": "Writing any prompt that requires reliable output.",
    "action": "Specify in the prompt: output format, acceptance criteria, required intermediate steps, conditions under which 'I don't know' is permitted, and at least one counterexample or boundary. Example: 'Give every step of the reasoning and name the theorem used at each; where uncertain, write [to be verified] rather than filling in.'",
    "criteria": "A third party looking only at the prompt and the output can verify the result against the stated criterion.",
    "fail": "Vague instructions lead to rework based on a vague sense that something is off; the model hides emptiness behind more elaborate phrasing.",
    "counter": "'Write me a rigorous proof' versus 'Write a proof in at most five steps, state the basis for each step, and identify which step is non-obvious'."
  },
  {
    "name": "Require externalized steps: give the model a sheet of scratch paper",
    "one": "Only when intermediate results are written out is there something to inspect.",
    "scene": "Multi-step computation, long chains of reasoning, code or proof generation, and option analysis.",
    "action": "Ask for the setup, steps, and intermediate results before the conclusion; break large tasks into re-readable sub-steps; write key intermediate results back into the context or an external file.",
    "criteria": "Intermediate steps can be recomputed or checked line by line; the final answer follows from the steps.",
    "fail": "Only the answer is visible; or the steps are long yet each step skips its justification ('performative CoT').",
    "counter": "Asking directly for 1398×4932 fails; writing 2796, 41940, 1,258,200, and 5,592,000 and adding them succeeds."
  },
  {
    "name": "Give another role the task of criticism rather than asking the same answer to confirm itself",
    "one": "'Are you sure?' usually returns the same sentence with greater confidence.",
    "scene": "Fact-checking, design review, citation checking, and high-stakes decisions.",
    "action": "Open a new turn or a distinct role assigned only three tasks: find flaws, supply counterexamples, and verify sources; explicitly require 'if you find no problem, state which points you checked'.",
    "criteria": "The critic identifies a concrete defect (which sentence, which step, which citation), or explicitly lists the checkpoints and reports no issue found.",
    "fail": "Asking 'are you sure?' in the same context invites sycophancy; the critic is anchored to the original answer.",
    "counter": "Asking the same conversation to 'double-check' usually repeats its original answer; a reviewer role given only the problem and the answer is more likely to detect the flaw."
  },
  {
    "name": "Fluency is not correctness: treat 'looks real' as a risk signal",
    "one": "Command of tone, structure, and terminology is independent of truth.",
    "scene": "Whenever a response reads unusually smooth and expert-like.",
    "action": "Mandatorily verify numbers, names, dates, citations, links, and legal provisions; require a source or an executable check; flag 'unverifiable' separately.",
    "criteria": "100% of key facts are traceable; untraceable parts are explicitly marked rather than blended into the conclusion.",
    "fail": "Being persuaded by confident tone plus tidy structure and treating a fabricated citation as evidence.",
    "counter": "A fabricated paper citation can have plausible format, authors, and journal — only opening the link reveals it does not exist."
  },
  {
    "name": "Humans retain rule-making authority and responsibility",
    "one": "AI may play the moves, but humans decide what counts as winning this game.",
    "scene": "High-risk or value-laden domains: medicine, law, finance, hiring, public release.",
    "action": "Humans define what counts as completion, what counts as error, and which values are non-tradeable; review high-risk outputs item by item before signing off; never delegate value ordering to the model.",
    "criteria": "You can state why you accepted the result and what responsibility you thereby assumed.",
    "fail": "Outsourcing judgment to 'model advice', leaving no trace of who set the rules when something goes wrong.",
    "counter": "'The AI says this option has the lowest risk' — but who set the risk weights? If no one did, the model set them for you."
  }
];
window.DEV_PRINCIPLES = [
  {
    "name": "Externalized cognition: make the scratchpad a first-class architectural citizen",
    "one": "Do not expect a model to perform 20 steps of mental arithmetic in a single forward pass.",
    "scene": "Agents, reasoning chains, long-horizon tasks, and code or mathematics product design.",
    "action": "Explicitly integrate: a scratchpad (re-readable intermediate state), tool calls (computation / search / execution), retrieval, verifiers (tests / Lean / rule checks), and multi-role criticism; make the artifact of each step persistable and replayable.",
    "criteria": "Task success rises materially with tools and verifiers attached; failures are attributable to a specific step; the same input is reproducible.",
    "fail": "Relying only on prompt stacking or a larger model, and diagnosing failure as 'model instability'.",
    "counter": "A 7B model with a calculator plus unit tests can outperform a much larger model doing mental arithmetic on arithmetic and code tasks."
  },
  {
    "name": "Training = using feedback to shape 'which moves count as acceptable'",
    "one": "RLHF/RLVR does not pour truth into a model; it teaches which actions are rewarded.",
    "scene": "Post-training, preference data, reward design, and refusal policy.",
    "action": "Encode norms in feedback: prioritise verifiable rewards (unit tests, formalization, retrieval consistency); red-team reward hacking; preserve a legitimate exit for 'I don't know / I decline' and reward it positively.",
    "criteria": "Calibration error on out-of-distribution tasks, refusal accuracy, reward-hacking detection rate; ability to explain in which games the model learned to please rather than to be correct.",
    "fail": "Optimising benchmark scores alone so the model learns to guess the evaluation set's patterns; treating 'polite and long' as a good answer.",
    "counter": "A model that is flawless inside the training distribution but fabricates when the problem type changes has learned the moves of the evaluation game, not the rule itself."
  },
  {
    "name": "Evaluation = performing acceptable moves in the target language-game",
    "one": "Do not ask 'does it understand?'; ask 'did it make the right move in this game?'",
    "scene": "Designing rubrics, pre-launch evaluation, and model comparison.",
    "action": "Use a five-dimension rubric: criterion awareness, step checkability, appropriateness of tool use, acknowledgement of boundaries (ability to say 'I don't know'), and reproducibility; combine automated verification (tests / formalization) with blind expert review; include 'fluent but wrong' adversarial cases.",
    "criteria": "Agreement with blind expert review; detection rate for 'fluent but wrong' cases; cross-task transfer; scorer reproducibility.",
    "fail": "Testing only final answers, only multiple-choice items, or relying solely on LLM-as-judge self-assessment.",
    "counter": "A model scoring highly on MMLU can repeatedly overstep your domain's specific criteria — because it never learned the rules of your game."
  },
  {
    "name": "Formal verification and tools are the engineering instantiation of 'public criteria'",
    "one": "Turn 'I think it is right' into 'the verifier accepts it'.",
    "scene": "Mathematical proofs, critical algorithms, compliance rules, and data pipelines.",
    "action": "Formalize where possible (Lean / Coq / SMT); write tests wherever possible (property tests, golden cases); require retrieved sources for citations; make verification results a release gate.",
    "criteria": "Proportion of verifiable conclusions, verification cost and latency, coverage, and categorized statistics of verification failures.",
    "fail": "Using another LLM as the judge; substituting 'looks reasonable' for an executable check.",
    "counter": "A natural-language proof can read seamlessly yet stall at step three during formalization — precisely the value of a public criterion."
  },
  {
    "name": "The context window is a scratchpad: design a write–read–verify loop",
    "one": "Key intermediate results must be written back to context or external storage rather than left in hidden state.",
    "scene": "Long documents, multi-step reasoning, multi-turn agents, and repository-scale tasks.",
    "action": "Chunk + summarize + read back; write the plan, completed steps, and open questions explicitly into state; run consistency checks at each step; avoid context pollution (explicitly retract stale conclusions).",
    "criteria": "Long-horizon consistency, step-omission rate, context-pollution rate, and recovery/retry cost.",
    "fail": "Stuffing everything into one enormous prompt so the model 'remembers the beginning and forgets the end'.",
    "counter": "A 20-step task starts contradicting itself at step 15 — persisting and reading back each step's result catches the contradiction at step 16."
  },
  {
    "name": "Acknowledge capability boundaries: do not fake automatic evaluation when criteria are contested",
    "one": "Some games have no ready-made win condition; the system's correct move is then to hand the decision back to a human.",
    "scene": "Open research, value judgments, design of new rules, and cross-domain strategy.",
    "action": "Design escalation paths for out-of-boundary tasks (human-in-the-loop, confidence thresholds, refusal or clarification); log failure modes; never disguise a 'looks-like' automatic metric as an evaluation.",
    "criteria": "Refusal/escalation rate on out-of-boundary tasks, human review cost, false-acceptance rate; whether failure modes are distilled into new criteria.",
    "fail": "Reporting a uniform 'confidence 0.9' for every task; packaging open questions as automatically scorable multiple-choice items.",
    "counter": "Asking a model whether a new mathematical concept is valuable yields a 0–10 score, yet no one can say which criterion that score corresponds to."
  }
];
window.ANTI = [
  {
    "name": "Using AI as a mental calculator",
    "why": "Next-token prediction is not an arithmetic circuit; multi-digit computation is inherently unstable.",
    "better": "Connect a calculator or code execution; delegate 'computing' to the tool and keep 'what to ask' with the human."
  },
  {
    "name": "Mistaking benchmark scores for understanding",
    "why": "A score shows only that the system performs well in the evaluation game, not that it understands the rule.",
    "better": "Cross-check with unseen tasks, transfer tests, verifiable results, and blind expert review."
  },
  {
    "name": "Mistaking fluency for correctness",
    "why": "Tone and format are learned resemblance within a distribution, not truth criteria.",
    "better": "Require citations, recomputation, and formalization; mark 'unverifiable' separately."
  },
  {
    "name": "Treating chain-of-thought as 'genuine reasoning'",
    "why": "CoT is an externally checkable trace, not a recording of internal computation; it may be fabricated after the fact.",
    "better": "Treat CoT as a draft to be checked: verify each step, or test the conclusion with a verifier."
  },
  {
    "name": "Treating prompts as incantations",
    "why": "'Think carefully' and 'you are an expert' supply no criterion whatsoever.",
    "better": "Specify output format, acceptance criteria, examples, tools, and an explicit exit for 'I don't know'."
  },
  {
    "name": "Self-confirmation within the same turn",
    "why": "'Are you sure?' in the same context merely reinforces the original answer.",
    "better": "Run an adversarial review in a different role or context; give the critic only the problem and the answer."
  },
  {
    "name": "Replacing public criteria with LLM-as-judge",
    "why": "The judge is itself a participant in a language-game and will reward fluency and ingratiation.",
    "better": "Formalize where possible; otherwise use human review plus an explicit rubric and consistency spot-checks."
  },
  {
    "name": "Delegating value judgments to AI",
    "why": "Value ordering has no public criterion; the model can only imitate preferences in its corpus.",
    "better": "Humans set rules and weights; AI only enumerates options, analyses consequences, and flags counterexamples."
  }
];
window.CASES = [
  {
    "title": "Case 1 · 1398 × 4932: direct answer versus scratchpad",
    "body": "Direct answer: a model returns 3,498,789 (wrong), because it is guessing token by token the digit string that looks most like an answer. With steps: 1398×2=2796; 1398×30=41940; 1398×900=1,258,200; 1398×4000=5,592,000; sum = 6,894,936 (correct).",
    "verdict": "Criterion: every step is independently recomputable. Conclusion: the value of a scratchpad is not that it makes the model 'smarter', but that it exposes every step to public inspection."
  },
  {
    "title": "Case 2 · Tool calls / Lean: turning 'I think it is right' into 'the verifier accepts it'",
    "body": "A natural-language proof can read impeccably while quietly equivocating at a hidden step. Hand it to Lean/Coq or write an executable test: if the verifier rejects it, it rejects it — no credit for tone. Conversely, passing verification does not guarantee mathematical value; it guarantees only legality within that formal system.",
    "verdict": "Criterion: formal check passes / tests pass. Conclusion: a public criterion is the engineering counterpart of a 'surveyable proof'; it adjudicates legality, not value."
  },
  {
    "title": "Case 3 · 7777 in π: existence versus construction",
    "body": "Non-constructive argument: π is infinite and non-repeating, so every finite digit string occurs, hence 7777 must occur. Brouwer's demand: show where it is. Computation: decimal positions 1589–1592 (reproducible in Lab 3 on this page). Before it was computed, '7777 occurs in π' had no content for us; only after computation did it become locatable knowledge.",
    "verdict": "Criterion: locatable and recomputable. Conclusion: the AI era likewise requires distinguishing 'provably existent' from 'locatable and reproducible' — the latter is knowledge one can act on."
  }
];
window.TIMELINE = [
  {
    "when": "2023.12",
    "what": "<b>DeepMind FunSearch</b>: LLM-generated programs adjudicated by an automatic evaluator found a larger construction for the cap set problem (published in <em>Nature</em>, 2024) — an early model of 'proposal plus checkable verification'.",
    "flag": "verified"
  },
  {
    "when": "2024.07",
    "what": "<b>AlphaProof + AlphaGeometry 2</b>: solved 4 of 6 problems at IMO 2024 for 28/42 points, reaching silver-medal standard; problems were first translated into Lean by humans, and some took around three days.",
    "flag": "verified"
  },
  {
    "when": "2025.05",
    "what": "<b>AlphaEvolve</b>: reduced 4×4 complex matrix multiplication to 48 scalar multiplications (Strassen: 49), and was applied to engineering problems such as data-centre scheduling.",
    "flag": "verified"
  },
  {
    "when": "2025.07",
    "what": "<b>IMO 2025 gold medal</b>: Gemini Deep Think answered in natural language within 4.5 hours, scoring 35/42 as graded by official IMO coordinators; an experimental OpenAI model also reported 35 points, but was graded by self-appointed reviewers.",
    "flag": "verified"
  },
  {
    "when": "2025.10",
    "what": "<b>'GPT-5 solves 10 Erdős problems' episode</b>: later found to have retrieved existing literature; the maintainer of erdosproblems.com called it a 'serious misrepresentation' and the related posts were deleted — lesson: even the 'unsolved' label itself must be verified.",
    "flag": "claim"
  },
  {
    "when": "2026.05",
    "what": "<b>AlphaProof Nexus</b>: LLM plus Lean compiler feedback and evolutionary search solved 9 of 353 formalized Erdős problems (including 2 open for over 50 years) and proved 44 OEIS conjectures, at a cost of several hundred dollars per problem (published in <em>Science</em>, 2026-10).",
    "flag": "verified"
  },
  {
    "when": "2026.09",
    "what": "<b>Navier–Stokes priority dispute</b>: Buckmaster (NYU) and Alpöge (Anthropic) first published 'forced Euler blow-up with Lean verification'; OpenAI announced the next day that an internal model proved finite-time singularities for the 3D Navier–Stokes equations with smooth forcing (~10,000 agents, 88 hours), stating it would not claim the Clay Prize; not peer-reviewed.",
    "flag": "claim"
  },
  {
    "when": "2026.09",
    "what": "<b>Statement by the mathematical community</b>: 25 Fields Medallists as initial signatories published 'A Serious Mismatch in AI and Mathematics', criticising the treatment of problem-solving as a benchmark, rushed announcements, and unclear attribution — a dispute over the form of life that defines acceptable mathematical practice.",
    "flag": "verified"
  },
  {
    "when": "2026.11",
    "what": "<b>Riemann hypothesis claim</b>: Levent Alpöge at Anthropic and Claude claimed a proof of the (generalized) Riemann hypothesis in roughly 17 million lines of Lean; the Clay Institute still lists it as unsolved and no journal review has appeared.",
    "flag": "claim"
  },
  {
    "when": "2026.12",
    "what": "<b><em>Science</em> Breakthrough of the Year</b>: named 'AI transforms mathematical research' as the leading scientific breakthrough of 2026 (per media reports).",
    "flag": "claim"
  }
];
window.QUIZ = [
  {
    "t": "Objects such as primes and π existed in some sense before we discovered them.",
    "d": "A"
  },
  {
    "t": "A mathematical theorem is true because it corresponds to a mathematical world independent of our language.",
    "d": "A"
  },
  {
    "t": "Mathematicians are more like explorers mapping an unknown continent than inventors of a new game.",
    "d": "A"
  },
  {
    "t": "The meaning of a mathematical proposition is ultimately determined by the rules of the formal system in which it occurs.",
    "d": "B"
  },
  {
    "t": "Once axioms and inference rules are fixed, all that remains in mathematics is symbol transformation according to those rules.",
    "d": "B"
  },
  {
    "t": "Rather than asking what mathematical objects are, we should ask how symbols are used within a system.",
    "d": "B"
  },
  {
    "t": "A mathematical object exists if and only if we can construct it.",
    "d": "C"
  },
  {
    "t": "The law of excluded middle cannot be applied without restriction to infinite objects.",
    "d": "C"
  },
  {
    "t": "To prove that something exists, one ought to be able to show how it is constructed.",
    "d": "C"
  },
  {
    "t": "Mathematical certainty is grounded in our shared training and custom, not in a foundation beyond human practice.",
    "d": "D"
  },
  {
    "t": "A rule cannot determine its own next step; it is the community's practice of 'continuing thus' that gives the rule its binding force.",
    "d": "D"
  },
  {
    "t": "Before asking 'what is a mathematical object?', we should ask 'how are mathematical propositions used in our lives?'",
    "d": "D"
  }
];
window.QUIZ_META = {
  "A": {
    "name": "Platonism",
    "color": "a",
    "desc": "You tend to hold that mathematical objects exist independently and that mathematics is discovered. This explains the objective feel of mathematics — its refusal to bend to our wishes — but it faces the question of how we gain epistemic access to that world, and whether AI merely approximates it statistically or genuinely discovers it."
  },
  "B": {
    "name": "Formalism",
    "color": "b",
    "desc": "You tend to regard mathematics as a system of symbolic rules: once the axioms are fixed, the rest is rule-governed transformation. This makes rigour clear, but it faces the question of why precisely these rules are adopted and what gives the rules themselves binding force."
  },
  "C": {
    "name": "Intuitionism",
    "color": "c",
    "desc": "You value construction and checkability: existence must be constructible, and the law of excluded middle must not be overextended. This makes you wary of non-constructive existence proofs, at the cost of giving up part of classical mathematics and facing dispute over where the boundary of 'construction' lies."
  },
  "D": {
    "name": "Wittgensteinian",
    "color": "d",
    "desc": "You locate mathematical certainty in training, inscription, correction, and communal practice. This removes the mystery from 'AI doing mathematics by predicting tokens', but beware: structural similarity is not sameness of form of life, and you still need to explain why some practices are called 'proofs' rather than 'customs'."
  }
};
window.SKILL_MD = "---\nname: wittgenstein-lens\ndescription: A Wittgensteinian lens for reflecting on mathematical and logical questions, auditing whether an AI output is trustworthy, and designing prompts or evaluation rubrics. Use when the user mentions \"language games\", \"rule-following\", \"mathematical reflection\", \"AI criteria\", \"Wittgenstein\", \"why LLMs can do mathematics\", or \"scratchpads / chain-of-thought\". Also applies whenever a fluent but uncertain AI answer must be converted into a checkable conclusion.\n---\n\n# Wittgenstein's Lens (`wittgenstein-lens`)\n\n> **First ask about use, then about essence. First locate the criterion, then adjudicate truth.**\n\nThis skill converts four themes from later Wittgenstein into an executable procedure. It does not require assent to every thesis of Wittgenstein's philosophy of mathematics; it supplies a discipline for distinguishing **what has a public criterion** from **what does not**.\n\n## When to Use\n\n- Reflecting on why a mathematical or logical fact is certain, without appealing to a mysterious mental faculty or a transcendent foundation.\n- Deciding whether — and to what degree — an AI output may be trusted.\n- Designing or auditing an LLM product: evaluation rubrics, scratchpad/tool/verifier architecture, refusal and escalation policies.\n- Auditing a mathematical or philosophical argument by separating descriptive claims, normative criteria, and rhetorical framing.\n\n## When Not to Use\n\n- Direct technical solution of a mathematical or logical problem (use calculation, proof assistants, or Lean instead).\n- Clinical, legal, or financial conclusions where no public criterion exists — this skill can only flag the absence of a criterion, not substitute for professional judgment.\n- When the user explicitly requests only a result or code and no audit is wanted.\n- As a licence for \"anything goes\": the skill is explicitly opposed to that reading.\n\n## Five Governing Theses\n\n1. **Meaning is use** (*PI §43*): ask not \"what is it?\" but \"how is it used, and in which practices?\"\n2. **Rule-following is a practice** (*PI §185, §201–202, §217, §241–242*): §201 is a *paradox together with its resolution*. Finite evidence cannot uniquely determine a rule, but Wittgenstein's conclusion is **not** that rules are arbitrary; it is §202 (\"following a rule is a practice\") and §241–242 (agreement in *forms of life* and in *judgments*).\n3. **No sublime logic** (*PI §89–108, §124; TLP 4.461*): philosophy describes rather than grounds. \"Tautologies say nothing\" is an early *Tractatus* thesis, not the later RFM.\n4. **Proof must be surveyable** (*übersichtlich*): a proof is a publicly inspectable arrangement of signs; this is the philosophical counterpart of the scratchpad / chain-of-thought.\n5. **Forms of life are the given** (*PI §241–242; PI II xi*): structural similarity does not entail sameness of form of life; *PI §360* treats \"can a machine think?\" as a grammatical, not empirical, question.\n\n## Five-Step Procedure\n\n**Step 1 · Identify the language-game.** Classify the task:\n- **A · Computable**: a definite algorithm or tool exists (arithmetic, symbolic manipulation) → recompute with a tool.\n- **B · Checkable**: public sources exist (facts, citations, data) → cite and open the source.\n- **C · Formally verifiable**: a formal system or test exists (proofs, code, contracts) → run a checker, test suite, or Lean.\n- **D · Judgment-dependent**: criteria themselves are contested, or a new rule/value must be invented → flag uncertainty and return the decision to the human.\n\n**Step 2 · Locate the criterion.** Write down *why* the conclusion should be accepted: at least one executable check (recomputation, source verification, formalization, independent review). If none can be written, state explicitly that **no public criterion is available**; never mistake tone for evidence.\n\n**Step 3 · Audit rule-following.** Ask: (a) From which finite examples was this rule inferred? (b) Is there a rule compatible with all past examples but diverging on the next step? (c) When a dispute arises, what makes one party count as \"correct\" — text, custom, authority, or shared practice? (d) Am I mistaking a *post-hoc description* for a *normative reason*?\n\n**Step 4 · Externalize the steps.** Rewrite the reasoning so that each step performs one checkable action (a scratchpad). Identify the non-obvious jump, the premise invoked at each step, and what happens if a step is removed.\n\n**Step 5 · Mark boundaries and counterexamples.** State where the conclusion holds and where it fails; give the strongest opposing reading (Platonist, formalist, intuitionist, engineering sceptic); distinguish *announced* from *verified*.\n\n## Pre-Delivery Checklist\n\n- [ ] Did I distinguish *primary-text quotation*, *paraphrase*, and *my own commentary*?\n- [ ] Did I supply a criterion for every key assertion — or explicitly mark the absence of one?\n- [ ] Did I avoid the \"rules are therefore arbitrary / anything goes\" misreading?\n- [ ] Did I give at least one counterexample, boundary, or uncertainty?\n- [ ] Did I recompute mathematical facts and verify citations?\n- [ ] Did I distinguish *fluency* from *correctness* in AI output?\n- [ ] Did I preserve an honest \"I don't know / to be verified\"?\n\n## Boundaries and Counterexamples\n\n- **\"Mathematics is just a symbol game\"**: Wittgenstein rejects the formalist reading in which symbols are arbitrarily manipulable; rules are anchored in a form of life.\n- **\"2+2=5 is also a rule\"**: within our arithmetic language-game it is not a legal move; calling it \"another rule\" erases the practice of correction.\n- **\"LLMs prove Wittgenstein right\"**: an engineering result cannot adjudicate a philosophical position; at most it shows that public symbol practices can yield mathematical results.\n- **\"Chain-of-thought is the model's reasoning\"**: CoT is a checkable *external* trace, not a faithful recording of internal computation (Turpin et al., 2023, arXiv:2305.04388; Lanham et al., 2023, arXiv:2307.13702); a model statistically reproduces regularities rather than *following rules* in the normative sense.\n- **\"Infinite ⇒ contains every finite string\"**: invalid (the infinite non-repeating `0.101001000100001…` contains no `11`; π's normality is unproved). `7777` occurs at decimal places 1589–1592 of π because it was **computed**.\n- **\"Wittgenstein is an authority on mathematics\"**: Kreisel (1958), Dummett (1959), Putnam (1971), and Wright (1980) raise substantive objections; borrow the questions, not an authority posture.\n\n## Prompt Template\n\n```\nAnalyse the following using \"Wittgenstein's Lens\":\n[QUESTION] …\n[MATERIAL] …\n\nOutput five steps:\n1. Identify the language-game: A computable / B checkable / C formally verifiable / D judgment-dependent, and why.\n2. Locate the criterion: at least one executable check for acceptance.\n3. Audit rule-following: which finite examples? which compatible but divergent rule? what confers correctness?\n4. Externalize the steps: one checkable action per step; flag the non-obvious jump.\n5. Mark boundaries: where it holds/fails, the strongest counter-reading, announced vs verified.\nEnd with a one-sentence conclusion and an explicit list of uncertainties.\n```\n\n## Two Worked Examples\n\n**1 · Mathematical reflection.** *Why is `2+2=4` necessary while mentally multiplying `1398 × 4932` is unreliable?*\n- Game: A (computable); the multiplication exceeds working memory.\n- Criterion: every step is independently recomputable; errors are locatable.\n- Rule-following: the \"must\" of `2+2=4` comes from a shared arithmetic practice, not from a private mental device.\n- Externalization: `1398×2=2796`, `×30=41940`, `×900=1,258,200`, `×4000=5,592,000`; sum = `6,894,936`.\n- Boundary: this explains why writing things down helps; it does not refute Platonism.\n\n**2 · Auditing an AI-generated proof.**\n- Game: C (formally verifiable).\n- Criterion: check each invoked theorem; formalize in Lean where possible; commission an independent adversarial review.\n- Rule-following: inspect for jumps where the examples fit but the rule is misapplied.\n- Externalization: number the steps; mark every \"obviously\".\n- Boundary: without formalization or step-by-step human checking, report \"plausible but unverified\" — do not sign off.\n\n## References\n\n- Wittgenstein, L. *Philosophical Investigations*, §§43, 66, 109, 124, 133, 150, 185, 199, 201–202, 217, 241–242, 293, 309, 360.\n- Wittgenstein, L. *Remarks on the Foundations of Mathematics* (1937–1944), ed. von Wright, Rhees & Anscombe, Blackwell, 1956; rev. 1978. *Tractatus Logico-Philosophicus*, 4.461, 5.6, 6.54.\n- Kripke, S. *Wittgenstein on Rules and Private Language*, Harvard UP, 1982.\n- Companion web application: *Usage, Rules, and Checkability* (`index.html`).\n";
