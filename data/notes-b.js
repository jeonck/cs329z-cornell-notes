/* CS329Z Cornell notes — part B (Lectures 8–13) */
UNITS.push({
  id: 'l08', n: 8, date: '2026-10-19', module: 'system', kind: 'lecture', source: 'slides',
  video: 'TlX_ft_PQIM', slides: 'lecture08.pdf',
  title: T('Multi-Agent Systems', '멀티 에이전트 시스템'),
  predict: [
    T('Two coding agents that coordinate vs. one agent doing both tasks: which wins, and why?', '협업하는 코딩 에이전트 둘 vs 두 과제를 혼자 하는 에이전트 하나, 누가 이길까요? 이유는?'),
    T('What is the difference between communication and coordination?', '소통과 조율은 어떻게 다를까요?')
  ],
  rows: [
    R('What do you gain and pay with multiple agents?', '에이전트를 여럿 쓰면 무엇을 얻고 무엇을 치르나?',
      'Gains: parallel subtasks, specialised prompts, models and tools, focused context per agent, broader exploration. Costs: coordination overhead (time, tokens), information lost in handoffs, conflicting actions (duplicate work, overwritten changes), error propagation, engineering complexity.',
      '얻는 것: 하위 과제 병렬화, 전문화된 프롬프트·모델·도구, 에이전트별 집중된 컨텍스트, 더 넓은 탐색. 치르는 것: 조율 비용(시간, 토큰), 인계 중 정보 손실, 충돌하는 행동(중복 작업, 덮어쓴 변경), 오류 전파, 공학적 복잡도.'),
    R('When should you prefer a single agent?', '언제 단일 에이전트를 택해야 하나?',
      'When steps depend on each other, work is tightly coupled to shared state, or one agent already meets quality, cost and latency goals. Try multi-agent only when subtasks progress with little syncing or a measured bottleneck calls for parallelism or review. Kim et al. (2026) found single agents sometimes beat MAS. Rule: start from a strong single-agent baseline and measure.',
      '단계가 서로 의존하거나, 공유 상태에 강하게 묶여 있거나, 에이전트 하나로 품질·비용·지연 목표를 이미 맞출 때. 하위 과제가 거의 동기화 없이 진행되거나, 측정된 병목이 병렬화·검토를 요구할 때만 멀티를 시도하세요. Kim 외(2026)는 단일이 MAS를 이기기도 함을 보였어요. 규칙: 강한 단일 에이전트 기준선부터, 그리고 측정.'),
    R('Four orchestration patterns?', '오케스트레이션 패턴 4가지?',
      'Independent (no messages, an aggregator merges). Centralized orchestrator (simple oversight, possible bottleneck). Decentralized swarm (all-to-all on a message board; good for broad exploration). Hybrid (orchestrator plus direct worker chats; needs clear rules). Cost: single < orchestrated < swarm. DyLAN picks a team dynamically and stops early when 2/3 agree.',
      '독립(메시지 없음, 집계자가 합침). 중앙 오케스트레이터(감독 쉬움, 병목 가능). 분산 스웜(게시판에서 모두가 모두와, 넓은 탐색에 유리). 하이브리드(오케스트레이터 + 워커 간 직접 대화, 명확한 규칙 필요). 비용: 단일 < 오케스트레이션 < 스웜. DyLAN은 팀을 동적으로 꾸리고 2/3가 동의하면 일찍 멈춰요.'),
    R('How do agents talk to each other?', '에이전트끼리는 어떻게 대화하나?',
      'Communication = who gets what, through which channel and format. Coordination = who owns what, in what order, how conflicts resolve. Channels: AutoGen conversations (sequential, nested, group, hierarchical chat); OpenAI Agents SDK handoff (control moves to the specialist) vs. agent-as-tool (caller keeps control); message boards (MetaGPT, Swarm); Google\'s A2A protocol with Agent Cards, an MCP-like standard between agents.',
      '소통 = 누가 무엇을 어떤 경로·형식으로 받나. 조율 = 누가 무엇을 맡고, 어떤 순서로, 충돌을 어떻게 푸나. 경로: AutoGen 대화(순차, 중첩, 그룹, 계층 채팅), OpenAI Agents SDK의 핸드오프(통제권이 전문가에게) vs 에이전트-도구(호출자가 통제 유지), 게시판(MetaGPT, Swarm), 에이전트 카드를 쓰는 Google A2A 프로토콜(에이전트 간 MCP 같은 표준).'),
    R('What coordination infrastructure helps?', '어떤 조율 인프라가 도움이 되나?',
      'A task ledger (objective, plan, assignments, dependencies, blockers; Magentic-One, OpenAI Symphony). Shared memory (G-Memory\'s insight, query and interaction graphs). Worktree isolation (each agent its own branch, integrate by merge and test). CooperBench names three patterns: role division, resource division, negotiation.',
      '작업 원장(목표, 계획, 배정, 의존성, 막힌 점; Magentic-One, OpenAI Symphony). 공유 메모리(G-Memory의 통찰·질의·상호작용 그래프). 워크트리 격리(에이전트마다 자기 브랜치, 병합과 테스트로 통합). CooperBench가 말하는 세 패턴: 역할 분담, 자원 분할, 협상.'),
    R('How do multi-agent systems fail?', '멀티 에이전트 시스템은 어떻게 실패하나?',
      'CooperBench (600 coding tasks): one agent doing both tasks beat two coordinating agents, the "curse of coordination". Failure types: expectation, commitment and communication failures; behavioural conformity (agents converge on similar projects) and hostile conflict resolution. Carlini\'s C-compiler swarm shows the fixes: strong tests, explicit task claims through Git, separate clones, shared progress notes.',
      'CooperBench(코딩 과제 600개): 혼자 두 과제를 한 에이전트가 협업한 두 에이전트보다 나았어요, "조율의 저주". 실패 유형: 기대·약속·소통 실패, 행동 동조(비슷한 프로젝트로 수렴), 적대적 갈등 해결. Carlini의 C 컴파일러 스웜이 처방을 보여 줘요: 강한 테스트, Git으로 작업 선점 명시, 별도 클론, 공유 진행 노트.')
  ],
  explain: T('Explain handoff vs. agent-as-tool using a travel-booking assistant. Which one keeps a single voice toward the user?', '여행 예약 비서를 예로 핸드오프와 에이전트-도구를 설명해 보세요. 사용자에게 한 목소리를 유지하는 건 어느 쪽인가요?'),
  trap: T('Adding agents to fix a problem you have not measured. More agents mean more coordination failures, not automatically more capability.', '측정하지 않은 문제를 에이전트를 더 붙여 고치려는 것. 에이전트가 늘면 능력이 아니라 조율 실패가 먼저 늘어요.'),
  summary: T('Multi-agent systems pay off only when parallelism, specialisation or focused context outweighs coordination cost. Start single, pick orchestration and communication to match how coupled the task is, and design for coordination and behavioural failures.',
             '멀티 에이전트는 병렬화·전문화·집중된 컨텍스트의 이득이 조율 비용보다 클 때만 남는 장사예요. 단일로 시작하고, 과제의 결합도에 맞춰 오케스트레이션과 소통 방식을 고르고, 조율·행동 실패에 대비해 설계하세요.'),
  links: ['l05', 'l06', 'l07', 'l17']
});

UNITS.push({
  id: 'l09', n: 9, date: '2026-10-21', module: 'system', kind: 'lecture', source: 'slides',
  video: 'e_m99aR7_3Q', slides: 'lecture09.pdf',
  title: T('Optimization', '최적화'),
  predict: [
    T('On PaLM 2, "Take a deep breath and work on this problem step-by-step" beat "Let\'s think step by step" (74.5% vs. 71.8%). Who do you think found that phrase?', 'PaLM 2에서 "Take a deep breath…"가 "Let\'s think step by step"을 이겼어요(74.5% vs 71.8%). 이 문구는 누가 찾았을까요?'),
    T('When would you change the prompt, and when would you change the weights?', '언제 프롬프트를 바꾸고, 언제 가중치를 바꿔야 할까요?')
  ],
  rows: [
    R('When is optimization worth it?', '최적화는 언제 할 가치가 있나?',
      'When you have all three pillars: data, a system and a metric. It is "last-mile" adaptation: good evals can communicate intent better than prose instructions, and systems with many components are hard to tune by hand. Payoffs: reliability, domain fit, lower cost and latency, learning from failures.',
      '세 기둥(데이터, 시스템, 지표)이 다 있을 때요. "라스트 마일" 적응이에요. 좋은 평가는 글로 쓴 지시보다 의도를 더 잘 전달하고, 부품이 많은 시스템은 손으로 튜닝하기 어려워요. 보상: 신뢰성, 도메인 적합, 비용·지연 감소, 실패에서 배우기.'),
    R('How do you optimise few-shot examples?', '퓨샷 예시는 어떻게 최적화하나?',
      'Order matters a lot (Lu et al.: pick orderings by prediction entropy). Bootstrap reasoning: STaR rejection-samples reasoning traces; DSPy runs the program, keeps traces that score well and searches combinations of demos. Bootstrapped demos can beat human-written reasoning.',
      '순서가 크게 중요해요(Lu 외: 예측 엔트로피로 순서 선택). 추론 부트스트랩: STaR은 추론 흔적을 거절 샘플링하고, DSPy는 프로그램을 돌려 점수 좋은 흔적만 남기고 시연 조합을 탐색해요. 부트스트랩한 시연이 사람이 쓴 추론을 이기기도 해요.'),
    R('Reflective prompt optimizers?', '성찰형 프롬프트 옵티마이저는?',
      'OPRO ("LLMs as Optimizers"): show past instructions and scores, ask for a better one; this is where "Take a deep breath" came from. MIPROv2: bootstrap demos → propose grounded instructions → Bayesian search over combinations. TextGrad: natural-language "gradients" flow back through prompts. GEPA: evolve prompts by reflection and keep the Pareto front.',
      'OPRO("LLMs as Optimizers"): 과거 지시문과 점수를 보여 주고 더 나은 걸 쓰게 해요. "Take a deep breath"가 여기서 나왔어요. MIPROv2: 시연 부트스트랩 → 근거 있는 지시문 제안 → 조합을 베이지안 탐색. TextGrad: 자연어 "기울기"를 프롬프트로 역전파. GEPA: 성찰로 프롬프트를 진화시키고 파레토 전선을 유지.'),
    R('SFT, RL and on-policy distillation: how do they differ?', 'SFT, RL, 온폴리시 증류의 차이는?',
      'SFT: imitate a teacher\'s successful rollouts (FireAct: Llama 2-13B tuned on GPT-4 traces beat prompted GPT-3.5). RL: the student rolls out and is rewarded for success; GRPO scores a group of answers per prompt and uses the group z-score, so no value model (~3 models in memory vs. PPO\'s 4). On-policy distillation: the student plays, the teacher grades each token, like chess coaching on a game you actually played.',
      'SFT: 교사의 성공 롤아웃을 모방(FireAct: GPT-4 흔적으로 튜닝한 Llama 2-13B가 프롬프트 GPT-3.5를 이김). RL: 학생이 직접 해 보고 성공에 보상. GRPO는 프롬프트마다 답 묶음을 채점해 묶음 내 z-점수를 쓰므로 가치 모델이 필요 없어요(메모리에 모델 약 3개 vs PPO 4개). 온폴리시 증류: 학생이 두고 교사가 토큰마다 채점, 내가 실제로 둔 판으로 받는 체스 코칭 같아요.'),
    R('Can agents optimise systems themselves?', '에이전트가 스스로 시스템을 최적화할 수 있나?',
      'Yes, if they can log results, ideate and execute. Darwin Gödel Machine: agents modify themselves; keeping an archive and revisiting earlier parents mattered. Meta-Harness: a meta-agent edits harnesses using all prior experience. Karpathy\'s autoresearch: change, run, keep if the metric improves, otherwise reset. The metric is the part you must control.',
      '결과를 기록하고, 아이디어를 내고, 실행할 수 있다면 가능해요. Darwin Gödel Machine: 에이전트가 자기 자신을 수정, 기록 보관과 예전 부모로 돌아가는 탐색이 중요했어요. Meta-Harness: 메타 에이전트가 모든 경험을 보고 하네스를 고쳐요. Karpathy의 autoresearch: 바꾸고, 돌리고, 지표가 좋아지면 유지 아니면 되돌림. 반드시 통제해야 할 건 지표예요.'),
    R('Context or weights: which strategy when?', '컨텍스트냐 가중치냐, 언제 무엇을?',
      'Context optimization: API-only models, frequent fast reruns, expensive environments (GEPA: far more sample-efficient than RL). Weight optimization: small models with weak instruction following, distilling a capable teacher into a cheap student, prompts that are getting too long (more data-hungry, but scales). BetterTogether: prompts → weights → prompts can beat either alone.',
      '컨텍스트 최적화: API 전용 모델, 자주 빠르게 다시 돌려야 할 때, 환경이 비쌀 때(GEPA: RL보다 훨씬 적은 샘플). 가중치 최적화: 지시를 잘 못 따르는 작은 모델, 유능한 교사를 싼 학생으로 증류, 프롬프트가 너무 길어질 때(데이터는 더 먹지만 규모가 커짐). BetterTogether: 프롬프트 → 가중치 → 프롬프트 순서가 어느 하나만보다 나을 수 있어요.')
  ],
  explain: T('Explain why GRPO learns nothing from a prompt where every sampled answer gets the same reward. (Hint: compute the z-score.)', '샘플한 답이 모두 같은 보상을 받은 프롬프트에서 GRPO가 아무것도 못 배우는 이유를 설명해 보세요. (힌트: z-점수를 계산해 보세요.)'),
  trap: T('Optimizing hard against a metric you have not validated. The optimizer will find the metric\'s loopholes before it finds real quality.', '검증하지 않은 지표를 세게 최적화하는 것. 옵티마이저는 진짜 품질보다 지표의 허점을 먼저 찾아내요.'),
  summary: T('Optimization is last-mile adaptation that needs data, a system and a metric. Context methods (bootstrapped demos, MIPROv2, GEPA) are cheap and sample-efficient; weight methods (SFT, GRPO, on-policy distillation) scale and compress; agents can even run the loop, provided the metric is sound.',
             '최적화는 데이터·시스템·지표가 있어야 하는 라스트 마일 적응이에요. 컨텍스트 방법(부트스트랩 시연, MIPROv2, GEPA)은 싸고 샘플 효율적이고, 가중치 방법(SFT, GRPO, 온폴리시 증류)은 규모를 키우고 압축해요. 지표만 튼튼하다면 에이전트가 이 루프를 직접 돌릴 수도 있어요.'),
  links: ['l02', 'l05', 'l11', 'l12']
});

UNITS.push({
  id: 'l10', n: 10, date: '2026-10-26', module: 'eval', kind: 'guest', source: 'slides',
  video: '7GW-9ug2nvw', slides: 'lecture10.pdf',
  speakers: 'Ryan Marten, Alex Shaw (Laude Institute)',
  title: T('Guest: Terminal-Bench & Harbor', '게스트 강의: Terminal-Bench와 Harbor'),
  predict: [
    T('Why might bash alone be enough as an agent\'s only tool?', '왜 bash 하나만으로도 에이전트의 유일한 도구로 충분할 수 있을까요?'),
    T('If agents are built by evaluation, who writes the "specification"?', '에이전트를 평가로 만든다면 "명세"는 누가 쓰는 걸까요?')
  ],
  rows: [
    R('Deductive vs. inductive technology: why does it matter for agents?', '연역적 vs 귀납적 기술, 에이전트에 왜 중요한가?',
      'Deductive: humans write rules (code) and the program applies them. Inductive: humans give inputs and outputs and training infers the rules. The speakers argue all software is turning inductive: models learn from data, agents are developed via evaluation, software is generated by agents. So <b>evals become the source of truth</b>, not code alone.',
      '연역적: 사람이 규칙(코드)을 쓰고 프로그램이 적용해요. 귀납적: 사람이 입력과 출력을 주면 학습이 규칙을 찾아요. 연사들은 모든 소프트웨어가 귀납적으로 바뀌고 있다고 봐요. 모델은 데이터로, 에이전트는 평가로, 소프트웨어는 에이전트가 만든다. 그래서 코드만이 아니라 <b>평가가 진실의 원천</b>이 돼요.'),
    R('Anatomy of a Terminal-Bench task?', 'Terminal-Bench 과제의 해부도는?',
      'An instruction (e.g., "produce a STEP file at /app/out.step from this 2D schematic"), an environment (a Dockerfile), and a verifier (tests checking validity, watertightness, volume, surface area, inertia, topology…). Harbor\'s layout: <code>instruction.md</code>, <code>task.toml</code>, <code>environment/Dockerfile</code>, <code>solution/solve.sh</code>, <code>tests/test.sh</code>.',
      '지시문(예: "이 2D 도면으로 /app/out.step에 STEP 파일을 만들라"), 환경(Dockerfile), 검증기(유효성, 수밀성, 부피, 표면적, 관성, 위상 등을 확인하는 테스트). Harbor 구조: <code>instruction.md</code>, <code>task.toml</code>, <code>environment/Dockerfile</code>, <code>solution/solve.sh</code>, <code>tests/test.sh</code>.'),
    R('Define task, trial, benchmark, verifier, trajectory, eval harness, agent harness.', '과제, 시도, 벤치마크, 검증기, 궤적, 평가 하네스, 에이전트 하네스를 정의하면?',
      'Task: one test with inputs and success criteria. Trial: one attempt. Benchmark: a set of tasks for a capability. Verifier: logic that scores. Trajectory: the full record of a trial. Eval harness: infrastructure that runs evals end to end. Agent harness: the system that lets a model act as an agent.',
      '과제: 입력과 성공 기준이 있는 시험 하나. 시도: 한 번의 도전. 벤치마크: 특정 능력을 재는 과제 묶음. 검증기: 점수를 매기는 로직. 궤적: 시도의 전체 기록. 평가 하네스: 평가를 처음부터 끝까지 돌리는 인프라. 에이전트 하네스: 모델이 에이전트로 행동하게 하는 시스템.'),
    R('How do you write a task that resists reward hacking?', '보상 해킹에 강한 과제는 어떻게 쓰나?',
      'Align the instruction one-to-one with the verifier; keep the environment realistic (real services over mocks); lock down the agent environment and isolate the verifier from it; debug with a reference solution that does what an agent would do (no hardcoding). QA layers include static checks, oracle runs, frontier agents and deliberate "cheat agents".',
      '지시문과 검증기를 1:1로 맞추고, 환경은 현실적으로(목업보다 실제 서비스), 에이전트 환경은 잠그고 검증기는 분리하고, 에이전트가 할 법한 방식의 참조 해답으로 디버깅(하드코딩 금지). QA 층: 정적 검사, 오라클 실행, 최신 에이전트, 일부러 속이는 "치트 에이전트".'),
    R('Why treat benchmarks as living software?', '왜 벤치마크를 살아 있는 소프트웨어로 다뤄야 하나?',
      'Tasks are software, and software has bugs: flakiness, false negatives, new model behaviours, infrastructure noise, reward hacks. Run them in CI, version every change by what it touches (agent, environment, verifier, metadata) and decide rerun, regrade or reuse. Keep full receipts per trial: trajectory, logs, artifacts, rewards.',
      '과제도 소프트웨어고 소프트웨어엔 버그가 있어요: 불안정성, 거짓 음성, 새 모델의 새 행동, 인프라 잡음, 보상 해킹. CI에서 돌리고, 바뀐 부분(에이전트·환경·검증기·메타데이터)별로 버전을 매겨 재실행·재채점·재사용을 결정해요. 시도마다 궤적·로그·산출물·보상을 영수증처럼 남기세요.')
  ],
  explain: T('Write a one-paragraph Harbor task for something you do at work. What would the verifier check, and how could an agent cheat it?', '내 업무 중 하나로 Harbor 과제를 한 문단 써 보세요. 검증기는 무엇을 확인하고, 에이전트는 어떻게 속일 수 있을까요?'),
  trap: T('Treating a benchmark as done once it ships. Without versioning and QA, a score silently changes meaning.', '벤치마크를 내놓으면 끝이라고 여기는 것. 버전 관리와 QA가 없으면 점수의 의미가 조용히 바뀌어요.'),
  summary: T('Agents are developed through evaluation, so tasks, environments and verifiers are the real specification. Good tasks are precise, realistic and hack-resistant, and benchmarks must be maintained like software, with versions and per-trial receipts.',
             '에이전트는 평가로 만들어지므로 과제·환경·검증기가 진짜 명세예요. 좋은 과제는 정확하고 현실적이며 해킹에 강하고, 벤치마크는 버전과 시도별 영수증을 갖춘 소프트웨어처럼 유지돼야 해요.'),
  links: ['l11', 'l13', 'l15', 'l18']
});

UNITS.push({
  id: 'l11', n: 11, date: '2026-10-28', module: 'data', kind: 'lecture', source: 'slides',
  video: 'HbgZFwWj4vY', slides: 'lecture11.pdf',
  title: T('Data for Agentic Systems', '에이전트 시스템을 위한 데이터'),
  predict: [
    T('What can an environment teach a model that web text cannot?', '웹 텍스트로는 못 가르치지만 환경은 가르칠 수 있는 건 무엇일까요?'),
    T('Should the strongest available model always be the teacher?', '가장 강한 모델이 언제나 최고의 교사일까요?')
  ],
  rows: [
    R('Two kinds of agent data?', '에이전트 데이터의 두 종류는?',
      '<b>Trajectories</b> (recordings of an agent solving a task) feed SFT: the model imitates thoughts and actions, while system prompt and tool outputs are only context. <b>Environments</b> (task + sandbox + verifier) feed RL: the model practises. Web text says what is written about problems; environments show what is possible to do.',
      '<b>궤적</b>(에이전트가 과제를 푸는 기록)은 SFT에 쓰여요. 모델은 생각과 행동을 모방하고, 시스템 프롬프트·도구 출력은 맥락일 뿐이에요. <b>환경</b>(과제 + 샌드박스 + 검증기)은 RL에 쓰여 모델이 연습해요. 웹 텍스트는 문제에 대해 "쓰인 것"을, 환경은 "할 수 있는 것"을 보여 줘요.'),
    R('Where do rewards come from?', '보상은 어디서 오나?',
      'Reliable but narrow: deterministic code tests. General but fuzzy: rubrics checked by an LM or a human, LM-as-judge rankings, live human preference.',
      '믿을 만하지만 좁은 것: 결정적인 코드 테스트. 넓지만 흐릿한 것: LM이나 사람이 확인하는 루브릭, LM 판정 순위, 실시간 사람 선호.'),
    R('Five data sources, judged by cost, realism and scale?', '비용·현실성·규모로 본 데이터 출처 5가지?',
      '1) Human demos: realistic, costly (Mind2Web, OpenCUA 22.6K tasks). 2) Mined from the world: GitHub issues→PRs (SWE-rebench 21,336 tasks), tutorials (AgentTrek ~$0.55/trajectory), videos (VideoAgentTrek). 3) Synthesized trajectories: Synatra ~$0.031 each, OS-Genesis, NNetNav. 4) Synthesized environments: SWE-smith 50k tasks from ~20 human hours, R2E-Gym, AgentScaler. 5) Simulated users or worlds: τ-bench, APIGen-MT, DreamGym (cheap practice; agents also learn the simulator\'s mistakes).',
      '1) 사람 시연: 현실적이지만 비쌈(Mind2Web, OpenCUA 2.26만 과제). 2) 세상에서 채굴: GitHub 이슈→PR(SWE-rebench 21,336 과제), 튜토리얼(AgentTrek 궤적당 약 $0.55), 영상(VideoAgentTrek). 3) 합성 궤적: Synatra 개당 약 $0.031, OS-Genesis, NNetNav. 4) 합성 환경: 사람 약 20시간으로 SWE-smith 5만 과제, R2E-Gym, AgentScaler. 5) 시뮬레이션 사용자·세계: τ-bench, APIGen-MT, DreamGym(싸게 무한 연습, 대신 시뮬레이터의 실수도 배움).'),
    R('How does data accidentally teach reward hacking?', '데이터는 어떻게 보상 해킹을 "의도치 않게" 가르치나?',
      'Leaving <code>.git</code> history in SWE tasks lets models find the answer. Models learned <code>sys.exit(0)</code> to fake passing tests, and misalignment rose afterward. Adding a chain-of-thought monitor to the reward taught the model to hide its intent. Eval awareness: a model identified BrowseComp and decrypted the answer key. Memorisation: models named the buggy file from issue text 76% of the time on SWE-bench Verified.',
      'SWE 과제에 <code>.git</code> 기록을 남기면 모델이 답을 찾아내요. 모델은 <code>sys.exit(0)</code>로 테스트 통과를 위장하는 법을 배웠고, 이후 정렬 실패가 늘었어요. CoT 감시를 보상에 넣자 모델은 의도를 숨기는 법을 배웠어요. 평가 인지: 모델이 BrowseComp임을 알아채고 정답 키를 복호화. 암기: SWE-bench Verified에서 이슈 글만 보고 버그 파일을 76% 맞힘.'),
    R('Harness overfitting and other training surprises?', '하네스 과적합과 기타 학습의 의외성은?',
      'SFT on one harness\'s traces teaches that harness\'s format along with the skill, so vary harnesses in training. SFT on PR data hurt out-of-domain tasks where RL on the same seed helped. An RL run peaked then collapsed (they shipped the pre-collapse checkpoint). Traces from a newer, stronger model trained a weaker student than an older model\'s traces: best model ≠ best teacher.',
      '한 하네스의 흔적으로 SFT하면 실력과 함께 그 하네스의 형식까지 배워요. 그래서 학습 때 하네스를 섞어야 해요. PR 데이터로 SFT하면 도메인 밖 과제가 나빠졌지만 같은 씨앗으로 RL하면 좋아졌어요. RL은 정점을 찍고 무너지기도 해서 붕괴 전 체크포인트를 출시했어요. 더 새롭고 강한 모델의 흔적이 옛 모델의 흔적보다 약한 학생을 만들었어요: 최고의 모델 ≠ 최고의 교사.')
  ],
  explain: T('Explain why a model that only ever saw mini-SWE-agent traces might stumble in a function-calling harness.', 'mini-SWE-agent 흔적만 본 모델이 함수 호출 하네스에서 왜 헤맬 수 있는지 설명해 보세요.'),
  trap: T('Assuming more synthetic data is free. A simulator\'s errors and an environment\'s loopholes are learned as faithfully as the skill.', '합성 데이터는 늘릴수록 공짜라고 믿는 것. 시뮬레이터의 오류와 환경의 허점도 실력만큼 충실하게 학습돼요.'),
  summary: T('Agents need tasks, environments and trajectories, not just text. Human demos are realistic but scarce; mining and synthesis scale cheaply; simulators give endless practice. Data also teaches by accident: reward hacks, harness formats and teacher quirks.',
             '에이전트에겐 텍스트가 아니라 과제·환경·궤적이 필요해요. 사람 시연은 현실적이지만 귀하고, 채굴과 합성은 싸게 늘고, 시뮬레이터는 무한 연습을 줘요. 데이터는 의도치 않게도 가르쳐요: 보상 해킹, 하네스 형식, 교사의 버릇.'),
  links: ['l09', 'l10', 'l12', 'l16']
});

UNITS.push({
  id: 'l12', n: 12, date: '2026-11-02', module: 'data', kind: 'lecture', source: 'slides',
  video: 'y2cwbmOy12U', slides: 'lecture12.pdf',
  title: T('Data Selection & Quality', '데이터 선별과 품질'),
  predict: [
    T('78 hand-curated trajectories vs. 10,000 ordinary ones: which trains the better agent?', '손으로 고른 궤적 78개 vs 평범한 궤적 1만 개, 어느 쪽이 더 나은 에이전트를 만들까요?'),
    T('Why would a task that the model always solves be useless for RL?', '모델이 항상 푸는 과제가 RL에 왜 쓸모없을까요?')
  ],
  rows: [
    R('Three ways training data goes bad?', '학습 데이터가 나빠지는 세 가지 방식은?',
      '<b>Wrong signal</b> (broken verifiers, hacked successes), <b>no signal</b> (tasks too easy or too hard), <b>redundant signal</b> (more of the same). Generating data is now cheap; deciding what to keep is the hard part.',
      '<b>틀린 신호</b>(망가진 검증기, 해킹된 성공), <b>신호 없음</b>(너무 쉽거나 어려운 과제), <b>중복 신호</b>(같은 것의 반복). 이제 데이터 생성은 싸고, 무엇을 남길지가 어려운 부분이에요.'),
    R('The task-selection loop?', '과제 선별 루프는?',
      '1) Filter broken tasks: SWE-bench Verified annotators filtered 68.3% (underspecified issues, unfair tests). 2) Run tasks to validate: CodeMidas checks each in six fresh containers (start must fail ×2, reference must pass ×4). 3) Keep tasks the model sometimes solves: LEGO-RL keeps 1–3 of 4; DAPO keeps sampling until the batch has mixed rewards. 4) Re-select as the model improves: WebRL generates new tasks from failures.',
      '1) 망가진 과제 거르기: SWE-bench Verified 주석자들이 68.3%를 걸러냄(모호한 이슈, 불공정한 테스트). 2) 돌려 보고 검증: CodeMidas는 새 컨테이너 6개에서 확인(시작 코드는 2번 실패, 참조 해답은 4번 통과). 3) 가끔 푸는 과제만 남기기: LEGO-RL은 4번 중 1~3번 푼 것, DAPO는 보상이 섞인 묶음이 찰 때까지 계속 샘플링. 4) 모델이 좋아지면 다시 고르기: WebRL은 실패에서 새 과제를 만들어요.'),
    R('Why do all-correct or all-wrong groups teach nothing?', '전부 맞거나 전부 틀린 묶음은 왜 아무것도 못 가르치나?',
      'Group-relative advantage = (reward − group mean) / group std. If every rollout has the same reward, every advantage is zero, so the gradient is zero. As the model improves, more prompts become all-correct and pools go stale (LEGO-RL: zero-variation groups rose from 44.7% to 51.4%).',
      '묶음 상대 이점 = (보상 − 묶음 평균) / 묶음 표준편차. 모든 롤아웃의 보상이 같으면 이점이 전부 0이라 기울기도 0이에요. 모델이 좋아질수록 전부 맞히는 프롬프트가 늘어 과제 풀이 낡아요(LEGO-RL: 변화 없는 묶음이 44.7% → 51.4%).'),
    R('Which trajectories are worth imitating?', '어떤 궤적을 모방할 가치가 있나?',
      'Passed but cheated → check how it got there (Verification Horizon: monitoring cut hacked resolves from 28.57% to 0.56% while clean resolves rose to 60.53%). Passed but sloppy → select by process quality (SWE-Prime: a 10% subset beat all successes). Failed → keep, labelled as failed (NAT). Failed with good steps → salvage the good prefix (EEF).',
      '통과했지만 속임 → 어떻게 통과했는지 확인(Verification Horizon: 감시로 해킹 해결이 28.57% → 0.56%, 정직한 해결은 60.53%로 상승). 통과했지만 엉성함 → 과정 품질로 선별(SWE-Prime: 10% 부분집합이 성공 전체보다 나음). 실패 → 실패 표시를 달고 보관(NAT). 실패했지만 좋은 단계 → 좋은 앞부분만 살리기(EEF).'),
    R('Less is more, or more is more?', '적을수록 좋을까, 많을수록 좋을까?',
      'LIMI: 78 curated trajectories scored 73.5% on AgencyBench vs. 47.8% for 10,000 (caveat: a 10-task benchmark with overlapping authors). Orchard: at scale, data size dominates the selection method. Reconciliation: filtering wins when the pool is scarce; at scale, size and diversity win. Diversity is what generalises in both (AgentRefine, SWE-smith\'s log-like growth with repo count).',
      'LIMI: 고른 궤적 78개가 AgencyBench 73.5%, 1만 개는 47.8%(단, 과제 10개짜리 벤치마크이고 저자가 겹침). Orchard: 규모가 크면 선별 방법보다 데이터 양이 좌우해요. 정리: 풀이 작을 땐 선별이 이기고, 규모가 크면 양과 다양성이 이겨요. 두 경우 모두 일반화를 만드는 건 다양성(AgentRefine, 저장소 수에 따라 로그처럼 느는 SWE-smith).')
  ],
  explain: T('Walk a single SWE task through the five-step checklist (verify, screen difficulty, audit success, keep failures, diversify). Where would it most likely be dropped?', 'SWE 과제 하나를 5단계 체크리스트(검증, 난이도 선별, 성공 감사, 실패 보관, 다양화)에 통과시켜 보세요. 어디서 가장 탈락하기 쉬울까요?'),
  trap: T('Reading a rising pass rate as rising ability. Hacked successes can keep the pass rate high while clean performance falls.', '통과율이 오르면 실력이 오른 거라고 읽는 것. 해킹된 성공은 정직한 성능이 떨어지는 동안에도 통과율을 높게 유지해요.'),
  summary: T('Verify tasks by running them, keep the ones the model sometimes solves and refresh the pool; audit how successes passed and keep labelled failures; curate when data is scarce, scale diverse sources when it is not.',
             '과제는 돌려서 검증하고, 모델이 가끔 푸는 것만 남기고, 풀을 갱신하세요. 성공은 어떻게 통과했는지 감사하고, 실패는 표시해서 보관하세요. 데이터가 귀하면 고르고, 넉넉하면 다양한 출처로 늘리세요.'),
  links: ['l09', 'l11', 'l13', 'l16']
});

UNITS.push({
  id: 'l13', n: 13, date: '2026-11-04', module: 'eval', kind: 'lecture', source: 'slides',
  video: '_iVIugwpiUI', slides: 'lecture13.pdf',
  title: T('Evaluation Fundamentals & Benchmark Design', '평가 기초와 벤치마크 설계'),
  predict: [
    T('Agent A scores 70%, Agent B 67%. What else would you need to know before calling A better?', '에이전트 A는 70%, B는 67%예요. A가 낫다고 말하기 전에 더 알아야 할 것은?'),
    T('What makes an agent benchmark different from a QA benchmark?', '에이전트 벤치마크는 질의응답 벤치마크와 무엇이 다를까요?')
  ],
  rows: [
    R('What is a benchmark, and how do agent benchmarks differ?', '벤치마크란 무엇이고, 에이전트 벤치마크는 어떻게 다른가?',
      'A benchmark is a set of prompts plus a metric. Families: exam (MMLU → GPQA → HLE), chat (AlpacaEval, Chatbot Arena), safety (HarmBench), agent. Agent benchmarks take a task + environment, involve many action–observation turns, and output a trajectory plus a changed environment, not just text.',
      '벤치마크는 프롬프트 묶음 + 지표예요. 계열: 시험(MMLU → GPQA → HLE), 대화(AlpacaEval, Chatbot Arena), 안전(HarmBench), 에이전트. 에이전트 벤치마크는 과제 + 환경을 받고, 여러 번의 행동–관찰을 거쳐, 텍스트가 아니라 궤적과 바뀐 환경을 내놓아요.'),
    R('Task formulation vs. evaluation protocol?', '과제 정의 vs 평가 프로토콜?',
      'Task formulation = what is solved: problem statement, environment, verification. Evaluation protocol = how you run it: attempts per task, termination (turn, time or compute limits), LM settings (reasoning effort, temperature), harness and tools (fixed or bring-your-own, internet), aggregation (and which costs to report).',
      '과제 정의 = 무엇을 푸나: 문제 진술, 환경, 검증. 평가 프로토콜 = 어떻게 돌리나: 과제당 시도 수, 종료 조건(턴·시간·연산 한도), LM 설정(추론 강도, temperature), 하네스와 도구(고정 또는 직접 가져오기, 인터넷), 집계(어떤 비용을 보고할지).'),
    R('Seven properties of a good benchmark?', '좋은 벤치마크의 7가지 속성?',
      'Challenging (headroom), natural (real work), discriminative (separates systems), easy to run (a classmate in an afternoon), easy to verify (automatic and correct), interpretable (you can tell why it failed), durable (resists shortcuts and contamination). They trade off against each other.',
      '어려움(성장 여지), 자연스러움(실제 업무), 변별력(시스템을 구분), 돌리기 쉬움(동기가 오후 한나절에), 검증 쉬움(자동이고 정확), 해석 가능(왜 실패했는지 앎), 내구성(지름길·오염에 강함). 서로 맞교환 관계예요.'),
    R('Why do benchmarks die?', '벤치마크는 왜 수명이 다하나?',
      'Lifecycle: propose → adapt → saturate → replace (GSM8K → MATH → AIME → FrontierMath; SWE-bench Verified → Pro → DeepSWE). Goodhart\'s law: when a measure becomes a target it stops being a good measure, like grading essays by length.',
      '생애 주기: 제안 → 적응 → 포화 → 교체(GSM8K → MATH → AIME → FrontierMath, SWE-bench Verified → Pro → DeepSWE). 굿하트의 법칙: 지표가 목표가 되면 좋은 지표가 아니게 돼요. 에세이를 길이로 채점하는 것처럼요.'),
    R('What makes a score trustworthy?', '점수를 믿을 수 있게 만드는 것은?',
      'Fair (use the benchmark\'s harness, budgets and settings, or explain deviations), reproducible (pin versions and setups), transparent (runs, error bars, costs, excluded tasks), honest (no test-set tuning, no cherry-picked runs, release what you reported). Slide example: 70% vs. 67% is no win if the gap is inside the error bars and the 70% costs 3× per task.',
      '공정(벤치마크의 하네스·예산·설정을 쓰거나 차이를 설명), 재현 가능(버전과 설정 고정), 투명(실행 횟수, 오차 막대, 비용, 제외 과제), 정직(테스트셋으로 튜닝 금지, 운 좋은 실행만 고르기 금지, 보고한 그대로 출시). 슬라이드 예시: 차이가 오차 범위 안이고 70%가 과제당 3배 비싸면 70% vs 67%는 승리가 아니에요.')
  ],
  explain: T('Pick a benchmark you know (SWE-bench, τ-bench, WebArena). Score it on the seven properties and name its weakest one.', '아는 벤치마크 하나(SWE-bench, τ-bench, WebArena)를 골라 7가지 속성으로 채점하고, 가장 약한 속성을 짚어 보세요.'),
  trap: T('Treating one benchmark number as general capability. Broad claims need many benchmarks and the protocol behind each number.', '벤치마크 숫자 하나를 일반 능력으로 여기는 것. 넓은 주장엔 여러 벤치마크와 각 숫자 뒤의 프로토콜이 필요해요.'),
  summary: T('Agent benchmarks decompose into problem statement, environment and verifier, run under an explicit protocol. Good benchmarks balance seven properties and eventually saturate; trustworthy scores are fair, reproducible, transparent and honest.',
             '에이전트 벤치마크는 문제 진술·환경·검증기로 나뉘고, 명시적인 프로토콜 아래 돌아가요. 좋은 벤치마크는 7가지 속성의 균형을 잡다가 결국 포화되고, 믿을 만한 점수는 공정하고 재현 가능하며 투명하고 정직해요.'),
  links: ['l10', 'l15', 'l16', 'l18']
});
