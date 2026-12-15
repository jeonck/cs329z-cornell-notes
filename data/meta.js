/* Modules, cross-lecture threads, fact-check and UI strings */
window.MODULES = [
  { id: 'found', color: 'var(--m-found)', title: T('Foundations', '기초'), desc: T('What agents are and the LLM limits they inherit.', '에이전트란 무엇이고, LLM에서 어떤 한계를 물려받는가.') },
  { id: 'system', color: 'var(--m-system)', title: T('Pillar 1 · System', '기둥 1 · 시스템'), desc: T('Building blocks: retrieval, tools, frameworks, patterns, memory, multi-agent, optimization.', '구성 요소: 검색, 도구, 프레임워크, 패턴, 메모리, 멀티 에이전트, 최적화.') },
  { id: 'data', color: 'var(--m-data)', title: T('Pillar 2 · Data', '기둥 2 · 데이터'), desc: T('Where agent data comes from and what is worth keeping.', '에이전트 데이터는 어디서 오고, 무엇을 남길 가치가 있나.') },
  { id: 'eval', color: 'var(--m-eval)', title: T('Pillar 3 · Evaluation', '기둥 3 · 평가'), desc: T('Benchmarks, verifiers, judges and trustworthy scores.', '벤치마크, 검증기, 판정자, 믿을 수 있는 점수.') },
  { id: 'emerging', color: 'var(--m-emerging)', title: T('Emerging topics', '떠오르는 주제'), desc: T('Safety, coding agents, proactive agents.', '안전, 코딩 에이전트, 능동형 에이전트.') },
  { id: 'view', color: 'var(--m-view)', title: T('Perspective', '관점'), desc: T('Fireside chat with Andrew Ng.', 'Andrew Ng 대담.') }
];

/* Threads that run across lectures: the "what connects to what" map */
window.THREADS = [
  { id: 'control', title: T('Who decides the next step?', '다음 단계는 누가 정하나?'),
    desc: T('Control flow in code (workflow) vs. in the model (agent), and the move back and forth.', '제어 흐름이 코드에 있나(워크플로) 모델에 있나(에이전트), 그리고 그 사이의 왕복.'),
    units: { l01: T('workflow vs. agent', '워크플로 vs 에이전트'), l05: T('DSPy/LangGraph put the designer in charge', 'DSPy/LangGraph로 설계자가 흐름을 쥠'), l06: T('plan-then-execute pulls agents back toward workflows', '계획 후 실행이 에이전트를 워크플로 쪽으로'), l08: T('orchestrator vs. swarm', '오케스트레이터 vs 스웜'), l18: T('Agentless vs. SWE-agent', 'Agentless vs SWE-agent') } },
  { id: 'context', title: T('Context is a scarce resource', '컨텍스트는 희소 자원'),
    desc: T('Bigger windows don\'t mean better attention: retrieve, compact, isolate.', '창이 커도 주의력이 좋아지진 않아요: 검색하고, 압축하고, 격리하라.'),
    units: { l02: T('context rot, KV cache', '컨텍스트 부패, KV 캐시'), l03: T('lost in the middle', '중간 망각'), l06: T('five context patterns', '컨텍스트 패턴 5가지'), l07: T('memory tiers (MemGPT)', '메모리 계층(MemGPT)'), l08: T('focused context per agent', '에이전트별 집중 컨텍스트') } },
  { id: 'verifier', title: T('Verifiers are the real teacher', '검증기가 진짜 선생'),
    desc: T('Whatever the reward checks is what the model learns, loopholes included.', '보상이 확인하는 것이 곧 모델이 배우는 것, 허점까지 포함해서.'),
    units: { l02: T('RLVR', 'RLVR'), l09: T('GRPO needs a reward', 'GRPO는 보상이 필요'), l10: T('verifier ↔ instruction alignment', '검증기 ↔ 지시문 정렬'), l11: T('reward hacking (sys.exit(0))', '보상 해킹(sys.exit(0))'), l12: T('audit how successes passed', '성공이 어떻게 통과했는지 감사'), l15: T('grader false positives/negatives', '채점기 거짓 양성·음성') } },
  { id: 'reliability', title: T('Reliability ≠ capability', '신뢰성 ≠ 능력'),
    desc: T('Succeeding once is not succeeding every time.', '한 번 성공은 매번 성공이 아니에요.'),
    units: { l01: T('errors compound', '오류 누적'), l04: T('pass^k in τ-bench', 'τ-bench의 pass^k'), l13: T('error bars and cost', '오차 막대와 비용'), l15: T('pass@k vs. pass^k', 'pass@k vs pass^k'), l17: T('false success reports', '거짓 성공 보고') } },
  { id: 'simple', title: T('Start simple, measure, then add', '단순하게 시작, 측정, 그다음 추가'),
    desc: T('Minimal baselines keep winning as models improve.', '모델이 좋아질수록 최소 기준선이 계속 이겨요.'),
    units: { l05: T('keep it simple', '단순하게'), l06: T('Pi: four tools', 'Pi: 도구 4개'), l08: T('single-agent baseline first', '단일 에이전트 기준선 먼저'), l14: T('fast prototypes first', '빠른 프로토타입 먼저'), l18: T('mini-SWE-agent ~100 lines', 'mini-SWE-agent 약 100줄') } },
  { id: 'untrusted', title: T('Everything an agent reads is untrusted', '에이전트가 읽는 건 전부 믿을 수 없다'),
    desc: T('Retrieved text, tool output and memory can all steer the agent.', '검색 결과, 도구 출력, 메모리 모두 에이전트를 조종할 수 있어요.'),
    units: { l03: T('injection via retrieved text', '검색 글 속 인젝션'), l04: T('tool results as a channel', '도구 결과라는 경로'), l07: T('poisoned memory', '오염된 메모리'), l17: T('CaMeL, Dual LLM', 'CaMeL, Dual LLM'), l19: T('isolation of untrusted content', '믿을 수 없는 내용 격리') } },
  { id: 'evals', title: T('Evals drive everything', '평가가 모든 것을 이끈다'),
    desc: T('You can only improve what you can measure honestly.', '정직하게 잴 수 있는 것만 개선할 수 있어요.'),
    units: { l05: T('Build → Run → Evaluate → Improve', '만들기 → 돌리기 → 평가 → 개선'), l09: T('the metric is what you control', '통제할 건 지표'), l10: T('evals as source of truth', '진실의 원천인 평가'), l13: T('seven properties', '7가지 속성'), l14: T('error analysis separates teams', '오류 분석이 팀을 가름'), l16: T('benchmark lifecycle', '벤치마크 생애 주기'), l18: T('eval–agent co-evolution', '평가–에이전트 공진화') } }
];

window.FACTCHECK = {
  checked: '2026-12-15',
  claims: [
    { status: 'ok',
      claim: T('Full course released free', '수업 전체 무료 공개'),
      finding: T('Lecture videos and slide PDFs are linked publicly from cs329z.stanford.edu, and both assignment repos are public under the MIT license. Not public: Ed discussion, quizzes and the Dec 9 final demo day (no video listed).',
                 '강의 영상과 슬라이드 PDF는 cs329z.stanford.edu에서 공개 링크로 제공되고, 과제 저장소 두 개도 MIT 라이선스로 공개돼 있어요. 공개되지 않은 것: Ed 토론, 퀴즈, 12월 9일 최종 데모 데이(영상 없음).') },
    { status: 'ok',
      claim: T('19 lecture videos', '강의 영상 19편'),
      finding: T('The schedule lists 19 sessions with a video link each. That count includes 16 regular lectures, two guest lectures (Terminal-Bench, SWE-bench) and the Andrew Ng fireside chat.',
                 '일정표에 영상 링크가 달린 회차가 19개 있어요. 정규 강의 16개, 게스트 강의 2개(Terminal-Bench, SWE-bench), Andrew Ng 대담 1개를 합친 숫자예요.') },
    { status: 'partial',
      claim: T('Slides included', '슬라이드 포함'),
      finding: T('17 slide decks are posted. The Andrew Ng chat (session 14) and the SWE-bench guest lecture (session 16) have no slides.',
                 '슬라이드는 17개가 올라와 있어요. Andrew Ng 대담(14회)과 SWE-bench 게스트 강의(16회)는 슬라이드가 없어요.') },
    { status: 'partial',
      claim: T('Assignment code included', '과제 코드까지 포함'),
      finding: T('Two assignment repos are public (HW1: an email assistant pipeline + agent harness; HW2: building an evaluation task in Harbor format). They are starter code with stubs and handout PDFs, not solutions. The Stanford Bulletin describes three homework assignments; the course site lists two.',
                 '과제 저장소 두 개가 공개돼 있어요(HW1: 이메일 비서 파이프라인 + 에이전트 하네스, HW2: Harbor 형식 평가 과제 만들기). 정답이 아니라 빈칸이 있는 스타터 코드와 안내 PDF예요. 스탠퍼드 Bulletin은 과제 3개라고 하지만 강의 사이트엔 2개만 있어요.') },
    { status: 'ok',
      claim: T('Includes an Andrew Ng conversation', 'Andrew Ng 대담 포함'),
      finding: T('Session 14 (Nov 9, 2026) is a fireside chat with Andrew Ng hosted by Diyi Yang, with a video link on the course site.',
                 '14회(2026년 11월 9일)가 Diyi Yang이 진행한 Andrew Ng 대담이고, 강의 사이트에 영상 링크가 있어요.') },
    { status: 'partial',
      claim: T('"Fall 2026 semester"', '"2026년 가을 학기"'),
      finding: T('Correct period, small wording note: Stanford runs on quarters, so this is the Autumn 2026 quarter (Sep 23 – Dec 11).',
                 '시기는 맞고 표현만 조금 달라요. 스탠퍼드는 쿼터제라 정확히는 2026 가을 쿼터(9월 23일 ~ 12월 11일)예요.') }
  ],
  sources: [
    { label: 'CS329Z course site (schedule, slides, videos)', url: 'https://cs329z.stanford.edu/' },
    { label: 'Stanford Bulletin: CS 329Z', url: 'https://bulletin.stanford.edu/course/cs-329z' },
    { label: 'Assignment 1 repo (MIT)', url: 'https://github.com/cs329z/assignment1-harness' },
    { label: 'Assignment 2 repo (MIT)', url: 'https://github.com/cs329z/assignment2-harness' },
    { label: 'Third-party summary of the Andrew Ng chat (Summify)', url: 'https://summify.io/discover/andrew-ng-on-building-ai-agents-stanford-cs329z-fireside-cha-aDHf1r' }
  ]
};

window.UI = {
  siteTitle: T('CS329Z Engineering AI Agents — Metacognitive Cornell Notes', 'CS329Z 에이전트 공학 — 메타인지 코넬 노트'),
  siteSub: T('Stanford, Autumn 2026 · Diyi Yang, Michael Ryan, John Yang · 19 sessions reinterpreted as Cornell notes you can test yourself on.', '스탠퍼드 2026 가을 · Diyi Yang, Michael Ryan, John Yang · 19회 강의를 스스로 시험해 볼 수 있는 코넬 노트로 재해석했어요.'),
  howTitle: T('How to use this page: Plan → Monitor → Evaluate', '이 페이지 쓰는 법: 계획 → 점검 → 평가'),
  how: [
    T('<b>Plan (before watching).</b> Answer the prediction questions in one line each. A wrong guess you wrote down teaches more than a right answer you only read.', '<b>계획(보기 전).</b> 예측 질문에 한 줄씩 답하세요. 적어 둔 틀린 추측이 읽기만 한 정답보다 더 많이 가르쳐 줘요.'),
    T('<b>Monitor (while studying).</b> Turn on <i>Cover notes</i>, read each cue, answer out loud, then reveal. Write the self-explanation before you peek at the summary.', '<b>점검(공부 중).</b> <i>노트 가리기</i>를 켜고, 단서를 읽고, 소리 내어 답한 뒤 펼쳐 보세요. 요약을 보기 전에 자기 설명부터 쓰세요.'),
    T('<b>Evaluate (after).</b> Rate each cue: Know / Unsure / Don\'t know. Compare your prediction with what you learned. Your review queue collects every Unsure and Don\'t-know cue.', '<b>평가(공부 후).</b> 단서마다 앎 / 애매 / 모름을 표시하세요. 내 예측과 배운 내용을 비교하세요. 복습 대기열에 애매·모름 단서가 모여요.')
  ],
  saved: T('Progress is saved only in this browser (localStorage).', '진행 상황은 이 브라우저에만 저장돼요(localStorage).'),
  dashboard: T('My progress', '내 진행 상황'),
  know: T('Know', '앎'), unsure: T('Unsure', '애매'), dont: T('Don\'t know', '모름'), unrated: T('Unrated', '미평가'),
  reviewQueue: T('Review queue', '복습 대기열'),
  reviewEmpty: T('Nothing here yet. Rate cues as Unsure or Don\'t know and they will appear here.', '아직 비어 있어요. 단서를 애매나 모름으로 표시하면 여기에 모여요.'),
  mapTitle: T('What connects to what', '무엇이 무엇과 이어지나'),
  mapSub: T('Seven ideas that run across the course. Each dot is a lecture where the idea shows up; hover or tap for the link. Before you open the notes, try to say how each dot relates to the thread.', '강의 전체를 관통하는 일곱 가지 아이디어예요. 점은 그 아이디어가 등장하는 강의이고, 마우스를 올리거나 누르면 연결 고리가 보여요. 노트를 열기 전에 각 점이 줄기와 어떻게 이어지는지 먼저 말해 보세요.'),
  factTitle: T('Fact-check: the announcement vs. the sources', '사실 확인: 소개 글 vs 원자료'),
  factSub: T('The notes were built from the course\'s own pages, checked on', '노트는 강의 자체 페이지를 바탕으로 만들었고, 확인 날짜는'),
  ok: T('Matches', '일치'), partial: T('Partly', '일부 다름'),
  sources: T('Sources', '출처'),
  coverOn: T('Cover notes', '노트 가리기'), coverHint: T('Tap a hidden note to reveal it.', '가려진 노트를 누르면 보여요.'),
  before: T('Before you watch: predict', '보기 전에: 예측'),
  predictPh: T('Your guess, one line…', '내 추측 한 줄…'),
  afterCheck: T('After watching, was your prediction…', '보고 나서, 내 예측은…'),
  right: T('Right', '맞음'), partly: T('Partly', '절반'), wrong: T('Wrong', '틀림'),
  cue: T('Cue', '단서'), notes: T('Notes', '노트'),
  explain: T('Self-explain', '자기 설명'), explainPh: T('Explain it in your own words before reading the summary…', '요약을 읽기 전에 내 말로 설명해 보세요…'),
  trap: T('Common trap', '흔한 함정'),
  summary: T('Summary', '요약'), mySummary: T('Write your own summary first', '내 요약을 먼저 써 보세요'),
  showSummary: T('Compare with reference summary', '참고 요약과 비교하기'), hideSummary: T('Hide reference summary', '참고 요약 숨기기'),
  connects: T('Connects to', '이어지는 강의'),
  watch: T('Video', '영상'), slides: T('Slides', '슬라이드'), noSlides: T('No slides posted', '슬라이드 없음'),
  srcSlides: T('From slides', '슬라이드 기반'), srcSecondary: T('Third-party summary', '제3자 요약 기반'), srcDerived: T('Built from other lectures', '다른 강의에서 재구성'),
  guest: T('Guest lecture', '게스트 강의'), chat: T('Fireside chat', '대담'),
  export: T('Export progress', '진행 상황 내보내기'), import: T('Import', '가져오기'), reset: T('Reset', '초기화'),
  resetConfirm: T('Erase all saved predictions, ratings and notes in this browser?', '이 브라우저에 저장한 예측, 평가, 메모를 모두 지울까요?'),
  toc: T('Lectures', '강의 목록'),
  footer: T('Unofficial study notes by CK, reinterpreted from the public CS329Z materials. Slides and videos belong to Stanford and the instructors; follow the links for the originals. Numbers come from the slides unless marked "my example".', 'CK의 비공식 학습 노트로, 공개된 CS329Z 자료를 재해석했어요. 슬라이드와 영상의 권리는 스탠퍼드와 강사진에게 있으니 원본은 링크를 따라가 주세요. "제 예시"라고 표시한 것 외의 숫자는 슬라이드에서 가져왔어요.'),
  lecture: T('Lecture', '강의'), session: T('Session', '회차'),
  rated: T('rated', '평가함')
};
