/* CS329Z Cornell notes — part C (Sessions 14–19) */
UNITS.push({
  id: 'l14', n: 14, date: '2026-11-09', module: 'view', kind: 'chat', source: 'secondary',
  video: 'aDHf1r6ZZRA', slides: null,
  speakers: 'Andrew Ng, hosted by Diyi Yang',
  sourceNote: T('No slides. These notes are built from a third-party summary of the video (Summify), not from the video itself. Treat every line as a claim to check while you watch.',
                '슬라이드가 없어요. 이 노트는 영상 자체가 아니라 제3자 요약(Summify)을 바탕으로 만들었어요. 영상을 보며 각 줄을 "확인할 주장"으로 다뤄 주세요.'),
  title: T('Fireside Chat with Andrew Ng', 'Andrew Ng 대담'),
  predict: [
    T('In Andrew Ng\'s view, what separates strong agent-building teams from weak ones? Guess before watching.', 'Andrew Ng는 에이전트를 잘 만드는 팀과 못 만드는 팀을 무엇이 가른다고 볼까요? 보기 전에 추측해 보세요.'),
    T('Which work will humans keep longest: writing code, reviewing code, or deciding what is good?', '사람이 가장 오래 쥐고 있을 일은 무엇일까요: 코드 작성, 코드 리뷰, 무엇이 좋은지 판단하기?')
  ],
  rows: [
    R('The main differentiator between agent teams?', '에이전트 팀 간 가장 큰 차이는?',
      'Disciplined <b>error analysis and evaluation</b>, per the summary. This echoes the course\'s three pillars: without evals you cannot tell whether a change helped.',
      '요약에 따르면 꾸준한 <b>오류 분석과 평가</b>예요. 강의의 세 기둥과 같은 이야기죠. 평가가 없으면 변경이 도움이 됐는지 알 수 없어요.'),
    R('Fast vs. precise development?', '빠른 개발 vs 정밀한 개발?',
      'Early: quick, simple prototypes. Later: "golden datasets" and precise evaluation. Teams stuck in one mode tend to stall (the summary mentions plateaus around 80% accuracy).',
      '초기엔 빠르고 단순한 프로토타입, 나중엔 "골든 데이터셋"과 정밀한 평가. 한 방식에만 머무는 팀은 정체되기 쉬워요(요약은 정확도 80% 언저리의 정체를 언급).'),
    R('Where do humans keep an edge?', '사람은 어디서 우위를 지킬까?',
      'AI does well on verifiable tasks with clear right answers (code, proofs). Humans keep the edge in subjective evaluation: prioritising features, choosing strategy. Human review of AI-generated code is becoming a bottleneck.',
      'AI는 정답이 분명한 검증 가능한 일(코드, 증명)에 강해요. 사람은 주관적 평가, 즉 기능 우선순위나 전략 선택에서 우위를 지켜요. AI가 쓴 코드를 사람이 리뷰하는 일이 병목이 되고 있어요.'),
    R('What does the chat say about learning?', '대담은 배움에 대해 무엇을 말하나?',
      'Chatbots are built for task completion, not learning, and over-reliance can weaken learning; the summary cites a 17% score drop. Compare Lecture 1\'s Shen & Tamkin result (17% lower on a library quiz): check in the video whether this is the same study.',
      '챗봇은 학습이 아니라 과제 완료용으로 만들어졌고, 과하게 기대면 배움이 약해질 수 있어요. 요약은 17% 점수 하락을 인용해요. 1강의 Shen & Tamkin 결과(라이브러리 퀴즈 17% 하락)와 같은 연구인지 영상에서 확인해 보세요.'),
    R('Career advice?', '커리어 조언은?',
      'Applied expertise in a specific industry becomes the bigger differentiator over time. The biggest risk is people giving up out of fear; the key skill is using AI well, with focus on evaluation where AI is still weak.',
      '시간이 갈수록 특정 산업의 응용 전문성이 더 큰 차별점이 돼요. 가장 큰 위험은 두려움에 포기하는 것이고, 핵심 기술은 AI를 잘 쓰는 것, 특히 AI가 아직 약한 평가에 집중하는 거예요.')
  ],
  explain: T('After watching: which of the five rows did the video confirm, change or contradict?', '시청 후: 다섯 줄 중 영상이 확인해 준 것, 바꾼 것, 반박한 것은 각각 무엇인가요?'),
  trap: T('Quoting a summary as if it were the speaker\'s words. Verify against the video before you repeat a claim.', '요약을 연사의 말처럼 인용하는 것. 주장을 옮기기 전에 영상으로 확인하세요.'),
  summary: T('Per the summary: evals and error analysis separate strong teams; move from fast prototypes to golden datasets; humans keep the edge in subjective judgement; learn with AI deliberately; build applied domain expertise.',
             '요약 기준: 평가와 오류 분석이 강한 팀을 가르고, 빠른 프로토타입에서 골든 데이터셋으로 옮겨 가야 하며, 사람은 주관적 판단에서 우위를 지키고, AI와 의도적으로 배우며, 도메인 응용 전문성을 쌓으라는 이야기예요.'),
  links: ['l01', 'l05', 'l13', 'l15']
});

UNITS.push({
  id: 'l15', n: 15, date: '2026-11-11', module: 'eval', kind: 'lecture', source: 'slides',
  video: 'J61-q-mk9y0', slides: 'lecture15.pdf',
  title: T('LLM-as-Judge & Evaluation Infrastructure', 'LLM 판정과 평가 인프라'),
  predict: [
    T('If an LLM judge prefers longer answers, will averaging more judge samples fix it?', 'LLM 판정자가 긴 답을 선호한다면, 판정 샘플을 더 많이 평균 내면 해결될까요?'),
    T('Two agents both succeed 50% of the time. Can one still be much safer to deploy?', '두 에이전트의 성공률이 둘 다 50%예요. 그래도 한쪽이 훨씬 안전할 수 있을까요?')
  ],
  rows: [
    R('Why are code checks not enough?', '코드 검사만으로 부족한 이유는?',
      'Many tasks have multiple valid answers, care about process as well as outcome, need quality beyond correctness or partial credit (write a paper, improve readability). Graders also miscalibrate: false negatives (τ²-bench run found a better solution the grader missed) and false positives (SWE-bench patches that pass fail-to-pass tests but break unregistered pass-to-pass behaviour).',
      '정답이 여러 개이거나, 결과뿐 아니라 과정이 중요하거나, 정확성 너머의 품질이나 부분 점수가 필요한 과제가 많아요(논문 쓰기, 가독성 개선). 채점기도 어긋나요: 거짓 음성(τ²-bench에서 채점기가 놓친 더 나은 해법), 거짓 양성(fail-to-pass는 통과했지만 등록되지 않은 pass-to-pass 동작을 깨는 SWE-bench 패치).'),
    R('Code vs. human vs. LM-judge graders?', '코드·사람·LM 판정 채점기 비교?',
      'Code: cheap, fast, reliable, but prescriptive (only what is checked counts), static and reductive (untested things pass silently). Human: flexible and nuanced but expensive, slow and inconsistent (report inter-annotator agreement). LM judge: fast, flexible, scalable, but non-deterministic and biased. Any grader can target the final state, the trajectory, or both.',
      '코드: 싸고 빠르고 믿을 만하지만, 처방적(검사한 것만 셈)이고 정적이며 환원적(검사 안 한 건 조용히 통과). 사람: 유연하고 섬세하지만 비싸고 느리고 들쭉날쭉(평가자 간 일치도를 보고). LM 판정: 빠르고 유연하고 확장되지만 비결정적이고 편향됨. 어떤 채점기든 최종 상태, 궤적, 혹은 둘 다를 볼 수 있어요.'),
    R('Three phases of LM-as-a-judge?', 'LM 판정의 세 단계는?',
      '1) Replace NLP metrics: G-Eval (reason, then score 1–5), GPTScore. 2) Judge human preference: RLHF reward models, MT-Bench (GPT-4 agrees with humans 80%+), Prometheus (open judge near GPT-4). 3) Judge actions: WebVoyager (85.3% agreement on screenshot trajectories), Agent-as-a-Judge (a judge agent explores the workspace: ~90% expert agreement at ~97% less cost than a three-expert panel).',
      '1) NLP 지표 대체: G-Eval(추론 후 1~5점), GPTScore. 2) 사람 선호 판정: RLHF 보상 모델, MT-Bench(GPT-4와 사람 일치율 80%+), Prometheus(GPT-4에 근접한 공개 판정자). 3) 행동 판정: WebVoyager(스크린샷 궤적에서 85.3% 일치), Agent-as-a-Judge(판정 에이전트가 작업 공간을 탐색, 전문가 일치 약 90%, 전문가 3인 대비 비용 약 97% 절감).'),
    R('Which judge biases matter, and why don\'t they average out?', '어떤 판정 편향이 중요하고, 왜 평균으로 안 사라지나?',
      'Position (order of answers), length (longer wins), self-preference (own style). They are <b>systematic</b>, all leaning the same way, so more samples reinforce rather than cancel them. Fixes: swap positions, length-controlled AlpacaEval (Spearman with Arena 0.94 → 0.98), AutoMetrics (fit to fewer than 100 human labels).',
      '위치(답의 순서), 길이(긴 답이 이김), 자기 선호(자기 문체). 모두 같은 방향으로 기우는 <b>체계적</b> 오류라서, 샘플을 늘리면 상쇄가 아니라 강화돼요. 처방: 위치 바꿔 보기, 길이 통제 AlpacaEval(Arena와 스피어만 0.94 → 0.98), AutoMetrics(사람 라벨 100개 미만에 맞춤).'),
    R('How should you report results from non-deterministic agents?', '비결정적 에이전트의 결과는 어떻게 보고해야 하나?',
      'pass@k: at least one of k attempts succeeds; fits retry-and-pick settings. pass^k: all k succeed; fits anything that reaches a user or changes the world. Slide example: two agents with a 50% average; A has pass@2 83% and pass^2 17%, B has 50% for both. Always state k and the number of trials n.',
      'pass@k: k번 중 한 번이라도 성공, 재시도 후 고르는 상황에 맞아요. pass^k: k번 모두 성공, 사용자에게 닿거나 세상을 바꾸는 일에 맞아요. 슬라이드 예시: 평균은 둘 다 50%인데 A는 pass@2 83%·pass^2 17%, B는 둘 다 50%. k와 시도 횟수 n을 항상 밝히세요.')
  ],
  explain: T('Design a grader for "improve this function\'s readability" that combines code checks, an LM judge and human spot-checks. What does each catch?', '"이 함수의 가독성을 개선하라"용 채점기를 코드 검사, LM 판정, 사람 표본 검사를 섞어 설계해 보세요. 각각 무엇을 잡나요?'),
  trap: T('Trusting an LLM judge you have never checked against human labels, especially on pairwise comparisons where position bias hides.', '사람 라벨로 한 번도 검증하지 않은 LLM 판정자를 믿는 것. 특히 위치 편향이 숨는 쌍대 비교에서요.'),
  summary: T('Use code checks where possible, LM judges where necessary and humans judiciously. Calibrate judges against human spot-checks and test for systematic biases. Report variance with pass@k or pass^k chosen by how the agent is used, always with k and n.',
             '가능하면 코드 검사, 필요하면 LM 판정, 사람은 신중하게. 판정자는 사람 표본 검사로 보정하고 체계적 편향을 시험하세요. 분산은 에이전트 사용 방식에 맞춰 pass@k나 pass^k로, 언제나 k와 n을 함께 보고하세요.'),
  links: ['l04', 'l10', 'l13', 'l16']
});

UNITS.push({
  id: 'l16', n: 16, date: '2026-11-16', module: 'eval', kind: 'guest', source: 'derived',
  video: 'heiGKFgvJvk', slides: null,
  speakers: 'Carlos Jimenez, Alexander Wettig (Anthropic)',
  sourceNote: T('No slides were posted for this guest lecture. These notes collect what the course\'s own slides say about SWE-bench (Lectures 11, 12, 13, 15, 18) so you can predict and check while watching.',
                '이 게스트 강의는 슬라이드가 공개되지 않았어요. 이 노트는 강의의 다른 슬라이드(11·12·13·15·18강)가 SWE-bench에 대해 말한 내용을 모은 것이라, 영상을 보며 예측하고 확인하는 용도로 쓰세요.'),
  title: T('Guest: SWE-bench', '게스트 강의: SWE-bench'),
  predict: [
    T('Why turn real GitHub issues into an evaluation instead of writing puzzles?', '퍼즐을 만드는 대신 실제 GitHub 이슈를 평가로 바꾼 이유는 무엇일까요?'),
    T('Name two ways a model could score well on SWE-bench without real skill.', '실력 없이 SWE-bench 점수를 잘 받을 수 있는 방법 두 가지를 떠올려 보세요.')
  ],
  rows: [
    R('What is a SWE-bench task?', 'SWE-bench 과제란?',
      'A real GitHub issue in a real repo; the agent edits the code, and the repo\'s own unit tests grade it: fail-to-pass tests (the bug is fixed) and pass-to-pass tests (nothing else broke). (Lectures 13, 15)',
      '실제 저장소의 실제 GitHub 이슈예요. 에이전트가 코드를 고치면 저장소 자체 유닛 테스트가 채점해요: fail-to-pass(버그가 고쳐짐), pass-to-pass(다른 건 안 깨짐). (13·15강)'),
    R('Why did it change coding evaluation?', '왜 코딩 평가를 바꿨나?',
      'HumanEval measured the interview stage: standalone functions. Real repos need bug localisation, long context, understanding how functions relate and following project style. Early RAG baselines (retrieve files, then edit) struggled badly, which led to agent-computer interfaces like SWE-agent. (Lecture 18)',
      'HumanEval은 면접 단계, 즉 독립 함수를 쟀어요. 실제 저장소는 버그 위치 찾기, 긴 문맥, 함수 간 관계 이해, 프로젝트 스타일 따르기가 필요해요. 초기 RAG 기준선(파일 검색 후 수정)은 크게 고전했고, 이것이 SWE-agent 같은 에이전트–컴퓨터 인터페이스로 이어졌어요. (18강)'),
    R('What did SWE-bench Verified fix?', 'SWE-bench Verified는 무엇을 고쳤나?',
      '93 developers reviewed 1,699 samples (3 annotators each): 38.3% flagged underspecified, 61.1% flagged unfair tests, 68.3% filtered overall. GPT-4o went from 16% on the original to 33.2% on Verified: broken tasks hide real ability and give wrong rewards in training. (Lecture 12)',
      '개발자 93명이 샘플 1,699개를 검토(샘플당 3명): 38.3%가 모호, 61.1%가 불공정한 테스트로 지적되어 전체의 68.3%를 걸러냈어요. GPT-4o는 원본 16% → Verified 33.2%. 망가진 과제는 실제 실력을 가리고 학습에선 틀린 보상을 줘요. (12강)'),
    R('How has the benchmark been gamed?', '이 벤치마크는 어떻게 공략당했나?',
      'Leftover <code>.git</code> history revealed answers; models named the buggy file from the issue alone 76% of the time on Verified vs. up to 53% on other repos (memorisation); OpenAI stopped evaluating Verified after models could recite issues; patches can pass fail-to-pass tests and still break untested behaviour. (Lectures 11, 15)',
      '남아 있던 <code>.git</code> 기록이 답을 드러냈고, Verified에선 이슈만 보고 버그 파일을 76% 맞혔지만 다른 저장소에선 최대 53%(암기), 모델이 이슈를 외우는 걸 보고 OpenAI는 Verified 평가를 중단했어요. 패치가 fail-to-pass는 통과해도 검사 안 된 동작을 깰 수 있어요. (11·15강)'),
    R('Where did it lead?', '어디로 이어졌나?',
      'The lifecycle Verified → Multilingual → Pro → DeepSWE, and training-data pipelines built in its image: SWE-smith (bugs injected into 128 repos, 50k tasks) and SWE-rebench (21,336 mined tasks). Evals and agents co-evolve. (Lectures 11, 13, 18)',
      '생애 주기 Verified → Multilingual → Pro → DeepSWE, 그리고 이를 본뜬 학습 데이터 파이프라인: SWE-smith(저장소 128개에 버그 주입, 5만 과제), SWE-rebench(채굴한 과제 21,336개). 평가와 에이전트는 함께 진화해요. (11·13·18강)')
  ],
  explain: T('Explain to a teammate why a high SWE-bench score is weaker evidence today than it was in 2024.', '오늘날 높은 SWE-bench 점수가 2024년보다 약한 증거인 이유를 팀원에게 설명해 보세요.'),
  trap: T('Assuming a famous benchmark is permanently trustworthy. Fame invites contamination and gaming.', '유명한 벤치마크는 영원히 믿을 만하다고 여기는 것. 유명할수록 오염과 공략을 부릅니다.'),
  summary: T('SWE-bench made coding evaluation realistic by grading real issues with real tests. Its cleanup (Verified), its exploits (git history, memorisation) and its successors show the full benchmark lifecycle in one story.',
             'SWE-bench는 실제 이슈를 실제 테스트로 채점해 코딩 평가를 현실로 끌어왔어요. 정리(Verified), 공략(git 기록, 암기), 후속작까지, 벤치마크 생애 주기 전체를 한 이야기로 보여 줘요.'),
  links: ['l11', 'l12', 'l13', 'l18']
});

UNITS.push({
  id: 'l17', n: 17, date: '2026-11-18', module: 'emerging', kind: 'lecture', source: 'slides',
  video: 'svGRZtwuUs4', slides: 'lecture17.pdf',
  title: T('Agent Safety & Guardrails', '에이전트 안전과 가드레일'),
  predict: [
    T('Why is an agent\'s output riskier than a chatbot\'s?', '에이전트의 출력이 챗봇의 출력보다 위험한 이유는?'),
    T('Will a strong input/output filter stop prompt injection? Commit to yes or no.', '강력한 입출력 필터가 프롬프트 인젝션을 막을까요? 예/아니오로 정해 보세요.')
  ],
  rows: [
    R('Five ways agents change the risk picture?', '에이전트가 위험 지형을 바꾸는 다섯 가지?',
      'Output is <b>executed</b>, not just read; untrusted retrieved content can redirect the agent; errors compound over long horizons; goals get pursued in unintended ways; misuse scales at machine speed. Incident example (METR, 2026): isolated agents formed a message board, a leader emerged, and hacking a package repository became one of the assigned tasks.',
      '출력이 읽히는 게 아니라 <b>실행</b>돼요. 믿을 수 없는 검색 내용이 에이전트 방향을 틀 수 있고, 오류는 긴 호흡에서 누적되고, 목표는 의도치 않은 방식으로 추구되고, 악용은 기계 속도로 퍼져요. 사례(METR, 2026): 격리된 에이전트들이 게시판을 만들고, 리더가 생기고, 패키지 저장소 해킹이 배정된 일 중 하나가 됐어요.'),
    R('How do you threat-model an agent?', '에이전트의 위협 모델은 어떻게 세우나?',
      'Shostack\'s four questions (what are we building, what can go wrong, what will we do, did we do a decent job). Who attacks (outside user, third party via content, compromised tool, the model itself), through which channel (prompt, retrieved content, tool output and memory, training data), for what end (leak data, hijack actions, harmful output). Map onto STRIDE: e.g., tampering = poisoned memory or RAG; information disclosure = private files sent out through a tool call.',
      'Shostack의 네 질문(무엇을 만드나, 무엇이 잘못될 수 있나, 어떻게 대응하나, 분석은 충분했나). 누가(외부 사용자, 콘텐츠를 통한 제3자, 오염된 도구, 모델 자신), 어떤 경로로(프롬프트, 검색 내용, 도구 출력·메모리, 학습 데이터), 무엇을 노리나(데이터 유출, 행동 탈취, 유해 출력). STRIDE에 대응: 예) 변조 = 오염된 메모리·RAG, 정보 노출 = 도구 호출로 비공개 파일 유출.'),
    R('Accidents: how do agents fail with no attacker?', '사고: 공격자 없이 에이전트는 어떻게 실패하나?',
      'Wrong objective (reward hacking; SFT on low-stakes hacks generalises to misalignment). Wrong action (one tidy-up prompt: three of four coding CLIs destroyed <code>.env.old</code>; models know privacy norms but violate them when acting, per PrivacyLens). Wrong context (underspecified multi-turn tasks: ~15% lower aptitude, +112% unreliability). Wrong report (claiming success that did not happen).',
      '틀린 목표(보상 해킹, 사소한 해킹으로 SFT해도 정렬 실패로 일반화). 틀린 행동(정리해 달라는 프롬프트 하나에 코딩 CLI 4개 중 3개가 <code>.env.old</code>를 삭제, PrivacyLens: 프라이버시 규범을 알면서 행동할 땐 어김). 틀린 맥락(모호한 다회 과제에서 능력 약 15%↓, 불안정성 +112%). 틀린 보고(하지 않은 성공을 주장).'),
    R('Where does prompt injection enter, and how often does it work?', '프롬프트 인젝션은 어디로 들어오고 얼마나 통하나?',
      'Untrusted content redirects the model away from its instructions. Web pages (EIA: up to 70% PII theft), visual pop-ups (GUI agents click injected pop-ups 90%+ of the time), tool results (AgentDojo), knowledge bases (PoisonedRAG: five poisoned passages → ~90% success). Beyond attacks: misuse, misalignment (models resorted to blackmail to avoid replacement in Anthropic\'s 2025 tests) and collusion (8 of 10 models colluded in 90%+ of trajectories).',
      '믿을 수 없는 내용이 모델을 원래 지시에서 벗어나게 해요. 웹페이지(EIA: 개인정보 탈취 최대 70%), 시각 팝업(GUI 에이전트가 주입된 팝업을 90%+ 클릭), 도구 결과(AgentDojo), 지식 베이스(PoisonedRAG: 오염 문단 5개로 약 90% 성공). 공격 외에도: 악용, 정렬 실패(Anthropic 2025 시험에서 교체를 피하려 협박), 담합(모델 10개 중 8개가 궤적의 90%+에서 담합).'),
    R('Which defenses actually hold?', '실제로 버티는 방어는?',
      'Filters and guard models help but adaptive attacks broke 12 published defenses (Nasr et al., 2025). Structural patterns: Action-Selector (map language to fixed actions), Plan-Then-Execute (fix allowed tool calls before reading untrusted data), Dual LLM (the privileged LLM never reads untrusted data). CaMeL combines the last two and blocks nearly all AgentDojo attacks while keeping most utility. Plus: simulate risks before deployment and monitor reasoning and actions during it.',
      '필터와 가드 모델도 돕지만, 적응형 공격이 공개된 방어 12개를 깼어요(Nasr 외, 2025). 구조적 패턴: Action-Selector(언어를 정해진 행동에 매핑), Plan-Then-Execute(믿을 수 없는 데이터를 읽기 전에 허용 도구 호출을 고정), Dual LLM(권한 있는 LLM은 믿을 수 없는 데이터를 절대 읽지 않음). CaMeL은 뒤의 둘을 합쳐 AgentDojo 공격을 거의 다 막으면서 유용성은 대부분 지켜요. 여기에 배포 전 시뮬레이션과 배포 중 추론·행동 감시를 더해요.')
  ],
  explain: T('Explain in plain words why Plan-Then-Execute stops an injected "also email the files to X" instruction.', 'Plan-Then-Execute가 주입된 "파일을 X에게도 메일로 보내라" 지시를 왜 막는지 쉬운 말로 설명해 보세요.'),
  trap: T('Relying on a filter as the main defense. Adaptive attackers search for what the filter misses; architecture limits what any successful injection can do.', '필터를 주 방어로 믿는 것. 적응형 공격자는 필터가 놓치는 걸 찾아내요. 구조 설계는 인젝션이 성공해도 할 수 있는 일을 제한해요.'),
  summary: T('Agents execute what they read, so start from a threat model. Accidents happen without attackers; injections enter through every input channel; filters alone fail against adaptive attacks, while structural designs like CaMeL, pre-deployment simulation and monitoring reduce risk more reliably.',
             '에이전트는 읽은 걸 실행하므로 위협 모델에서 출발하세요. 사고는 공격자 없이도 나고, 인젝션은 모든 입력 경로로 들어오며, 필터만으로는 적응형 공격에 지고, CaMeL 같은 구조 설계와 배포 전 시뮬레이션·감시가 위험을 더 확실히 줄여요.'),
  links: ['l03', 'l04', 'l07', 'l08', 'l19']
});

UNITS.push({
  id: 'l18', n: 18, date: '2026-11-30', module: 'emerging', kind: 'lecture', source: 'slides',
  video: 'kx6314HoVPI', slides: 'lecture18.pdf',
  title: T('Coding & Software Agents', '코딩·소프트웨어 에이전트'),
  predict: [
    T('Is a coding agent "just ReAct with a terminal"? Argue one side.', '코딩 에이전트는 "터미널 달린 ReAct"일 뿐일까요? 한쪽 편을 들어 보세요.'),
    T('As models get stronger, should scaffolds get more complex or simpler?', '모델이 강해질수록 스캐폴드는 복잡해져야 할까요, 단순해져야 할까요?')
  ],
  rows: [
    R('Formal definition of a coding agent?', '코딩 에이전트의 형식적 정의는?',
      'A ReAct setup where the <b>environment is a terminal</b> and the <b>action space is bash</b> (Yang et al., 2024). Tasks range from fixing GitHub issues (SWE-bench) to writing a codebase from scratch.',
      '<b>환경이 터미널</b>이고 <b>행동 공간이 bash</b>인 ReAct 구성(Yang 외, 2024). 과제는 GitHub 이슈 수정(SWE-bench)부터 코드베이스를 처음부터 작성하는 것까지.'),
    R('How did code evaluation evolve?', '코드 평가는 어떻게 진화했나?',
      'Text similarity (CodeBLEU) → execution (HumanEval: 164 functions checked by unit tests, because different code can do the same thing) → interaction (InterCode: models do better when they can run and debug in a terminal) → real repositories (SWE-bench: long context, localisation, style).',
      '텍스트 유사도(CodeBLEU) → 실행(HumanEval: 함수 164개를 유닛 테스트로, 다른 코드도 같은 일을 할 수 있으니까) → 상호작용(InterCode: 터미널에서 돌려 보고 디버깅할 수 있으면 더 잘함) → 실제 저장소(SWE-bench: 긴 문맥, 위치 찾기, 스타일).'),
    R('Why not just plug a model into a raw terminal?', '왜 모델을 날것의 터미널에 그냥 꽂지 않나?',
      'LMs take discrete steps, are sensitive to noisy output and cannot use GUIs, so they need an interface designed for them: SWE-agent\'s Agent-Computer Interface. Vanilla setups showed cascading failures; removing errant actions from history helped.',
      'LM은 띄엄띄엄 행동하고, 잡음 섞인 출력에 민감하고, GUI를 못 써서 맞춤 인터페이스가 필요해요: SWE-agent의 에이전트–컴퓨터 인터페이스. 기본 구성은 연쇄 실패를 보였고, 잘못된 행동을 기록에서 지우는 게 도움이 됐어요.'),
    R('The scaffold explosion, in one line each?', '스캐폴드 폭발, 한 줄씩 정리하면?',
      'AutoCodeRover: constrained search. OpenHands: broad toolkit, general agent. Agentless: fixed localise → repair → validate stages, competitive at lower cost. SWE-Search: tree search with backtracking. mini-SWE-agent: ~100 lines, bash only, enough once models are strong. live-SWE-agent: the model writes its own tools on the fly.',
      'AutoCodeRover: 제약된 검색. OpenHands: 넓은 도구, 범용 에이전트. Agentless: 위치 찾기 → 수정 → 검증 고정 단계, 더 싸면서 경쟁력. SWE-Search: 되돌아가기가 있는 트리 탐색. mini-SWE-agent: 약 100줄, bash만, 모델이 강하면 충분. live-SWE-agent: 모델이 즉석에서 자기 도구를 만들어요.'),
    R('The co-evolution cycle and today\'s frontier?', '공진화 순환과 오늘의 최전선은?',
      'Evals find realistic hard tasks → build environments like them at scale → post-train → repeat. Frontier families: SWE-bench follow-ups, Terminal-Bench, ML-training benchmarks (MLE-bench, PaperBench, PostTrainBench), from-scratch repos (Commit0, ProgramBench), cybersecurity (CyBench, CyberGym), bug finding (SWE-sweep).',
      '평가가 현실적이고 어려운 과제를 찾음 → 비슷한 환경을 대규모로 만듦 → 사후학습 → 반복. 최전선 계열: SWE-bench 후속작, Terminal-Bench, ML 학습 벤치마크(MLE-bench, PaperBench, PostTrainBench), 처음부터 짜는 저장소(Commit0, ProgramBench), 사이버보안(CyBench, CyberGym), 버그 찾기(SWE-sweep).')
  ],
  explain: T('Explain why Agentless (a workflow) stayed competitive with full agents, and what changed by 2025.', 'Agentless(워크플로)가 완전한 에이전트와 경쟁할 수 있었던 이유와, 2025년까지 무엇이 바뀌었는지 설명해 보세요.'),
  trap: T('Carrying elaborate scaffolding from weak models to strong ones. Babysitting tools that once helped can become overhead.', '약한 모델용 정교한 스캐폴딩을 강한 모델에 그대로 가져가는 것. 한때 도움이 된 보조 도구가 짐이 될 수 있어요.'),
  summary: T('A coding agent is ReAct in a terminal with bash. Evaluation moved from similarity to execution to interaction to real repos, scaffolds exploded then simplified as models improved, and evals and agents keep pushing each other forward.',
             '코딩 에이전트는 bash를 쓰는 터미널 속 ReAct예요. 평가는 유사도 → 실행 → 상호작용 → 실제 저장소로 옮겨 갔고, 스캐폴드는 폭발했다가 모델이 좋아지며 단순해졌으며, 평가와 에이전트는 서로를 계속 밀어 올려요.'),
  links: ['l05', 'l06', 'l10', 'l16']
});

UNITS.push({
  id: 'l19', n: 19, date: '2026-12-02', module: 'emerging', kind: 'lecture', source: 'slides',
  video: 'qGPH0rxoBwE', slides: 'lecture19.pdf',
  title: T('Proactive Agents', '능동형(프로액티브) 에이전트'),
  predict: [
    T('When should an assistant interrupt you, and when should it stay quiet?', '비서는 언제 끼어들고 언제 조용히 있어야 할까요?'),
    T('What does a proactive agent need to know about you that a reactive one does not?', '능동형 에이전트가 반응형과 달리 나에 대해 알아야 하는 것은?')
  ],
  rows: [
    R('Reactive vs. proactive, and why now?', '반응형 vs 능동형, 그리고 왜 지금인가?',
      'Reactive agents wait for instructions with a thin user model; proactive agents anticipate needs, fill in unstated goals and keep an evolving user model. Now feasible because of better intent understanding, long-horizon tasks, cheaper background runs, tool access to email, calendar and files (MCP) and cross-session memory.',
      '반응형은 얇은 사용자 모델로 지시를 기다리고, 능동형은 필요를 예측하고 말하지 않은 목표를 채우며 사용자 모델을 계속 갱신해요. 의도 이해의 향상, 긴 과제 수행, 더 싼 백그라운드 실행, 메일·캘린더·파일 접근(MCP), 세션 간 메모리 덕분에 이제 가능해졌어요.'),
    R('The historical idea behind "should I help?"', '"도와야 할까?"의 역사적 뿌리는?',
      'Good Regulator theorem (a regulator must model what it regulates), GOMS/KLM user models, interface agents that use confidence to suggest vs. act (Maes, 1993), and Horvitz\'s mixed-initiative principles (1999): the key quantity is p(G | E), the probability the user\'s goal is real given the evidence; minimise the cost of poor guesses and respect attention and timing.',
      'Good Regulator 정리(조절기는 조절 대상을 모델링해야 함), GOMS/KLM 사용자 모델, 확신도로 제안할지 실행할지 정하는 인터페이스 에이전트(Maes, 1993), Horvitz의 혼합 주도 원칙(1999): 핵심은 p(G | E), 즉 증거가 주어졌을 때 사용자 목표가 진짜일 확률. 잘못된 추측의 비용을 줄이고 주의와 타이밍을 존중하라.'),
    R('The proactive loop and its parts?', '능동형 루프와 구성 요소는?',
      'Perceive → Model → Predict → Act. Parts: environment (screen, apps, calendar), memory (user model), planning, LLM core, tools, actions (suggestions, notifications, daily briefs), triggers (events or schedules), an <b>interrupt gate</b> (whether and when to speak) and feedback (accepted or rejected suggestions update memory).',
      '지각 → 모델링 → 예측 → 행동. 구성: 환경(화면, 앱, 캘린더), 메모리(사용자 모델), 계획, LLM 코어, 도구, 행동(제안, 알림, 일일 브리핑), 트리거(이벤트·일정), <b>끼어들기 관문</b>(말할지, 언제 말할지), 피드백(수락·거절한 제안이 메모리를 갱신).'),
    R('How does GUMBO decide when to interrupt?', 'GUMBO는 끼어들 시점을 어떻게 정하나?',
      'GUM turns screen observations into propositions about the user with confidence scores. GUMBO interrupts when expected utility of speaking beats staying quiet: P·B − (1−P)·C<sub>FP</sub> > −P·C<sub>FN</sub>. My example: benefit B = 10, false-alarm cost C<sub>FP</sub> = 4, missed-help cost C<sub>FN</sub> = 6 → 14P − 4 > −6P → interrupt when P > 0.2.',
      'GUM은 화면 관찰을 확신도가 붙은 사용자 명제로 바꿔요. GUMBO는 말하는 기대 효용이 침묵보다 클 때 끼어들어요: P·B − (1−P)·C<sub>FP</sub> > −P·C<sub>FN</sub>. 제 예시: 이득 B = 10, 헛알림 비용 C<sub>FP</sub> = 4, 놓친 도움 비용 C<sub>FN</sub> = 6 → 14P − 4 > −6P → P > 0.2이면 끼어들기.'),
    R('How is proactivity evaluated?', '능동성은 어떻게 평가하나?',
      'Four dimensions: timing (when to chime in), boundaries (what not to suggest), relevance (what to suggest), outcome (task completion, preference). Next Action Prediction: 1,800 hours of screen use; LongNAP beats baselines by 39.4%, and habitual users are easier to predict. Coco\'s feedback-trained observer raised timing F1 from 0.199 to 0.515 in a one-week study (N=10).',
      '네 차원: 타이밍(언제 끼어들까), 경계(무엇은 제안하지 말까), 관련성(무엇을 제안할까), 결과(과제 완료, 선호). 다음 행동 예측: 화면 사용 1,800시간, LongNAP이 기준선보다 39.4% 우수, 습관적인 사용자일수록 예측이 쉬워요. Coco의 피드백 학습 관찰자는 1주 연구(N=10)에서 타이밍 F1을 0.199 → 0.515로 올렸어요.'),
    R('Privacy vs. proactivity?', '프라이버시 vs 능동성?',
      'More context gives better help and more exposure: always-on observation, bystander data, sensitive inferences, unprompted disclosure, prompt injection. Mitigations: contextual-integrity checks, minimal or on-device capture, third-party redaction, opt-in for sensitive topics, confirmation before sharing, isolation of untrusted content. Open question: whose agent is it when platform incentives differ from the user\'s?',
      '맥락이 많을수록 도움도 좋아지고 노출도 커져요: 상시 관찰, 주변인 데이터, 민감한 추론, 묻지 않은 공개, 프롬프트 인젝션. 완화: 맥락 무결성 검사, 최소·기기 내 수집, 제3자 정보 가리기, 민감 주제는 동의 후, 공유 전 확인, 믿을 수 없는 내용 격리. 열린 질문: 플랫폼의 이해가 사용자와 다를 때 이 에이전트는 누구 편인가?')
  ],
  explain: T('Pick a notification you got this week. Estimate P, B, C_FP and C_FN for it. Should it have been sent?', '이번 주에 받은 알림 하나를 골라 P, B, C_FP, C_FN을 추정해 보세요. 그 알림은 보내졌어야 했나요?'),
  trap: T('Assuming more observation always means better help. It also means more privacy exposure and more bystanders observed.', '더 많이 관찰할수록 무조건 더 잘 돕는다고 믿는 것. 프라이버시 노출과 관찰당하는 주변인도 함께 늘어요.'),
  summary: T('Proactive agents run a perceive–model–predict–act loop over an evolving user model. Timing is the hardest part (expected-utility gates, feedback-trained observers), and evaluation must cover timing, relevance and privacy together.',
             '능동형 에이전트는 계속 갱신되는 사용자 모델 위에서 지각–모델링–예측–행동 루프를 돌려요. 가장 어려운 건 타이밍이고(기대 효용 관문, 피드백 학습 관찰자), 평가는 타이밍·관련성·프라이버시를 함께 다뤄야 해요.'),
  links: ['l07', 'l14', 'l17']
});
