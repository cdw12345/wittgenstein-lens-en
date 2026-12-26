# Appendix: AI Principles, Anti-patterns, Cases, Timeline, and Self-assessment

## Using AI (6 principles)

1. **Ask 'which game is this?' before deciding how much to trust** (Language-game · Criterion) — Not every question deserves the same degree of trust.
   - Scenario: Before starting any task, especially when you are about to adopt an AI conclusion directly.
   - Action: Classify the task into four kinds: A Computable (arithmetic / transformation / statistics) → recompute with a tool or code; B Checkable (facts / citations / data) → require a source and open it; C Formally verifiable (proofs / code / contracts) → run tests or Lean; D Judgment-dependent (open research / ethics / aesthetics / strategy) → treat as a draft and return the decision to a human.
   - Criterion: You can name at least one concrete checking action for the conclusion; if you cannot, the task belongs to D.
   - Failure mode: Treating a D-type question as an A-type question, obtaining a fluent but unverifiable answer, and mistaking it for a conclusion.
   - Counterexample: Ask a model to mentally compute 1398×4932 and it returns 3,498,789 — in exactly the same tone as the correct answer.
2. **Write the criterion into the prompt instead of saying 'please be accurate'** (undefined) — 'Be rigorous' is not a criterion; 'cite the theorem used at each step' is.
   - Scenario: Writing any prompt that requires reliable output.
   - Action: Specify in the prompt: output format, acceptance criteria, required intermediate steps, conditions under which 'I don't know' is permitted, and at least one counterexample or boundary. Example: 'Give every step of the reasoning and name the theorem used at each; where uncertain, write [to be verified] rather than filling in.'
   - Criterion: A third party looking only at the prompt and the output can verify the result against the stated criterion.
   - Failure mode: Vague instructions lead to rework based on a vague sense that something is off; the model hides emptiness behind more elaborate phrasing.
   - Counterexample: 'Write me a rigorous proof' versus 'Write a proof in at most five steps, state the basis for each step, and identify which step is non-obvious'.
3. **Require externalized steps: give the model a sheet of scratch paper** (undefined) — Only when intermediate results are written out is there something to inspect.
   - Scenario: Multi-step computation, long chains of reasoning, code or proof generation, and option analysis.
   - Action: Ask for the setup, steps, and intermediate results before the conclusion; break large tasks into re-readable sub-steps; write key intermediate results back into the context or an external file.
   - Criterion: Intermediate steps can be recomputed or checked line by line; the final answer follows from the steps.
   - Failure mode: Only the answer is visible; or the steps are long yet each step skips its justification ('performative CoT').
   - Counterexample: Asking directly for 1398×4932 fails; writing 2796, 41940, 1,258,200, and 5,592,000 and adding them succeeds.
4. **Give another role the task of criticism rather than asking the same answer to confirm itself** (undefined) — 'Are you sure?' usually returns the same sentence with greater confidence.
   - Scenario: Fact-checking, design review, citation checking, and high-stakes decisions.
   - Action: Open a new turn or a distinct role assigned only three tasks: find flaws, supply counterexamples, and verify sources; explicitly require 'if you find no problem, state which points you checked'.
   - Criterion: The critic identifies a concrete defect (which sentence, which step, which citation), or explicitly lists the checkpoints and reports no issue found.
   - Failure mode: Asking 'are you sure?' in the same context invites sycophancy; the critic is anchored to the original answer.
   - Counterexample: Asking the same conversation to 'double-check' usually repeats its original answer; a reviewer role given only the problem and the answer is more likely to detect the flaw.
5. **Fluency is not correctness: treat 'looks real' as a risk signal** (undefined) — Command of tone, structure, and terminology is independent of truth.
   - Scenario: Whenever a response reads unusually smooth and expert-like.
   - Action: Mandatorily verify numbers, names, dates, citations, links, and legal provisions; require a source or an executable check; flag 'unverifiable' separately.
   - Criterion: 100% of key facts are traceable; untraceable parts are explicitly marked rather than blended into the conclusion.
   - Failure mode: Being persuaded by confident tone plus tidy structure and treating a fabricated citation as evidence.
   - Counterexample: A fabricated paper citation can have plausible format, authors, and journal — only opening the link reveals it does not exist.
6. **Humans retain rule-making authority and responsibility** (undefined) — AI may play the moves, but humans decide what counts as winning this game.
   - Scenario: High-risk or value-laden domains: medicine, law, finance, hiring, public release.
   - Action: Humans define what counts as completion, what counts as error, and which values are non-tradeable; review high-risk outputs item by item before signing off; never delegate value ordering to the model.
   - Criterion: You can state why you accepted the result and what responsibility you thereby assumed.
   - Failure mode: Outsourcing judgment to 'model advice', leaving no trace of who set the rules when something goes wrong.
   - Counterexample: 'The AI says this option has the lowest risk' — but who set the risk weights? If no one did, the model set them for you.

## Developing AI (6 principles)

1. **Externalized cognition: make the scratchpad a first-class architectural citizen** (undefined) — Do not expect a model to perform 20 steps of mental arithmetic in a single forward pass.
   - Scenario: Agents, reasoning chains, long-horizon tasks, and code or mathematics product design.
   - Action: Explicitly integrate: a scratchpad (re-readable intermediate state), tool calls (computation / search / execution), retrieval, verifiers (tests / Lean / rule checks), and multi-role criticism; make the artifact of each step persistable and replayable.
   - Criterion: Task success rises materially with tools and verifiers attached; failures are attributable to a specific step; the same input is reproducible.
   - Failure mode: Relying only on prompt stacking or a larger model, and diagnosing failure as 'model instability'.
   - Counterexample: A 7B model with a calculator plus unit tests can outperform a much larger model doing mental arithmetic on arithmetic and code tasks.
2. **Training = using feedback to shape 'which moves count as acceptable'** (undefined) — RLHF/RLVR does not pour truth into a model; it teaches which actions are rewarded.
   - Scenario: Post-training, preference data, reward design, and refusal policy.
   - Action: Encode norms in feedback: prioritise verifiable rewards (unit tests, formalization, retrieval consistency); red-team reward hacking; preserve a legitimate exit for 'I don't know / I decline' and reward it positively.
   - Criterion: Calibration error on out-of-distribution tasks, refusal accuracy, reward-hacking detection rate; ability to explain in which games the model learned to please rather than to be correct.
   - Failure mode: Optimising benchmark scores alone so the model learns to guess the evaluation set's patterns; treating 'polite and long' as a good answer.
   - Counterexample: A model that is flawless inside the training distribution but fabricates when the problem type changes has learned the moves of the evaluation game, not the rule itself.
3. **Evaluation = performing acceptable moves in the target language-game** (undefined) — Do not ask 'does it understand?'; ask 'did it make the right move in this game?'
   - Scenario: Designing rubrics, pre-launch evaluation, and model comparison.
   - Action: Use a five-dimension rubric: criterion awareness, step checkability, appropriateness of tool use, acknowledgement of boundaries (ability to say 'I don't know'), and reproducibility; combine automated verification (tests / formalization) with blind expert review; include 'fluent but wrong' adversarial cases.
   - Criterion: Agreement with blind expert review; detection rate for 'fluent but wrong' cases; cross-task transfer; scorer reproducibility.
   - Failure mode: Testing only final answers, only multiple-choice items, or relying solely on LLM-as-judge self-assessment.
   - Counterexample: A model scoring highly on MMLU can repeatedly overstep your domain's specific criteria — because it never learned the rules of your game.
4. **Formal verification and tools are the engineering instantiation of 'public criteria'** (undefined) — Turn 'I think it is right' into 'the verifier accepts it'.
   - Scenario: Mathematical proofs, critical algorithms, compliance rules, and data pipelines.
   - Action: Formalize where possible (Lean / Coq / SMT); write tests wherever possible (property tests, golden cases); require retrieved sources for citations; make verification results a release gate.
   - Criterion: Proportion of verifiable conclusions, verification cost and latency, coverage, and categorized statistics of verification failures.
   - Failure mode: Using another LLM as the judge; substituting 'looks reasonable' for an executable check.
   - Counterexample: A natural-language proof can read seamlessly yet stall at step three during formalization — precisely the value of a public criterion.
5. **The context window is a scratchpad: design a write–read–verify loop** (undefined) — Key intermediate results must be written back to context or external storage rather than left in hidden state.
   - Scenario: Long documents, multi-step reasoning, multi-turn agents, and repository-scale tasks.
   - Action: Chunk + summarize + read back; write the plan, completed steps, and open questions explicitly into state; run consistency checks at each step; avoid context pollution (explicitly retract stale conclusions).
   - Criterion: Long-horizon consistency, step-omission rate, context-pollution rate, and recovery/retry cost.
   - Failure mode: Stuffing everything into one enormous prompt so the model 'remembers the beginning and forgets the end'.
   - Counterexample: A 20-step task starts contradicting itself at step 15 — persisting and reading back each step's result catches the contradiction at step 16.
6. **Acknowledge capability boundaries: do not fake automatic evaluation when criteria are contested** (undefined) — Some games have no ready-made win condition; the system's correct move is then to hand the decision back to a human.
   - Scenario: Open research, value judgments, design of new rules, and cross-domain strategy.
   - Action: Design escalation paths for out-of-boundary tasks (human-in-the-loop, confidence thresholds, refusal or clarification); log failure modes; never disguise a 'looks-like' automatic metric as an evaluation.
   - Criterion: Refusal/escalation rate on out-of-boundary tasks, human review cost, false-acceptance rate; whether failure modes are distilled into new criteria.
   - Failure mode: Reporting a uniform 'confidence 0.9' for every task; packaging open questions as automatically scorable multiple-choice items.
   - Counterexample: Asking a model whether a new mathematical concept is valuable yields a 0–10 score, yet no one can say which criterion that score corresponds to.

## Anti-patterns (8)

1. **Using AI as a mental calculator** — Why dangerous: Next-token prediction is not an arithmetic circuit; multi-digit computation is inherently unstable. Better practice: Connect a calculator or code execution; delegate 'computing' to the tool and keep 'what to ask' with the human.
2. **Mistaking benchmark scores for understanding** — Why dangerous: A score shows only that the system performs well in the evaluation game, not that it understands the rule. Better practice: Cross-check with unseen tasks, transfer tests, verifiable results, and blind expert review.
3. **Mistaking fluency for correctness** — Why dangerous: Tone and format are learned resemblance within a distribution, not truth criteria. Better practice: Require citations, recomputation, and formalization; mark 'unverifiable' separately.
4. **Treating chain-of-thought as 'genuine reasoning'** — Why dangerous: CoT is an externally checkable trace, not a recording of internal computation; it may be fabricated after the fact. Better practice: Treat CoT as a draft to be checked: verify each step, or test the conclusion with a verifier.
5. **Treating prompts as incantations** — Why dangerous: 'Think carefully' and 'you are an expert' supply no criterion whatsoever. Better practice: Specify output format, acceptance criteria, examples, tools, and an explicit exit for 'I don't know'.
6. **Self-confirmation within the same turn** — Why dangerous: 'Are you sure?' in the same context merely reinforces the original answer. Better practice: Run an adversarial review in a different role or context; give the critic only the problem and the answer.
7. **Replacing public criteria with LLM-as-judge** — Why dangerous: The judge is itself a participant in a language-game and will reward fluency and ingratiation. Better practice: Formalize where possible; otherwise use human review plus an explicit rubric and consistency spot-checks.
8. **Delegating value judgments to AI** — Why dangerous: Value ordering has no public criterion; the model can only imitate preferences in its corpus. Better practice: Humans set rules and weights; AI only enumerates options, analyses consequences, and flags counterexamples.

## Cases (3)

1. **Case 1 · 1398 × 4932: direct answer versus scratchpad**
   - Direct answer: a model returns 3,498,789 (wrong), because it is guessing token by token the digit string that looks most like an answer. With steps: 1398×2=2796; 1398×30=41940; 1398×900=1,258,200; 1398×4000=5,592,000; sum = 6,894,936 (correct).
   - Criterion: every step is independently recomputable. Conclusion: the value of a scratchpad is not that it makes the model 'smarter', but that it exposes every step to public inspection.
2. **Case 2 · Tool calls / Lean: turning 'I think it is right' into 'the verifier accepts it'**
   - A natural-language proof can read impeccably while quietly equivocating at a hidden step. Hand it to Lean/Coq or write an executable test: if the verifier rejects it, it rejects it — no credit for tone. Conversely, passing verification does not guarantee mathematical value; it guarantees only legality within that formal system.
   - Criterion: formal check passes / tests pass. Conclusion: a public criterion is the engineering counterpart of a 'surveyable proof'; it adjudicates legality, not value.
3. **Case 3 · 7777 in π: existence versus construction**
   - Non-constructive argument: π is infinite and non-repeating, so every finite digit string occurs, hence 7777 must occur. Brouwer's demand: show where it is. Computation: decimal positions 1589–1592 (reproducible in Lab 3 on this page). Before it was computed, '7777 occurs in π' had no content for us; only after computation did it become locatable knowledge.
   - Criterion: locatable and recomputable. Conclusion: the AI era likewise requires distinguishing 'provably existent' from 'locatable and reproducible' — the latter is knowledge one can act on.

## Timeline (10, graded)

- **2023.12** [`verified`] — DeepMind FunSearch: LLM-generated programs adjudicated by an automatic evaluator found a larger construction for the cap set problem (published in Nature, 2024) — an early model of 'proposal plus checkable verification'.
- **2024.07** [`verified`] — AlphaProof + AlphaGeometry 2: solved 4 of 6 problems at IMO 2024 for 28/42 points, reaching silver-medal standard; problems were first translated into Lean by humans, and some took around three days.
- **2025.05** [`verified`] — AlphaEvolve: reduced 4×4 complex matrix multiplication to 48 scalar multiplications (Strassen: 49), and was applied to engineering problems such as data-centre scheduling.
- **2025.07** [`verified`] — IMO 2025 gold medal: Gemini Deep Think answered in natural language within 4.5 hours, scoring 35/42 as graded by official IMO coordinators; an experimental OpenAI model also reported 35 points, but was graded by self-appointed reviewers.
- **2025.10** [`claim`] — 'GPT-5 solves 10 Erdős problems' episode: later found to have retrieved existing literature; the maintainer of erdosproblems.com called it a 'serious misrepresentation' and the related posts were deleted — lesson: even the 'unsolved' label itself must be verified.
- **2026.05** [`verified`] — AlphaProof Nexus: LLM plus Lean compiler feedback and evolutionary search solved 9 of 353 formalized Erdős problems (including 2 open for over 50 years) and proved 44 OEIS conjectures, at a cost of several hundred dollars per problem (published in Science, 2026-10).
- **2026.09** [`claim`] — Navier–Stokes priority dispute: Buckmaster (NYU) and Alpöge (Anthropic) first published 'forced Euler blow-up with Lean verification'; OpenAI announced the next day that an internal model proved finite-time singularities for the 3D Navier–Stokes equations with smooth forcing (~10,000 agents, 88 hours), stating it would not claim the Clay Prize; not peer-reviewed.
- **2026.09** [`verified`] — Statement by the mathematical community: 25 Fields Medallists as initial signatories published 'A Serious Mismatch in AI and Mathematics', criticising the treatment of problem-solving as a benchmark, rushed announcements, and unclear attribution — a dispute over the form of life that defines acceptable mathematical practice.
- **2026.11** [`claim`] — Riemann hypothesis claim: Levent Alpöge at Anthropic and Claude claimed a proof of the (generalized) Riemann hypothesis in roughly 17 million lines of Lean; the Clay Institute still lists it as unsolved and no journal review has appeared.
- **2026.12** [`claim`] — Science Breakthrough of the Year: named 'AI transforms mathematical research' as the leading scientific breakthrough of 2026 (per media reports).

## Self-assessment (12 items, four dimensions)

1. [A] Objects such as primes and π existed in some sense before we discovered them.
2. [A] A mathematical theorem is true because it corresponds to a mathematical world independent of our language.
3. [A] Mathematicians are more like explorers mapping an unknown continent than inventors of a new game.
4. [B] The meaning of a mathematical proposition is ultimately determined by the rules of the formal system in which it occurs.
5. [B] Once axioms and inference rules are fixed, all that remains in mathematics is symbol transformation according to those rules.
6. [B] Rather than asking what mathematical objects are, we should ask how symbols are used within a system.
7. [C] A mathematical object exists if and only if we can construct it.
8. [C] The law of excluded middle cannot be applied without restriction to infinite objects.
9. [C] To prove that something exists, one ought to be able to show how it is constructed.
10. [D] Mathematical certainty is grounded in our shared training and custom, not in a foundation beyond human practice.
11. [D] A rule cannot determine its own next step; it is the community's practice of 'continuing thus' that gives the rule its binding force.
12. [D] Before asking 'what is a mathematical object?', we should ask 'how are mathematical propositions used in our lives?'

### Dimension interpretations

- **A · Platonism**: You tend to hold that mathematical objects exist independently and that mathematics is discovered. This explains the objective feel of mathematics — its refusal to bend to our wishes — but it faces the question of how we gain epistemic access to that world, and whether AI merely approximates it statistically or genuinely discovers it.
- **B · Formalism**: You tend to regard mathematics as a system of symbolic rules: once the axioms are fixed, the rest is rule-governed transformation. This makes rigour clear, but it faces the question of why precisely these rules are adopted and what gives the rules themselves binding force.
- **C · Intuitionism**: You value construction and checkability: existence must be constructible, and the law of excluded middle must not be overextended. This makes you wary of non-constructive existence proofs, at the cost of giving up part of classical mathematics and facing dispute over where the boundary of 'construction' lies.
- **D · Wittgensteinian**: You locate mathematical certainty in training, inscription, correction, and communal practice. This removes the mystery from 'AI doing mathematics by predicting tokens', but beware: structural similarity is not sameness of form of life, and you still need to explain why some practices are called 'proofs' rather than 'customs'.

### Scoring and classification logic

The 12 items map to four dimensions, three items each. Each item is a 5-point Likert single-choice question (1 = Strongly disagree … 5 = Strongly agree). A dimension's score is the sum of its three items (range 3–15). The highest-scoring dimension is the dominant tendency; ties are reported together rather than forced into a single winner. All computation runs locally in the browser.
