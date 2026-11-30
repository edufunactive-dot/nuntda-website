# Customer journey — 눈트다

## Design hypothesis
호기심 → 자기 문제 인식 → 해결 가능성 → 직접 체험 → 성공 경험 → 신뢰 → 구매 가치 판단 → 구매 결정. 순서는 검증할 가설이며 모든 고객에게 강제하지 않는다. 구매 의도가 높은 고객의 직접 상품 이동을 유지한다.

## Content placement rules
- 첫 화면: 한 가지 핵심 차별점과 즉시 체험 경로. 긴 설명 금지.
- 문제 공감: 읽으면 알지만 말하기 어려운 경험. 과장된 원인 단정 금지.
- 원리와 시연: 그림과 영어 직접 연결, 짧은 실제 시연. 체험을 지연시키지 않는다.
- 체험: 기존 학습 엔진 보존. 실제 성공과 수동 완료를 구분하며 인식 실패를 학습 실패로 표현하지 않는다.
- 체험 이후: 실제 성공 경험에 맞는 다음 학습 안내, 후기와 커리큘럼, 상품 선택. 후기 원문 및 사용 권한 확인.
- 상품: 공식 조건과 가격 확인 전 임의 할인/혜택 금지. 구매 링크와 결제 완료 구분.

## Measurement plan (not implemented by this document)
landing_view, trial_start, trial_complete, product_view, course_outbound_72/85: existing local diagnostics; inspect definitions before production use. Add separately validated video engagement, trial success vs manual completion, and verified purchase only after consent, event contract and payment integration. Never equate outbound click with purchase. Compare randomized variants where traffic permits; measure trial start/landing, completion/start, product click/landing, verified purchase/landing, CPA and ROAS. Segment by device and campaign; check sample size, attribution and guardrails. No claim of measured conversion improvement without data.

## Release gates
Preserve main and existing trial scripts. Review actual rendered PC/mobile journey, test 21 existing regressions plus targeted changes, publish only successful source revision. Real device microphone, full audio, checkout and purchase tracking remain separate gates.

## Contextual media placement — owner direction
영상 수를 줄이는 것 자체가 목표가 아니다. 고객이 궁금해지는 시점에 적절한 분량의 증거를 제시한다. 모든 콘텐츠는 다음 구매 심리의 빌드업이어야 한다. 강제 시청 금지, 체험/상품 바로가기 유지.

| Customer question | Proposed asset | Initial editing hypothesis |
|---|---|---|
| 그림만 보고 영어를 한다고? | Hero visual / short demonstration | 5–10 seconds, optional, no forced autoplay audio |
| 일반인도 가능할까? | Existing street interview j-Dm4E1te44 | 15–30 seconds highlight; retain full video option |
| 어떻게 배우는가? | Existing representative lesson MP4 | 30–60 seconds, user-controlled |
| 나도 할 수 있을까? | Existing interactive trial | Immediate access, preserve engine |
| 긴 문장도 가능할까? | STEP4 lesson excerpt | 15–30 seconds after trial, optional; use matching original image/audio only |
| 믿을 만한가? | Adult review, education videos, Wadiz evidence | Contextual proof, optional full videos, no invented claims |
| 무엇을 구매하는가? | Curriculum, course cards, official terms | Clear comparison and direct enrollment |

Durations are hypotheses, not empirically proven optima. Do not add redundant videos solely to fill a slot. Compare actual engagement and verified purchase outcomes, including direct purchase paths. Do not treat manual completion as verified speech success. Preserve original media and existing scripts until targeted implementation and regression testing.

## V1.0 baseline freeze — owner approved direction
Fixed objective: verified purchase conversion and revenue, with adult learner usability and truthful evidence as guardrails. Fixed differentiation: image shadowing. Fixed journey: curiosity → problem relevance → possibility → contextual demonstration → optional immediate trial → realistic success/next-step expectation → proof → curriculum/value → purchase. This is a flexible journey, not mandatory navigation.

Change control: do not repeatedly redesign the baseline. Changes to core audience, value proposition, journey or approved offer require owner review. Tactical changes to copy, media duration, spacing and placement must identify the customer question, expected next action, evidence, regression impact and measurement plan. Prefer coherent batches over micro-commits. Preserve main, original media, existing trial scripts and verified preview. No new price, offer, production deployment or tracking transmission without applicable approval. Prioritize real mobile usability and verified checkout over cosmetic iteration.

Acceptance: no regression in existing 21 tests; actual rendered desktop/mobile review; distinguish speech success from manual completion; no fabricated testimonials or outcomes. Qualitative 90/100 is an internal target, not a measured conversion rate. Freeze design after acceptance; subsequent changes should be driven by observed issues or measured experiments.

## Integration boundary — owner directive 2026-11-30
Website completion and sales launch remain P0; existing customer journey V1.0 and design stay unchanged. Preserve Newcampus login, purchase and learning routes, existing trial and production site. Do not create a duplicate website member DB or entitlement system. Keep external login, checkout and entitlement boundaries replaceable; current implementation uses verified official links only. No invented Newcampus API, SSO, authentication or entitlement integration before official confirmation. Future Supabase common identity/data integration follows the canonical governance contract at https://github.com/edufunactive-dot/nuntda-works/blob/project-governance/governance/INTEGRATION_SPEC.md . Do not independently finalize schemas or APIs. No dependency on future common auth for current launch; avoid broad refactoring. No production changes or customer data migration under this directive.

## Visual persuasion acceptance — owner direction 2026-11-30
Keep V1.0 journey and functional boundaries. Each graphic must answer a customer question, show a real differentiator or substantiated proof, and support a clear next action. Benchmark visual craft against existing Nuntda Wadiz creative and leading Korean English education brands; do not copy their assets. Prefer actual textbook art, matching lesson imagery and authentic reviews over generic icons. Award artwork must not imply an official trophy or endorsement beyond verified award facts. Preserve readable HTML text, mobile contrast and loading performance. Review actual desktop/mobile renders before acceptance; no decorative filler or invented efficacy claims. Prioritize method comprehension, curriculum value, trust and purchase clarity. Judge against verified purchase metrics after launch, not subjective design scores alone.


## Premium V2 competitor benchmark (2026-11-30)
Owner direction: match the presentation quality of Yanadoo, SpeakingMax, Brain Study and Realclass while retaining Nuntda identity and the frozen V1.0 customer journey and rubric. No new scoring weights.
- https://www.yanadoo.co.kr/promotion-landing/tabPackage.html : before/after, staged progress, clear package details. Apply verified adult stories and explicit learning progression.
- https://www.speakingmax.com/ : motivation, course taxonomy, free level test. Apply real no-login speaking trial and clear course choice; do not promise rewards.
- https://brain-study.co.kr/wm/intro2.php : image association and translation-free speaking already marketed by competitor. Do not claim image learning is exclusive. Differentiate with Nuntda's numbered scene, ordered chunks, oral repetition and short-to-long progression demonstrated with actual content.
- https://classic.realclass.co.kr/ : content + teacher + practice presentation, contextual testimonials. Historical service reference, not evidence of current main site's visual quality.
These are observed messaging patterns, not measured causal conversion results. Current desktop/mobile visual comparison remains required. Preserve trial scripts, media, course links, main and production. Prioritize coherent visual batches over isolated cosmetic edits. No fabricated popularity, performance, price, urgency or app entitlement. Launch gate remains real-device trial and verified purchase path, approved commercial terms and actual conversion measurement.


## Data-driven revenue improvement — owner direction
Primary outcome: verified net sales and sustainable acquisition economics, not design score or clicks alone. Preserve V1.0 rubric and canonical governance integration contract. Current preview events are in-memory only, not durable analytics. Before launch validate consent-aware GA4/GTM/Meta instrumentation and UTM continuity to official checkout; distinguish course_outbound from checkout_start and verified purchase. Never synthesize purchase from a click. Use authoritative order ID for deduplication and reconcile paid orders/refunds with official records. Do not transmit speech, transcripts, personal details or credentials in analytics.
Measurement funnel: landing sessions → trial_start → trial_complete (recognition vs manual) → product_view → course_outbound → verified checkout_start where supported → paid purchase → refund-adjusted revenue. Also measure direct purchase paths without trial. Segment by campaign/creative/device and landing version; define denominators, attribution windows and missing-data rates. Track spend, CPA, net ROAS and contribution after variable costs. Maintain experiment register with hypothesis, baseline, primary metric, guardrails, sample requirement, decision and rollback. Avoid declaring winners from small samples or changing multiple variables without recording the batch. Weekly review after launch; daily anomaly checks. No automatic spend, price, production deployment or customer-data transmission without approval. Coordinate with existing ads and central governance tracks; no duplicate identity/order database.
