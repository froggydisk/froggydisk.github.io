# 편집 및 검증 기록

기준일: 2026-10-09. 이 파일은 독자용 본문과 별도의 작업 기록이다. 뒤 장을 쓸 때 설정과 숫자를 여기서 맞춘다.

## 방침

- 독자: 인프라·ML 엔지니어
- 측정은 하지 않는다. 숫자는 공개 사양에서 계산하거나 출처가 있는 값만 쓴다. 출처는 그 숫자가 나오는 문장에 링크로 단다
- 코드와 실행 절차는 싣지 않는다 (book-chapter 스킬 §7과 같다). 계산식은 `text` 블록으로 둔다
- **전문가 문체로 쓴다 (2026-10-09 저자 지시).** 처음에 가상 회사(가람마켓) 장면으로 1부를 썼다가
  저자가 "이런 문체가 아니라 전문가 문체로 쓰는게 좋은데"라고 해서 다시 썼다. 현재형 설명문이고 장면·인물·
  화자 부사·감정어를 쓰지 않는다. `korean.md`의 번역투 목록은 그대로 걸고, 장면 전용 규칙(복선·시간축·
  장면 결어)은 걸지 않는다. `check-book.py`의 `NARRATIVE`에 넣지 않는다
- 기준 장비·모델은 H100 SXM 80GB 한 장 + Llama 3.1 8B Instruct(BF16)로 고정해 장끼리 숫자를 맞춘다.
  지연 목표 예시는 TTFT p99 1초 · TPOT p99 100ms이고, 본문에 예시라고 밝힌다

## 사양과 계산

| 값 | 출처 |
|---|---|
| 32층 · 어텐션 헤드 32 · KV 헤드 8 · 은닉 4,096 · MLP 14,336 · 어휘 128,256 · BF16 · 문맥 128k | [모델 카드](https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct), `config.json` |
| 메모리 80GB · 대역폭 3.35TB/s · BF16 1,979 TFLOPS(희소성 가정, 밀집은 절반인 약 989) | [H100 제품 페이지](https://www.nvidia.com/en-us/data-center/h100/) |
| GPU 사용률 = 샘플 구간 중 커널이 하나 이상 돌던 시간의 비율 | [NVML](https://docs.nvidia.com/deploy/nvml-api/structnvmlUtilization__t.html) |
| SM_ACTIVE · PIPE_TENSOR_ACTIVE · DRAM_ACTIVE 정의 | [DCGM 기능 개요](https://docs.nvidia.com/datacenter/dcgm/latest/user-guide/feature-overview.html) |
| TTFT · TPOT · 굿풋 | [DistServe](https://arxiv.org/abs/2401.09670) (OSDI 2024) |
| 프롬프트 계산은 연산 집약, 토큰 생성은 메모리 집약 | [Splitwise](https://arxiv.org/abs/2311.18677) |
| 반복 단위 스케줄링 | [Orca](https://www.usenix.org/conference/osdi22/presentation/yu) (OSDI 2022) — 2부에서 쓴다 |
| 연산 강도와 루프라인 | Williams·Waterman·Patterson, CACM 52(4), 2009. 본문 링크는 [기술 보고서판](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2008/EECS-2008-134.html) |
| 반복 단위 스케줄링·선택적 배치 | Orca (OSDI 2022) |
| 청크 프리필 | [SARATHI](https://arxiv.org/abs/2308.16369), [Sarathi-Serve](https://arxiv.org/abs/2403.02310) (OSDI 2024) |
| PagedAttention. 기존 시스템 KV 메모리 실사용 20.4~38.2%, 처리량 2~4배 | [vLLM 논문](https://arxiv.org/abs/2309.06180) (SOSP 2023). "60~80% 낭비"는 블로그 수치라 쓰지 않았다 |
| RadixAttention | [SGLang](https://arxiv.org/abs/2312.07104) (NeurIPS 2024) |
| 자동 프리픽스 캐시 해시 방식 | [vLLM 설계 문서](https://docs.vllm.ai/en/latest/design/prefix_caching/) |
| GQA | [Ainslie 등](https://arxiv.org/abs/2305.13245) (EMNLP 2023) |
| GPTQ · AWQ(중요 가중치 1%) · LLM.int8() · SmoothQuant | 2210.17323 (ICLR 2023) · 2306.00978 (MLSys 2024) · 2208.07339 (NeurIPS 2022) · 2211.10438 (ICML 2023) |
| FP8 E4M3 최대 448, E5M2 최대 57,344 | [FP8 Formats](https://arxiv.org/abs/2209.05433) |
| KIVI (키 채널별·값 토큰별, 2비트) | [2402.02750](https://arxiv.org/abs/2402.02750) (ICML 2024) |
| 투기적 디코딩 2~3배(T5-XXL), 2~2.5배(Chinchilla 70B), 기대 토큰 수 식 | [Leviathan 등](https://arxiv.org/abs/2211.17192) (ICML 2023), [Chen 등](https://arxiv.org/abs/2302.01318) |
| Medusa 2.2배+ / 2.3~3.6배, EAGLE 2.7~3.5배 | 2401.10774 · 2401.15077 (둘 다 ICML 2024) |
| FlashAttention 1·2·3, FA3 FP16 740 TFLOPS(75%), FA2 35% | 2205.14135 · 2307.08691 · 2407.08608 |
| 텐서 병렬(열→행 분할, 층당 올리듀스 2회), GPipe | 1909.08053 · 1811.06965 |
| H100 SXM NVLink 900GB/s | H100 제품 페이지. PCIe판은 현재 페이지에 없다 |
| Llama 3.1 70B: 80층 · 헤드 64 · KV 헤드 8 · 은닉 8,192 · MLP 28,672 → 약 705억, 141GB, KV 320KiB/토큰 | unsloth 미러 config.json |
| Mooncake (arXiv 제목과 FAST 2025 제목이 다르다) | [2407.00079](https://arxiv.org/abs/2407.00079) |
| 리틀의 법칙 | Operations Research 9(3), 1961, doi 10.1287/opre.9.3.383 |
| vLLM 설정·지표 이름 (`max_num_seqs`, `max_num_batched_tokens`, `gpu_memory_utilization`(2026-12 개편에서 기본값 서술 삭제, 아래 참조), `scheduling_policy`, `kv_cache_usage_perc`, `num_requests_waiting`) | engine_args · metrics 문서 (2026-10-09 확인) |

```text
파라미터  임베딩 525M + 출력층 525M + 층당 (어텐션 41.9M + MLP 176.2M) × 32 ≈ 80억 3천만
가중치    ≈ 16.06GB (BF16)
능선      989 TFLOPS ÷ 3.35TB/s ≈ 295 FLOP/바이트
디코드    배치 1 연산 강도 ≈ 1, 스텝 하한 ≈ 4.8ms, 단일 스트림 초당 약 200토큰, 연산기 0.3%
          배치 40 연산 강도 ≈ 40 (능선의 7분의 1, 연산기 열에 하나 남짓)
프리필    2,000토큰 ≈ 3.2 × 10¹³ FLOP ≈ 32ms (어텐션 제외 이상치), 디코드 스텝 예닐곱 번
KV 캐시   토큰당 2 × 32층 × 8헤드 × 128차원 × 2바이트 = 128KiB  (3부 1장에서 쓴다)
```

## 진행 상태

- 완료(2026-10): 18장 전부 초고. 2026-12-19 개편으로 23장(신규 6, 정적 배치 흡수 1) (처음 계획의 "19장"은 개수를 잘못 센 것) (2026-10-09). 1부는 장면 문체 → 전문가 문체로 다시 썼다
- 저자 평: "어색한 한국어들이 너무 많기는 한데 끝까지 써 보자" → 다음 단계는 책 전체 문장 교정
- 쉼표: 장별 ending_comma z가 +3을 넘는 장이 몇 개 남았다 (2~5). 긴 문장의 절 경계라 일괄 삭제하지 않았다
- 그림은 1부 문체가 확정된 뒤 넣는다. 후보: 프리필/디코드 타임라인, 루프라인 위의 두 점, 배치 크기에 따른 처리량·토큰 간격
- 표지: 2026-12-19에 새로 만들었다 (저자 허락). 신호 및 시스템 표지와 같은 틀(색 도형 3×2 타일)이고, 생성기는 저장소 밖 임시 폴더에 있었다

## 2026-12-19 개편

저자 승인 목차: 7부 23장. 부 순서 메모리↔배치 교체(디렉터리 접두사만 바꿔 URL 유지), 정적 배치 장을 연속 배치 장 첫 절로 합침
(`/books/llm-serving/batching/static-batching` → `astro.config.mjs`의 `BOOK_REDIRECTS`). 저자 지시: 번역투를 신호 및 시스템 책 수준으로 걷어낸다.

신규 장과 출처 (전부 원문 확인, 2026-12-19)

| 장 | 값 | 출처 |
|---|---|---|
| 우선순위와 공정성 | VTC, 가중치 입력 1 · 출력 2 | arXiv 2401.00588 (학회 표기는 미확인이라 본문에 안 씀) |
| | vLLM `scheduling_policy` fcfs(기본)/priority, 값이 작을수록 먼저 · V1 선점 기본 RECOMPUTE | engine_args · optimization 문서 |
| 여러 LoRA 어댑터 | LoRA 1만분의 1 · S-LoRA PEFT 대비 30배, vLLM 대비 4배 · Punica 12배, 토큰당 +2ms | 2106.09685 · 2311.03285 · 2310.18547 |
| | `max_loras` 1 · `max_lora_rank` 16 · `max_cpu_loras` None · 동적 로딩 API는 운영 비권장 | vLLM lora 문서 |
| | 랭크 16, 7개 행렬 → 4,190만 파라미터 ≈ 84MB | 계산 |
| 실행 오버헤드 | 커널 2.9μs, 동기 9.6μs, 연달아 3.8μs, 그래프 3.4μs, 그래프 생성 약 400μs | NVIDIA CUDA Graphs 블로그 |
| | 캡처 크기 [1,2,4]+8..248(8)+256..512(16) · 모드 PIECEWISE/FULL/FULL_DECODE_ONLY/FULL_AND_PIECEWISE(기본) | vLLM engine_args · cuda_graphs 설계 문서 |
| | V1 최대 1.7배 · SGLang CPU 오버헤드 최대 절반, 겹침 스케줄러 1.1배 | vllm.ai/blog/2025-01-27-v1-alpha-release · lmsys 2024-12-04 |
| | 층당 커널 약 10개는 어림셈이라 본문에 그렇게 밝힘 | — |
| 구조화 출력 | XGrammar 최대 100배 · Outlines FSM 색인 · vLLM `structured_outputs`(choice/regex/json/grammar), 백엔드 auto 기본 | 2411.15100 · 2307.09702 · structured_outputs 문서 |
| 긴 문맥과 KV 계층화 | DeepSeek-V2 KV 93.3% 감소·5.76배 · V3 kv_lora_rank 512 + rope 64, 61층 → 69KiB/토큰 | 2405.04434 · V3 config.json |
| | Mistral W=4096, 32k에서 8분의 1 · Gemma 3 로컬 5:글로벌 1, 윈도 1024, 60%→15% 미만 · gpt-oss 윈도 128 교대 | 2310.06825 · 2503.19786 · gpt-oss config |
| | H100 PCIe Gen5 128GB/s(양방향 합으로 보고 한 방향 64GB/s로 계산) · LMCache 2510.09665 최대 15배 · Mooncake 75% | NVIDIA · arXiv |
| | vLLM `kv_offloading_size`, 백엔드 native/lmcache, `swap_space` 제거 | vLLM main 소스·문서 |
| MoE와 전문가 병렬 | Qwen3-30B-A3B: 48층 · 은닉 2048 · 헤드 32 · KV 4 · 헤드 128 · 전문가 128/8 · 중간 768 · 어휘 151,936 · 305억/33억 | HF config · 모델 카드 |
| | → KV 96KiB/토큰, BF16 61GB, 배치1 하한 2.0ms, 전문가 전부 읽을 때 18ms | 계산 |
| | Mixtral 470억/130억 · gpt-oss-120b 1,170억/51억, 전문가 128/4, MXFP4 80GB 1장 · DeepSeek-V3 6,710억/370억, 256+1 | 2401.04088 · 모델 카드 · 2412.19437 |
| | V3 배치: 프리필 32장 EP32, 디코드 320장 EP320 · 토큰당 최대 4노드 | 2412.19437 §3.4 |
| | Llama 4 Maverick은 토큰당 전문가 수를 확인 못 해 표에서 뺐다 | — |
| 비용과 용량 계획 | 가격·처리량은 예시 값(시간당 3달러, 3,000토큰/s, API 0.6달러)이라고 본문에 밝힘 | — |
| | H200 141GB 4.8TB/s · L40S 48GB 864GB/s · B200은 DGX B200 합계 ÷ 8(약 180GB, 8TB/s)이라고 본문에 밝힘 | NVIDIA 제품 페이지 |

- `gpu_memory_utilization`: vLLM main(2026-12)은 기본값 None → 확장형 KV 캐시(CUDA 기본)면 1.0, 아니면 0.92 (`vllm/config/cache.py`).
  책의 KV 공간 55GB는 92%를 쓴다고 본 보수적 가정으로 유지하고, 본문에서 가정이라고 밝힌다. "기본값 0.92"라고 쓰지 않는다
- 블록 크기: vLLM v0.35.0 출발값 64토큰, `block_size` 미지정이면 어텐션 백엔드가 지원하는 크기로 고른다. 논문 기본 16은 논문 값으로만 쓴다
- 프리픽스 캐시: `enable_prefix_caching` 기본 True, 해시 기본 sha256 (`prefix_caching_hash_algo`)
- 선점: V1 기본 재계산, `swap_space` 제거 · 투기적 디코딩 `method`: draft_model/ngram/suffix/eagle/eagle3/mtp (Medusa는 논문 행으로만)

### 기존 장 보강 (2026-12-19, 장마다 약 2배)

- 가중치 양자화: 임베딩·출력층은 BF16으로 남으므로 FP8 9.1GB(2.7ms) · INT4 5.7GB(1.7ms). 예전 "8GB·4GB"는 틀렸다.
  RedHatAI FP8/INT4 카드(회복률 99.52% · 98.9%/96.1%, MuSR 83.2%), NVIDIA NVFP4 블로그
- 연속 배치: H100급(70GB 이상, A100 제외) API 서버 기본 `max_num_batched_tokens` 8,192 · `max_num_seqs` 1,024, 160GB 이상 16,384/1,024,
  그 밖 2,048/256 (`vllm/engine/arg_utils.py` main, 직접 확인). Orca 36.9배
- 청크 프리필: V1은 지원 모델에서 기본으로 켬, `long_prefill_token_threshold` 기본 0. Sarathi-Serve 2.6배·3.7배
- 블록 크기 `CacheConfig.DEFAULT_BLOCK_SIZE = 64` (main에서 직접 확인)
- 어텐션 커널: Flash-Decoding(최대 8배), FlashInfer 2501.01005 · 투기적 디코딩: EAGLE-3 2503.01840, DeepSeek-V3 MTP 85~90%·1.8배, Llama 3.2 1B 초안
- 분리 서빙: DistServe 7.4배/12.6배, Splitwise 2.35배/1.4배, ConnectX-7 400Gb/s, vLLM `kv_transfer_config`(NixlConnector·MooncakeConnector 권장)
- 대역폭 관례: 사양표의 NVLink 900GB/s · PCIe 128GB/s를 양방향 합으로 보고 한 방향 450 · 64GB/s로 계산한다고 본문에 밝힌다 (병렬·분리·긴 문맥 장 통일)
- 그림: SignalPlot 8장 (루프라인, 배치별 토큰 간격·처리량, 문맥별 동시 요청, 청크 스텝 하한, 기대 토큰 수, MoE 전문가 수, 가져오기 대 재계산, 가동률별 비용)

### 표지 (2026-12-19)

- 지금 표지: 노란 바탕 일러스트형. 저자가 실제 국내 신간 표지 12장(한빛·골든래빗·위키북스) 가운데 『클로드 부려먹기의 기술』(한빛)을 골랐고,
  같은 갈래로 그리되 캐릭터와 장면은 이 책 내용으로 새로 만들었다
- 장면: GPU 칩 캐릭터가 날아오는 "요청" 봉투를 "배치로 한 번에 받을게요!"라며 받고, 대답을 "네 / 알 / 겠 / 어요" 토큰 블록으로 하나씩 내보낸다.
  책상 위 KV 캐시·배치·양자화 블록, TTFT 초시계, "H100 · Llama / vLLM / 기준 계산" 배지, 아래 키워드 알약 다섯 개
- 질감: 물건마다 검은 그림자(SVG feOffset), 제목은 흰 외곽선 + 그림자(검은 글자엔 주황, 주황 글자엔 검정), 햇살 무늬와 망점 모서리
- 글꼴: Black Han Sans · Jua (구글 폰트, OFL). 저장소에 넣지 않았다 — 생성기 옆 `fonts/`에 받아 두고 돌린다
- 생성기: `books/llm-serving/gen_cover_toon.py` (HTML → 헤드리스 크롬 `--allow-file-access-from-files` 2배 캡처 → 1054×1492 webp)
- 거쳐 간 안: 도형 타일형("기존의 독특함을 잃었다") → 3D 컬러 렌더 → 판화풍 두 도수 → 굵은 글자형·빛 번짐형(모두 "별로"). 판화풍은
  실제 오라일리 표지와 비교해 보니 흰 바탕에 그림 하나라는 핵심을 놓치고 꽉 차 있었다
- 맺음말(2026-12-28): `99-epilogue.md` 「마치며」. 번호 없는 장이다. 책끼리 맺음말 제목이 같으면 `npm run check`의 duplicate-title에 걸리므로 책마다 다르게 붙인다 (정보 이론 「책을 마치며」, 생물정보학 「나가며」)
