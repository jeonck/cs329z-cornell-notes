/* CS329Z Cornell notes — part A (Lectures 1–7)
   Notes are a reinterpretation of the public slides at cs329z.stanford.edu.
   Numbers quoted from slides are marked as such; worked examples labelled "my example" are illustrations, not slide content. */
window.T = (en, ko) => ({ en, ko });
window.R = (cueEn, cueKo, noteEn, noteKo) => ({ cue: T(cueEn, cueKo), note: T(noteEn, noteKo) });
window.UNITS = window.UNITS || [];

UNITS.push({
  id: 'l01', n: 1, date: '2026-09-23', module: 'found', kind: 'lecture', source: 'slides',
  video: 'DGI4vucR71w', slides: 'lecture01.pdf',
  title: T('What Are Agentic Systems?', '에이전트 시스템이란 무엇인가'),
  predict: [
    T('In one sentence: what turns an LLM app into an "agent" rather than a chatbot?', '한 문장으로: LLM 앱이 챗봇이 아니라 "에이전트"가 되는 조건은 무엇일까요?'),
    T('If each step of an agent is 95% reliable, how reliable is a 10-step run? Guess before you compute.', '에이전트의 각 단계가 95% 신뢰도라면 10단계 작업 전체는 몇 %일까요? 계산하기 전에 감으로 먼저 적어 보세요.')
  ],
  rows: [
    R('What is the core loop of an LLM agent?', 'LLM 에이전트의 핵심 루프는?',
      'Think → Act → Observe (the ReAct format). Picture a cook: read the recipe (think), add salt (act), taste (observe), repeat. Around the loop sit the LLM core, planning, memory, tools and the environment (OS, browser, apps, databases).',
      '생각 → 행동 → 관찰 (ReAct 형식). 요리사를 떠올리면 쉬워요. 레시피를 읽고(생각) 소금을 넣고(행동) 맛을 보고(관찰) 다시 반복합니다. 이 루프 주위에 LLM 코어, 계획, 메모리, 도구, 환경(OS, 브라우저, 앱, DB)이 붙어 있어요.'),
    R('Workflow vs. agent: what single question separates them?', '워크플로와 에이전트를 가르는 단 하나의 질문은?',
      '<b>Who decides the next step?</b> If code fixes the steps it is a workflow (Agentless, AlphaCode 2). If the LLM picks the steps it is an agent (SWE-agent). Both are "compound AI systems" (Zaharia et al., 2024). Neither is better by default.',
      '<b>다음 단계를 누가 정하나?</b> 코드가 순서를 고정하면 워크플로(Agentless, AlphaCode 2), LLM이 순서를 고르면 에이전트(SWE-agent)예요. 둘 다 "복합 AI 시스템"(Zaharia 외, 2024)이고, 어느 쪽이 무조건 낫지는 않아요.'),
    R('Three kinds of agent memory, by content?', '내용 기준으로 본 에이전트 메모리 3종류는?',
      'Episodic = experiences (append-only event stream, Generative Agents). Semantic = knowledge distilled by reasoning over events. Procedural = skills stored as code (Voyager). Analogy: diary, encyclopedia, muscle memory.',
      '일화(episodic) = 경험(추가만 하는 이벤트 로그, Generative Agents). 의미(semantic) = 사건에서 추론해 뽑아낸 지식. 절차(procedural) = 코드로 저장한 기술(Voyager). 비유하면 일기장, 백과사전, 몸에 밴 습관이에요.'),
    R('The three layers of agent engineering?', '에이전트 공학의 세 층은?',
      'The <b>system</b> (architecture), the <b>data</b> (training examples, demonstrations, context) and the <b>evals</b> (plus metrics). The rest of the course is organised around these three.',
      '<b>시스템</b>(아키텍처), <b>데이터</b>(학습 예시, 시연, 컨텍스트), <b>평가</b>(지표 포함). 이후 강의 전체가 이 세 축으로 짜여 있어요.'),
    R('Why are agents hard? Name the five challenges.', '에이전트가 어려운 이유 다섯 가지는?',
      'Reliability (errors compound), training (sparse rewards, long horizons, costly rollouts), long-horizon drift (context grows and drifts), safety (task success ≠ safe behaviour; pop-up attacks reached ~87% success per the slides) and evaluation (what to measure). My example: 0.95¹⁰ ≈ 0.60, so a "95% step" agent fails 4 runs in 10.',
      '신뢰성(오류가 누적), 학습(희소한 보상, 긴 호흡, 비싼 롤아웃), 장기 표류(컨텍스트가 커지며 흐트러짐), 안전(과제 성공 ≠ 안전한 행동, 슬라이드 기준 팝업 공격 성공률 약 87%), 평가(무엇을 잴지). 제 예시: 0.95¹⁰ ≈ 0.60, 즉 "단계당 95%" 에이전트도 10번 중 4번은 실패해요.'),
    R('Why does the course open with "skill erosion"?', '강의가 왜 "실력 침식" 이야기로 시작할까?',
      'Shen & Tamkin (Anthropic, 2026): 52 engineers learned a new Python library with or without AI. The AI group scored 17% lower on a follow-up quiz, with the biggest gap in debugging. The lesson: use AI to learn how to learn. That is why this page asks you to predict, explain and self-test.',
      'Shen & Tamkin(Anthropic, 2026): 엔지니어 52명이 AI 유무로 새 Python 라이브러리를 배웠더니, AI 사용 그룹이 후속 퀴즈에서 17% 낮았고 차이는 디버깅에서 가장 컸어요. 교훈은 "AI로 배우는 법을 배우라". 이 페이지가 예측·설명·자가 테스트를 시키는 이유이기도 해요.')
  ],
  explain: T('Explain to a friend why a step that is right 95% of the time can still make an unreliable agent.', '"95% 맞는 단계"로도 왜 믿기 어려운 에이전트가 되는지 친구에게 설명해 보세요.'),
  trap: T('Calling anything that uses an LLM an "agent". If code fixes the sequence it is a workflow, and that is often the better engineering choice.', 'LLM만 쓰면 다 "에이전트"라고 부르는 것. 코드가 순서를 정하면 워크플로이고, 그쪽이 더 나은 설계인 경우가 많아요.'),
  summary: T('An agent is an LLM-centred loop that reasons, remembers, uses tools and acts in an environment. Engineering it means designing the system, the data and the evals together, while fighting compounding errors, drift and unsafe success.',
             '에이전트는 추론하고, 기억하고, 도구를 쓰고, 환경에서 행동하는 LLM 중심 루프예요. 이를 공학적으로 만든다는 건 시스템·데이터·평가를 함께 설계하면서 누적 오류, 표류, "성공했지만 위험한" 행동과 싸우는 일이에요.'),
  links: ['l06', 'l07', 'l13', 'l17']
});

UNITS.push({
  id: 'l02', n: 2, date: '2026-09-28', module: 'found', kind: 'lecture', source: 'slides',
  video: 'Vr1NzH8bT44', slides: 'lecture02.pdf',
  title: T('LLMs for Builders', '빌더를 위한 LLM'),
  predict: [
    T('Why might an agent get worse when you give it more context?', '컨텍스트를 더 많이 넣었는데 에이전트가 오히려 나빠질 수 있는 이유는?'),
    T('If you rewrite the start of the prompt on every turn, what happens to cost and speed?', '매 턴마다 프롬프트 앞부분을 고쳐 쓰면 비용과 속도는 어떻게 될까요?')
  ],
  rows: [
    R('What does a language model actually compute, and what does temperature do?', '언어 모델은 실제로 무엇을 계산하고, temperature는 무슨 역할?',
      'The probability of the next token given the previous ones; generation is sampling from it. Slide example: after "The class was about", "to" gets 0.3171. Temperature reshapes the distribution: low for code and math (predictable), higher for creative writing (diverse).',
      '앞 토큰들이 주어졌을 때 다음 토큰의 확률이고, 생성은 거기서 샘플링하는 거예요. 슬라이드 예시: "The class was about" 다음 "to"의 확률은 0.3171. temperature는 분포 모양을 바꿔요. 코드·수학은 낮게(예측 가능), 창작은 높게(다양성).'),
    R('Full attention vs. linear attention: the trade-off?', '풀 어텐션 vs 선형 어텐션의 맞교환은?',
      'Full softmax attention: every token can look at every earlier token, cost O(n²), KV cache grows with length, strong on long context. Linear attention: new tokens talk to one compressed running state, O(n) and constant memory, weaker on long context (RULER). Analogy: a meeting where everyone can look at everyone vs. one shared running summary. Hybrids mix both (slides cite Kimi K3).',
      '풀 소프트맥스 어텐션은 모든 토큰이 이전 모든 토큰을 볼 수 있어 O(n²), KV 캐시가 길이에 비례해 커지지만 긴 문맥에 강해요. 선형 어텐션은 새 토큰이 압축된 상태 하나와만 상호작용해 O(n)·고정 메모리지만 긴 문맥에 약해요(RULER). 비유: 모두가 서로를 볼 수 있는 회의 vs 공용 요약 메모 한 장. 하이브리드가 둘을 섞어요(슬라이드: Kimi K3).'),
    R('Training pipeline from raw web to agent model?', '원시 웹 데이터에서 에이전트 모델까지 학습 파이프라인은?',
      'Pretraining (HTML → text → language ID → filters → dedup) → midtraining (shift the data mix toward math or code) → posttraining: instruction tuning, RLHF (can reward sycophancy and confident tone), RLVR (verifiable rewards: unit tests, Lean proofs, exact match). Agent data such as SWE-smith comes on top.',
      '사전학습(HTML → 텍스트 → 언어 판별 → 필터 → 중복 제거) → 중간학습(수학·코드 쪽으로 데이터 비율 이동) → 사후학습: 지시 튜닝, RLHF(아첨과 자신만만한 말투를 보상할 위험), RLVR(검증 가능한 보상: 유닛 테스트, Lean 증명, 정확 일치). 그 위에 SWE-smith 같은 에이전트 데이터가 얹혀요.'),
    R('Why "append, don\'t rewrite" the context?', '왜 컨텍스트는 "고치지 말고 덧붙여라"일까?',
      'Inference = prefill (read the whole prompt, build the KV cache) + decode (one token at a time). Inserting text earlier shifts the positions of everything after it, so the cache is invalidated and you pay prefill again. Keep the system prompt stable and append history.',
      '추론 = 프리필(프롬프트 전체를 읽고 KV 캐시 구축) + 디코드(한 토큰씩 생성). 앞쪽에 글을 끼워 넣으면 뒤 토큰들의 위치가 모두 밀려 캐시가 무효가 되고, 프리필 비용을 다시 내요. 시스템 프롬프트는 고정하고 대화는 뒤에 붙이세요.'),
    R('Ways to spend more compute at test time?', '추론 시점에 연산을 더 써서 성능을 올리는 방법은?',
      'Chain-of-thought; reasoning models with an effort knob (low/medium/high); repeated sampling plus a verifier (Large Language Monkeys); self-consistency (majority vote) when there is no verifier. Slide example: the $80 jacket +25% then −25% = $75, caught by the model reasoning first.',
      '사고의 사슬(CoT), 추론 강도(낮음/중간/높음)를 조절하는 추론 모델, 여러 번 샘플링 + 검증기(Large Language Monkeys), 검증기가 없으면 다수결(self-consistency). 슬라이드 예시: $80 재킷을 25% 올렸다 25% 내리면 $75, 모델이 먼저 추론해서 실수를 잡아요.'),
    R('What is context engineering and what is "context rot"?', '컨텍스트 엔지니어링과 "컨텍스트 부패"란?',
      'Deciding what goes into the window: system prompt, history, memories, tool results, files. Context rot: stuffing everything in degrades reasoning (OOLONG). Remedies: few tools (one agent uses only read/write/edit/bash), retrieve only what is relevant, append to keep the cache, and compact carefully (keep too much → recompact often; drop too much → lose key facts).',
      '창에 무엇을 넣을지 정하는 일이에요: 시스템 프롬프트, 대화 기록, 메모리, 도구 결과, 파일. 컨텍스트 부패란 다 넣을수록 추론이 나빠지는 현상(OOLONG). 처방: 도구는 적게(어떤 에이전트는 read/write/edit/bash만), 관련된 것만 검색, 캐시 보존을 위해 덧붙이기, 압축은 신중히(너무 많이 남기면 자주 재압축, 너무 버리면 핵심 손실).')
  ],
  explain: T('In your own words: why does a stable system prompt make an agent cheaper and faster?', '내 말로: 시스템 프롬프트를 고정하면 왜 에이전트가 더 싸고 빨라질까요?'),
  trap: T('Believing a 1M-token window means the model uses 1M tokens well. Window size is capacity, not attention quality.', '100만 토큰 창이면 100만 토큰을 잘 쓴다고 믿는 것. 창 크기는 용량이지 주의력의 질이 아니에요.'),
  summary: T('Architecture (quadratic attention, positional limits), training (RLHF vs. verifiable rewards) and inference (prefill/decode, KV cache) all set hard limits on agents. Structured I/O and context engineering are how builders work inside those limits.',
             '아키텍처(제곱 비용 어텐션, 위치 한계), 학습(RLHF vs 검증 가능한 보상), 추론(프리필/디코드, KV 캐시)이 모두 에이전트의 한계를 정해요. 빌더는 구조화된 입출력과 컨텍스트 엔지니어링으로 그 한계 안에서 일해요.'),
  links: ['l03', 'l06', 'l09']
});

UNITS.push({
  id: 'l03', n: 3, date: '2026-09-30', module: 'system', kind: 'lecture', source: 'slides',
  video: 'psLc-46GqY0', slides: 'lecture03.pdf',
  title: T('Retrieval-Augmented Generation (RAG)', '검색 증강 생성(RAG)'),
  predict: [
    T('An embedding search can\'t find error code "E-4012" in your logs. Why might that happen?', '임베딩 검색으로 로그에서 오류 코드 "E-4012"를 못 찾아요. 왜일까요?'),
    T('True or false: retrieving more documents always improves answers.', '참일까 거짓일까: 문서를 더 많이 가져올수록 답이 항상 좋아진다.')
  ],
  rows: [
    R('Why retrieve at all instead of making the model memorise?', '모델이 외우게 하지 않고 왜 굳이 검색할까?',
      'Supply the right facts just in time. The corpus is easy to update and answers can cite sources a human can check. Slide example: an LLM alone guesses the quietest office-hour slot; with the queue logs retrieved it names a specific, grounded time. The pattern is retriever → reader (DrQA, 2017).',
      '필요한 사실을 그때그때 공급하기 위해서예요. 자료는 쉽게 갱신되고, 사람이 확인할 수 있는 출처를 붙일 수 있어요. 슬라이드 예시: LLM 혼자서는 가장 한가한 오피스아워를 추측하지만, 대기열 로그를 검색해 주면 근거 있는 시간을 짚어요. 구조는 검색기 → 판독기(DrQA, 2017).'),
    R('How should you chunk documents?', '문서는 어떻게 잘라야 할까?',
      'Fixed size (100–500 tokens, 10–20% overlap), semantic (sentence/section boundaries), context-enriched, or LLM-chosen breakpoints. Anthropic\'s Contextual Retrieval: "revenue grew by 3%" alone lacks the company and quarter, so prepend a short LLM-written context to each chunk before embedding. Late chunking gets a similar effect without an LLM call by embedding the whole document first.',
      '고정 길이(100~500토큰, 10~20% 겹침), 의미 단위(문장·섹션 경계), 맥락 보강, LLM이 고른 경계. Anthropic의 Contextual Retrieval: "매출이 3% 늘었다"만으로는 회사도 분기도 알 수 없으니, 임베딩 전에 LLM이 쓴 짧은 맥락을 각 조각 앞에 붙여요. Late chunking은 문서 전체를 먼저 임베딩해서 LLM 호출 없이 비슷한 효과를 내요.'),
    R('BM25 vs. dense vs. ColBERT vs. cross-encoder?', 'BM25, 밀집 검색, ColBERT, 크로스 인코더의 차이는?',
      'BM25: exact terms; wins on IDs, names, error codes; breaks on paraphrase. Dense (DPR): meaning; breaks on rare literals. ColBERT: one vector per token, MaxSim scoring; big index. Cross-encoder reranker: reads query and passage together, most accurate, but too slow to scan a corpus (slides: ~10.7 s per 1k passages). Default: run BM25 + dense, fuse with RRF, score(d) = Σ 1/(60 + rank).',
      'BM25: 정확한 단어, ID·이름·오류 코드에 강하고 바꿔 말하기에 약해요. 밀집(DPR): 의미 기반, 드문 고유 문자열에 약해요. ColBERT: 토큰마다 벡터, MaxSim 점수, 인덱스가 커요. 크로스 인코더 재순위: 질의와 문단을 함께 읽어 가장 정확하지만 전체 검색엔 너무 느려요(슬라이드: 1천 문단당 약 10.7초). 기본값: BM25 + 밀집을 함께 돌리고 RRF로 합치기, 점수 = Σ 1/(60 + 순위).'),
    R('How does approximate nearest-neighbour search stay fast?', '근사 최근접 이웃 검색은 어떻게 빠를까?',
      'Trade a little recall for speed. IVF probes only the nearest clusters; PQ compresses vectors into short codes; HNSW is a layered graph: start on the "highway" layer, then take local roads down to the neighbourhood, about log N hops.',
      '재현율을 조금 내주고 속도를 얻어요. IVF는 가까운 군집만 뒤지고, PQ는 벡터를 짧은 코드로 압축하고, HNSW는 층 구조 그래프예요. "고속도로" 층에서 출발해 동네 길로 내려가며 약 log N번 이동해요.'),
    R('How do you measure retrieval quality?', '검색 품질은 어떻게 재나?',
      'Hit@k (any relevant passage in top k), Recall@k (share of all relevant passages found), MRR@k (how high the first hit is), nDCG@k (rank-discounted gain vs. the ideal order). Measure retrieval separately from the final answer so you know which half failed.',
      'Hit@k(상위 k개에 관련 문단이 하나라도 있나), Recall@k(관련 문단 중 찾은 비율), MRR@k(첫 정답이 얼마나 위에 있나), nDCG@k(이상적 순서 대비 순위 할인 점수). 어느 쪽이 실패했는지 알려면 검색과 최종 답을 따로 재세요.'),
    R('What changes in agentic RAG, and what new failures appear?', '에이전틱 RAG에서는 무엇이 바뀌고 어떤 실패가 새로 생기나?',
      'Retrieval becomes an action the agent chooses: (1) retrieve or answer directly? (2) what query? (3) are the results good enough? (Self-RAG, CRAG, Search-R1). Failures sit in three places: retrieval (recall ceiling, stale index, permission leaks), reader (lost in the middle, distractors, conflicting evidence) and loop (compounding errors, no stopping rule, prompt injection from retrieved text).',
      '검색이 에이전트가 고르는 행동이 돼요: (1) 검색할까 바로 답할까, (2) 무슨 질의로, (3) 결과가 충분한가(Self-RAG, CRAG, Search-R1). 실패는 세 곳에서 나요: 검색 쪽(재현율 천장, 낡은 인덱스, 권한 유출), 판독 쪽(중간 망각, 방해 문서, 상충 증거), 루프 쪽(누적 오류, 멈춤 규칙 없음, 검색된 글에 숨은 프롬프트 인젝션).')
  ],
  explain: T('Explain why hybrid search beats either BM25 or embeddings alone, using a log search as your example.', '로그 검색을 예로, 하이브리드 검색이 BM25나 임베딩 하나만 쓰는 것보다 나은 이유를 설명해 보세요.'),
  trap: T('Tuning the prompt when the evidence was never retrieved. If recall@k is low, no generator can fix it (the recall ceiling).', '증거를 애초에 못 가져왔는데 프롬프트만 손보는 것. recall@k가 낮으면 어떤 생성기도 못 고쳐요(재현율 천장).'),
  summary: T('RAG grounds answers in updatable, citable evidence, but quality is decided upstream: chunking, indexing and retriever choice. Hybrid retrieval plus reranking is a strong default; agentic RAG adds flexibility and new loop and injection risks.',
             'RAG는 갱신 가능하고 인용 가능한 증거로 답을 받쳐 주지만, 품질은 앞단(청킹, 인덱싱, 검색기 선택)에서 결정돼요. 하이브리드 검색 + 재순위가 좋은 기본값이고, 에이전틱 RAG는 유연성과 함께 루프·인젝션 위험을 더해요.'),
  links: ['l02', 'l04', 'l07', 'l17']
});

UNITS.push({
  id: 'l04', n: 4, date: '2026-10-05', module: 'system', kind: 'lecture', source: 'slides',
  video: 's0S38lz6O7M', slides: 'lecture04.pdf',
  title: T('Tool Use & Function Calling', '도구 사용과 함수 호출'),
  predict: [
    T('List three things an LLM cannot do on its own that a tool fixes.', 'LLM이 혼자서는 못 하지만 도구가 해결해 주는 일 세 가지를 적어 보세요.'),
    T('A refund bot succeeds 80% of the time on average. Why might that still be unacceptable?', '환불 봇의 평균 성공률이 80%예요. 그래도 받아들이기 어려운 이유는?')
  ],
  rows: [
    R('What three gaps do tools close?', '도구가 메우는 세 가지 빈틈은?',
      'What LLMs can\'t <b>compute</b> (exact arithmetic, long deductions), what they <b>never saw</b> (post-cutoff, private data), and what they <b>can\'t reach</b> (APIs, databases, live state, the physical world). Slide example: 17,423 × 892 → <code>calculate(...)</code> → 15,541,316.',
      'LLM이 <b>계산</b>하지 못하는 것(정확한 산술, 긴 연역), <b>본 적 없는</b> 것(학습 이후 사건, 비공개 데이터), <b>닿지 못하는</b> 것(API, DB, 실시간 상태, 물리 세계). 슬라이드 예시: 17,423 × 892 → <code>calculate(...)</code> → 15,541,316.'),
    R('How did models learn to call tools before standards existed?', '표준이 생기기 전, 모델은 도구 호출을 어떻게 배웠나?',
      'Toolformer: sample candidate calls and keep only those that lower the loss on the following text (self-supervised, 5 tools). ToolkenGPT: each tool is a new token with a learned embedding (234 tools). ToolLLM: fine-tune on 16k+ real APIs with a retriever. Gorilla: retrieval-aware training so the model can ignore bad docs, measured by hallucinated API calls.',
      'Toolformer: 후보 호출을 뽑아 뒤 문장의 손실을 줄이는 것만 남겨요(자기지도, 도구 5개). ToolkenGPT: 도구마다 임베딩을 학습한 새 토큰(234개). ToolLLM: 실제 API 1.6만여 개 + 검색기로 미세조정. Gorilla: 잘못된 문서를 무시하도록 검색 인지 학습, 지표는 API 환각.'),
    R('REST → function calling → MCP: what problem does each step solve?', 'REST → 함수 호출 → MCP, 각 단계가 푼 문제는?',
      'REST is for humans: the model must read docs and hand-write URLs. Function calling gives each tool a JSON schema the model fills, but every API rewrites its tools. MCP is one protocol for any client: servers expose tools via <code>tools/list</code> (name, description, inputSchema) and run them via <code>tools/call</code>. Write once, reuse across hosts. Analogy: USB-C for tools.',
      'REST는 사람용이라 모델이 문서를 읽고 URL을 직접 써야 해요. 함수 호출은 도구마다 JSON 스키마를 주고 모델이 채우지만, API마다 도구를 다시 짜야 해요. MCP는 어떤 클라이언트든 쓰는 하나의 프로토콜이에요. 서버가 <code>tools/list</code>로 도구를 알리고 <code>tools/call</code>로 실행해요. 한 번 만들어 여러 호스트에서 재사용. 비유: 도구용 USB-C.'),
    R('How is tool use evaluated?', '도구 사용은 어떻게 평가하나?',
      'BFCL: AST matching, real execution and state checks; categories include multiple functions, parallel calls and relevance detection (spot when no tool fits). τ-bench: tool–agent–user conversations with <b>pass^k</b> (all k trials succeed) instead of pass@k (at least one succeeds).',
      'BFCL: AST 비교, 실제 실행, 상태 검사. 범주는 여러 함수 중 선택, 병렬 호출, 관련성 판단(맞는 도구가 없음을 알아채기). τ-bench: 도구–에이전트–사용자 대화를 pass@k(한 번이라도 성공) 대신 <b>pass^k</b>(k번 모두 성공)로 재요.'),
    R('Typical tool-use failure modes?', '도구 사용의 대표 실패 유형은?',
      'Single call: wrong or unnecessary tool, made-up fields, wrong types or units, hallucinated tools. Chains: skipped prerequisites, wrong order, retrying a failing call instead of backing off. Conversation: acting against policy, assuming instead of asking the user, passing once and failing on retry.',
      '단일 호출: 틀리거나 불필요한 도구, 지어낸 필드, 잘못된 타입·단위, 없는 도구. 연쇄: 선행 단계 생략, 순서 오류, 실패한 호출을 물러서지 않고 반복. 대화: 정책 위반, 사용자에게 묻지 않고 가정, 한 번은 되고 재시도에서 실패.')
  ],
  explain: T('Explain pass@k vs. pass^k with a customer-service example. Which one would you report for a bot that issues refunds?', '고객 상담 예시로 pass@k와 pass^k를 설명해 보세요. 환불을 처리하는 봇이라면 어느 쪽을 보고해야 할까요?'),
  trap: T('Reading pass@k as reliability. pass@k rewards one lucky run; anything that touches users or money needs pass^k.', 'pass@k를 신뢰성으로 읽는 것. pass@k는 한 번의 행운을 보상해요. 사용자나 돈이 걸린 일엔 pass^k가 필요해요.'),
  summary: T('Tools give LLMs computation, fresh or private knowledge and reach into the world. The field moved from retraining models per API to runtime schemas and discovery (MCP), and evaluation moved from single calls to multi-turn reliability.',
             '도구는 LLM에 계산력, 최신·비공개 지식, 세상에 닿는 손을 줘요. 분야는 API마다 모델을 재학습하던 방식에서 실행 시점 스키마와 탐색(MCP)으로, 평가는 단일 호출에서 다회 대화의 신뢰성으로 옮겨 왔어요.'),
  links: ['l01', 'l03', 'l15', 'l17']
});

UNITS.push({
  id: 'l05', n: 5, date: '2026-10-07', module: 'system', kind: 'lecture', source: 'slides',
  video: 'q0Q-Hy8TTps', slides: 'lecture05.pdf',
  title: T('Frameworks & Orchestration', '프레임워크와 오케스트레이션'),
  predict: [
    T('Why study a framework\'s abstractions if the homework makes you build from scratch?', '과제는 밑바닥부터 만들라는데, 왜 프레임워크의 추상화를 배울까요?'),
    T('A 3-hour agent run crashes at hour 2 when the server restarts. What would you want the system to do?', '3시간짜리 에이전트 작업이 2시간째 서버 재시작으로 죽었어요. 시스템이 어떻게 해 주길 바라나요?')
  ],
  rows: [
    R('What does it mean to "engineer" an AI system?', 'AI 시스템을 "공학한다"는 건 무슨 뜻?',
      'Combine three pillars: <b>data</b> (training data, rollouts, demos, feedback), the <b>system or model</b> (LM, workflow or agent) and <b>evaluation + metric</b> (pass rate, exact match, LLM judge, cost/latency). Drop any one and you are guessing.',
      '세 기둥을 함께 다루는 거예요: <b>데이터</b>(학습 데이터, 롤아웃, 시연, 피드백), <b>시스템·모델</b>(LM, 워크플로, 에이전트), <b>평가 + 지표</b>(통과율, 정확 일치, LLM 판정, 비용·지연). 하나라도 빠지면 감으로 하는 셈이에요.'),
    R('DSPy in three words?', 'DSPy를 세 단어로?',
      '<b>Signatures</b> say what goes in and out; <b>modules</b> say how (Predict, ChainOfThought, ReAct, RLM); <b>optimizers</b> tune prompts or weights against a metric, given data. Like PyTorch for LM programs: you declare the layers, the optimizer fits them.',
      '<b>시그니처</b>는 입출력이 무엇인지, <b>모듈</b>은 어떻게 할지(Predict, ChainOfThought, ReAct, RLM), <b>옵티마이저</b>는 데이터와 지표로 프롬프트나 가중치를 맞춰요. LM 프로그램용 PyTorch 같아요. 층을 선언하면 옵티마이저가 맞춰 주죠.'),
    R('LangGraph\'s model of a program?', 'LangGraph가 보는 프로그램 구조는?',
      'A flowchart over shared <b>state</b> (e.g., message history): <b>nodes</b> are functions that read and write state, <b>edges</b> define control flow, some conditional. A basic agent: Start → LLM → Tools → (loop) → End.',
      '공유 <b>상태</b>(예: 메시지 기록) 위의 순서도예요. <b>노드</b>는 상태를 읽고 쓰는 함수, <b>엣지</b>는 제어 흐름(일부는 조건부). 기본 에이전트: 시작 → LLM → 도구 → (반복) → 끝.'),
    R('Four open-source harnesses and one design choice each?', '오픈소스 하네스 4개와 각각의 대표 설계 선택은?',
      'mini-SWE-agent: bash only, linear history, each action in a fresh subprocess. OpenHands: every step is a JSON event on disk; stops after 4 identical action-result repeats (stuck detection). Pi: four tools (read, write, edit, bash), system prompt under 1k tokens, tree-shaped history. OpenClaw: a heartbeat every 30 min where it may reply NO_REPLY, identity in Markdown files, a nightly 3 AM job that moves notes into MEMORY.md.',
      'mini-SWE-agent: bash만, 선형 기록, 행동마다 새 서브프로세스. OpenHands: 모든 단계를 디스크에 JSON 이벤트로 저장, 같은 행동·결과가 4번 반복되면 중단(막힘 감지). Pi: 도구 4개(read, write, edit, bash), 시스템 프롬프트 1천 토큰 미만, 트리 구조 기록. OpenClaw: 30분마다 하트비트(NO_REPLY로 침묵 가능), Markdown 파일로 정체성, 매일 새벽 3시에 노트를 MEMORY.md로 옮기는 작업.'),
    R('Why durable orchestration and telemetry?', '왜 내구성 있는 오케스트레이션과 텔레메트리가 필요할까?',
      'Agents run long, so infrastructure fails underneath them. Temporal splits work into workflows and activities, stores execution history and retries flaky activities, so a crash resumes instead of restarting. Observability (MLFlow, LangSmith, LangFuse) records traces so you can find where a run went wrong.',
      '에이전트는 오래 돌기 때문에 그 밑의 인프라가 먼저 죽어요. Temporal은 일을 워크플로와 액티비티로 나누고 실행 기록을 저장하며 불안정한 액티비티를 재시도해서, 장애가 나도 처음부터가 아니라 이어서 돌아요. 관측 도구(MLFlow, LangSmith, LangFuse)는 트레이스를 남겨 어디서 틀어졌는지 찾게 해 줘요.'),
    R('Best practices from the lecture?', '강의가 제시한 모범 사례는?',
      'Keep it simple (maybe a workflow is enough; choose tools carefully). Make failures observable and recoverable (trace calls and state, set timeouts, retry limits and budgets). Ground decisions in your own domain eval, not a generic coding benchmark. Loop: Build → Run → Evaluate → Improve.',
      '단순하게(워크플로로 충분할 수도, 도구는 신중히). 실패를 보이게, 되돌릴 수 있게(호출·상태 추적, 타임아웃·재시도 한도·예산). 일반 코딩 벤치마크가 아니라 내 도메인 평가로 판단. 순환: 만들기 → 돌리기 → 평가 → 개선.')
  ],
  explain: T('Pick one harness (Pi or OpenHands) and explain how one of its design choices trades off success, cost, latency or user control.', '하네스 하나(Pi 또는 OpenHands)를 골라, 설계 선택 하나가 성공률·비용·지연·사용자 통제 중 무엇을 맞바꾸는지 설명해 보세요.'),
  trap: T('Picking a framework before deciding whether you need an agent at all. Abstractions also hide the failures you will need to debug.', '에이전트가 필요한지 정하기도 전에 프레임워크부터 고르는 것. 추상화는 나중에 디버깅해야 할 실패도 가려요.'),
  summary: T('Frameworks (DSPy, LangGraph) package common designs; harnesses (mini-SWE-agent, OpenHands, Pi, OpenClaw) show that tools, memory, context and execution are design choices; durable orchestration and telemetry separate building agents from engineering them.',
             '프레임워크(DSPy, LangGraph)는 흔한 설계를 포장하고, 하네스(mini-SWE-agent, OpenHands, Pi, OpenClaw)는 도구·메모리·컨텍스트·실행이 모두 설계 선택임을 보여 줘요. 내구성 있는 오케스트레이션과 텔레메트리가 "만드는 것"과 "공학하는 것"을 가릅니다.'),
  links: ['l06', 'l09', 'l13']
});

UNITS.push({
  id: 'l06', n: 6, date: '2026-10-12', module: 'system', kind: 'lecture', source: 'slides',
  video: 'JC_pLC5EX_w', slides: 'lecture06.pdf',
  title: T('Agent Design Patterns & Scaffolds', '에이전트 설계 패턴과 스캐폴드'),
  predict: [
    T('Name one task you would NOT build as an agent, and why.', '에이전트로 만들지 않을 과제 하나와 그 이유를 적어 보세요.'),
    T('For a coding agent, is it better to summarise old tool output or just hide it?', '코딩 에이전트라면 오래된 도구 출력을 요약하는 게 나을까요, 그냥 가리는 게 나을까요?')
  ],
  rows: [
    R('Five workflow patterns (Anthropic\'s taxonomy)?', '워크플로 패턴 5가지(Anthropic 분류)?',
      'Prompt chaining (smaller sequential steps, latency for accuracy). Routing (classify, then send to the right prompt or a cheaper model). Parallelization: sectioning (independent parts) or voting (same input, aggregate). Orchestrator-workers (one LLM splits and delegates). Evaluator-optimizer (generate, critique, iterate; needs clear feedback). Real systems compose them (STORM, Archon).',
      '프롬프트 체이닝(작은 순차 단계, 지연을 정확도와 교환). 라우팅(분류 후 맞는 프롬프트나 싼 모델로). 병렬화: 분할(독립 부분) 또는 투표(같은 입력 여러 번 후 집계). 오케스트레이터–워커(LLM 하나가 쪼개서 위임). 평가자–최적화자(생성, 비평, 반복, 명확한 피드백 필요). 실제 시스템은 이를 조합해요(STORM, Archon).'),
    R('Reasoning-and-acting patterns and their key insight?', '추론·행동 패턴과 각각의 핵심 통찰은?',
      'ReAct: reason before acting. Reflexion: reflection on <i>external</i> feedback becomes memory. CRITIC: give the verifier tools. CodeAct: code is a better action format than JSON (higher success, fewer turns). ReWOO and LLMCompiler: plan first, then execute, in parallel with replanning, pulling the agent back toward workflow-like structure.',
      'ReAct: 행동 전에 추론. Reflexion: <i>외부</i> 피드백에 대한 성찰을 메모리로. CRITIC: 검증자에게 도구를 줘라. CodeAct: 행동 형식은 JSON보다 코드가 낫다(성공률↑, 턴 수↓). ReWOO·LLMCompiler: 먼저 계획하고 실행(병렬 실행, 재계획), 에이전트를 워크플로 같은 구조로 되돌림.'),
    R('Two principles of context engineering?', '컨텍스트 엔지니어링의 두 원칙은?',
      '<b>Focus</b>: keep only what the current task needs (avoid bloat). <b>Continuity</b>: keep requirements, goals, constraints and progress, which in practice also means preserving the KV cache.',
      '<b>집중</b>: 지금 과제에 필요한 것만 남겨라(비대화 방지). <b>연속성</b>: 요구사항·목표·제약·진행 상황은 유지하라. 실무에선 KV 캐시 보존도 포함돼요.'),
    R('Five context-management patterns?', '컨텍스트 관리 패턴 5가지?',
      'Persistent event log (OpenHands: immutable record, rebuild the prompt each call). Memory offloading (MemGPT: move knowledge to files, prune context). Compaction (LLM summarises the past). Observation masking (truncate old tool outputs instead of summarising; good for coding). Context isolation (subagents get only what they need; progressive disclosure loads skill files when needed). They combine.',
      '지속 이벤트 로그(OpenHands: 불변 기록, 호출마다 프롬프트 재구성). 메모리 오프로딩(MemGPT: 지식을 파일로 옮기고 컨텍스트 정리). 압축(LLM이 과거 요약). 관측 마스킹(오래된 도구 출력을 요약 대신 잘라냄, 코딩에 유용). 컨텍스트 격리(서브에이전트엔 필요한 것만, 점진적 공개로 스킬 파일을 필요할 때 로드). 서로 조합돼요.'),
    R('What does the Pi case study teach?', 'Pi 사례 연구가 주는 교훈은?',
      'A minimal harness can be strong: read, bash, edit, write; a ReAct loop on JSON tool calls; tree-shaped context so you can branch back; event log → prompt, skill files, compaction. It deliberately lacks sub-agents, plan mode and permission checks, so treat it as always in auto mode with no safeguards.',
      '최소한의 하네스도 강할 수 있어요: read·bash·edit·write, JSON 도구 호출 위의 ReAct 루프, 이전 갈래로 돌아갈 수 있는 트리 컨텍스트, 이벤트 로그 → 프롬프트, 스킬 파일, 압축. 서브에이전트·계획 모드·권한 확인은 일부러 없어서, 안전장치 없는 상시 자동 모드로 봐야 해요.')
  ],
  explain: T('Design a support-ticket system that mixes a workflow (routing) with an agent step. Where does control flow live at each stage?', '라우팅 워크플로와 에이전트 단계를 섞은 상담 티켓 시스템을 설계해 보세요. 각 단계에서 제어 흐름은 어디에 있나요?'),
  trap: T('Asking an LLM to grade its own answer with no external signal. Self-reflection without feedback can make results worse.', '외부 신호 없이 LLM이 자기 답을 채점하게 하는 것. 피드백 없는 자기 성찰은 결과를 오히려 망칠 수 있어요.'),
  summary: T('Design patterns are a vocabulary: five workflow shapes, a handful of reason/act patterns, and five ways to keep context focused and continuous. Real systems combine them; Pi shows how far a minimal, bash-centric harness can go.',
             '설계 패턴은 어휘예요: 워크플로 모양 5가지, 몇 가지 추론·행동 패턴, 컨텍스트를 집중·연속되게 유지하는 방법 5가지. 실제 시스템은 이를 조합하고, Pi는 최소한의 bash 중심 하네스로 어디까지 갈 수 있는지 보여 줘요.'),
  links: ['l02', 'l05', 'l07', 'l08']
});

UNITS.push({
  id: 'l07', n: 7, date: '2026-10-14', module: 'system', kind: 'lecture', source: 'slides',
  video: 'qh5tP6PBZ6U', slides: 'lecture07.pdf',
  title: T('Agent Memory Architectures', '에이전트 메모리 아키텍처'),
  predict: [
    T('What is the difference between what a model "knows" and what an agent "remembers"?', '모델이 "아는 것"과 에이전트가 "기억하는 것"은 어떻게 다를까요?'),
    T('If an agent remembers everything forever, what goes wrong?', '에이전트가 모든 걸 영원히 기억하면 무엇이 문제일까요?')
  ],
  rows: [
    R('What breaks without memory, and what does memory buy?', '메모리가 없으면 무엇이 깨지고, 있으면 무엇을 얻나?',
      'Without it: lost procedure (reteach every time), lost knowledge (preferences vanish), lost progress (forgets goals mid-session). With it: personalisation, learning from experience, and statefulness (reopen yesterday\'s proposal and continue).',
      '없으면: 절차 손실(매번 다시 가르침), 지식 손실(선호가 사라짐), 진행 손실(세션 중 목표를 잊음). 있으면: 개인화, 경험에서 배우기, 상태 유지(어제 제안서를 열어 이어서 작업).'),
    R('CoALA\'s four memory types, and where each can live?', 'CoALA의 메모리 4종과 각각이 사는 곳은?',
      'Working (the context window), episodic (past trajectories, logs), semantic (facts about world and user, what people usually mean by "chatbot memory") and procedural (skills, how-to). Each can be <b>parametric</b> (in weights, updated by fine-tuning) or <b>context</b> (retrieved into the prompt).',
      '작업(컨텍스트 창), 일화(과거 궤적·로그), 의미(세상과 사용자에 대한 사실, 흔히 말하는 "챗봇 메모리"), 절차(기술, 하는 법). 각각 <b>파라미터</b>(가중치 안, 미세조정으로 갱신)나 <b>컨텍스트</b>(프롬프트로 검색해 넣음)에 둘 수 있어요.'),
    R('Three design questions for any memory system?', '모든 메모리 시스템의 세 가지 설계 질문은?',
      '<b>What</b> is stored (facts, procedures, progress)? <b>When</b> is it written or read (agent tool on demand, background worker, event-driven)? <b>How</b> is it stored: filesystem (agent manages files, grep/ls as tools), database (vector, SQLite, BM25) or knowledge graph (Zep)?',
      '<b>무엇을</b> 저장하나(사실, 절차, 진행)? <b>언제</b> 쓰고 읽나(필요할 때 에이전트 도구, 백그라운드 작업자, 이벤트 기반)? <b>어떻게</b> 저장하나: 파일 시스템(에이전트가 파일 관리, grep/ls가 도구), DB(벡터, SQLite, BM25), 지식 그래프(Zep)?'),
    R('Four recurring memory design patterns?', '반복해서 나오는 메모리 설계 패턴 4가지?',
      '1) Learn procedures from experience: Voyager\'s skill library, Agent Workflow Memory, skill files. 2) Tiered hierarchy: MemGPT gives the LLM tools to page its own memory, like an OS moving data between RAM and disk. 3) Reflective consolidation: Generative Agents turn observations into higher-level reflections. 4) Maintenance: sleep-time compute, A-Mem, Mem0\'s ADD / UPDATE / DELETE / NOOP.',
      '1) 경험에서 절차 학습: Voyager 스킬 라이브러리, Agent Workflow Memory, 스킬 파일. 2) 계층 구조: MemGPT는 LLM에게 자기 메모리를 페이징하는 도구를 줘요. OS가 RAM과 디스크 사이로 데이터를 옮기듯이요. 3) 성찰적 통합: Generative Agents는 관찰을 상위 성찰로 묶어요. 4) 유지 관리: sleep-time compute, A-Mem, Mem0의 ADD / UPDATE / DELETE / NOOP.'),
    R('How is memory evaluated, and what did benchmarks find?', '메모리는 어떻게 평가하고, 벤치마크는 무엇을 발견했나?',
      'Good evals are realistic, long-context, challenging and verifiable. LoCoMo: models sometimes retrieve the right memory but fail to use it. PersonaMem: preferences evolving over ~1M tokens. LongMemEval-v2: filesystem memory beat retrieval (partly a model advantage). MemoryArena: memory controllers were weakest, lots of headroom.',
      '좋은 평가는 현실적이고, 긴 문맥이며, 어렵고, 검증 가능해야 해요. LoCoMo: 맞는 기억을 꺼내도 못 쓰는 경우가 있었어요. PersonaMem: 약 100만 토큰에 걸쳐 바뀌는 선호. LongMemEval-v2: 파일 시스템 메모리가 검색보다 나았어요(일부는 모델 차이). MemoryArena: 메모리 컨트롤러가 가장 약해 개선 여지가 큼.'),
    R('Open problems?', '아직 풀리지 않은 문제는?',
      'What to remember or forget (future relevance is unknown when you write). Trust and privacy (poisoned procedural memories trigger dangerous behaviour; agents leak personal details). Using memory correctly (over-eager use causes over-personalisation, and users want different amounts).',
      '무엇을 기억하고 잊을지(쓸 때는 미래의 쓸모를 몰라요). 신뢰와 프라이버시(오염된 절차 기억이 위험한 행동을 유발, 개인 정보 유출). 기억을 올바르게 쓰기(과하게 쓰면 과잉 개인화, 사용자마다 원하는 정도가 다름).')
  ],
  explain: T('Map your own note-taking habits onto episodic, semantic and procedural memory. Which one do you neglect?', '내 메모 습관을 일화·의미·절차 기억에 대응시켜 보세요. 나는 어떤 걸 소홀히 하나요?'),
  trap: T('Assuming retrieval solves memory. LoCoMo shows a model can fetch the right memory and still not use it.', '검색만 되면 메모리가 해결된다고 믿는 것. LoCoMo는 맞는 기억을 꺼내고도 못 쓰는 모델을 보여 줘요.'),
  summary: T('Memory makes agents personal, stateful and able to learn. Classify it (working, episodic, semantic, procedural; parametric vs. context), design it (what, when, how) and evaluate it on realistic long tasks, while handling forgetting, privacy and over-use.',
             '메모리는 에이전트를 개인화하고, 상태를 유지하고, 배우게 해요. 분류하고(작업·일화·의미·절차, 파라미터 vs 컨텍스트), 설계하고(무엇·언제·어떻게), 현실적인 긴 과제로 평가하되, 망각·프라이버시·과잉 사용을 다뤄야 해요.'),
  links: ['l01', 'l06', 'l08', 'l17', 'l19']
});
