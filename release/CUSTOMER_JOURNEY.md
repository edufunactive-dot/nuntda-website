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
