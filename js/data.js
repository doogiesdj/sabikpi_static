// 자동 생성 파일: scripts/build_data.py 로 다시 만든다. 직접 고치지 않는다.
window.BK_DATA = {
 "kpi": [
  {
   "kpi_id": "P1",
   "domain": "인구·정주",
   "name": "주민등록인구",
   "unit": "명",
   "direction": "up",
   "actual_2025": 58377,
   "target_2025": 58717,
   "target_2030": 58231,
   "source": "행정안전부 주민등록 인구통계(연령별 인구현황 12월 말)",
   "definition": "연말 기준 부여군 주민등록 인구",
   "rationale": "인구감소지역 지정 — 감소 속도 완화가 최우선 과제",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://jumin.mois.go.kr/ageStatMonth.do",
   "real_note": "2025년 12월 말 주민등록 인구"
  },
  {
   "kpi_id": "P2",
   "domain": "인구·정주",
   "name": "귀농·귀촌 인구",
   "unit": "명/년",
   "direction": "up",
   "actual_2025": 1339,
   "target_2025": 1279,
   "target_2030": 1655,
   "source": "충청남도 귀농귀촌 현황(공공데이터포털·충청남도농업기술원)",
   "definition": "해당 연도 부여군으로 전입한 귀농·귀촌인",
   "rationale": "대도시권(세종·대전) 접근성을 살린 유입 전략의 성과",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://www.data.go.kr/data/15032210/fileData.do",
   "real_note": "귀농인 112명 + 귀촌인 1227명"
  },
  {
   "kpi_id": "P3",
   "domain": "인구·정주",
   "name": "합계출산율",
   "unit": "명",
   "direction": "up",
   "actual_2025": 0.61,
   "target_2025": 0.66,
   "target_2030": 0.73,
   "source": "DataKorea(통계청 인구동향조사 인용)",
   "definition": "여성 1명이 평생 낳을 것으로 예상되는 평균 출생아 수",
   "rationale": "출산·양육 지원 정책의 최종 결과 지표",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://www.datakorea.io/profile/region/44760",
   "real_note": "2025년 값은 DataKorea·2021~2024년은 충청남도 출산·보육현황. KOSIS 시군구 합계출산율로 교차 확인 필요"
  },
  {
   "kpi_id": "P4",
   "domain": "인구·정주",
   "name": "청년(19~39세) 인구 비중",
   "unit": "%",
   "direction": "up",
   "actual_2025": 12.1,
   "target_2025": 12.6,
   "target_2030": 13,
   "source": "행정안전부 주민등록 인구통계(연령별 인구현황 12월 말)",
   "definition": "전체 인구 중 19~39세 인구 비율",
   "rationale": "청년 유출이 고령화를 가속 — 청년 정착 정책 점검",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://jumin.mois.go.kr/ageStatMonth.do",
   "real_note": "10세 단위 자료라 19~39세 대신 20~39세로 계산(7083명 ÷ 58377명)"
  },
  {
   "kpi_id": "P5",
   "domain": "인구·정주",
   "name": "월평균 생활인구",
   "unit": "만명",
   "direction": "up",
   "actual_2025": 29.4,
   "target_2025": 27.5,
   "target_2030": 35.9,
   "source": "국가데이터처 시군구별 생활인구(행정안전부 공동·실험적통계)",
   "definition": "등록인구 + 월 1회 3시간 이상 머문 체류인구",
   "rationale": "관광객 많은 부여의 실질 인구 규모를 보여주는 지표",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://data.mods.go.kr/nowcast/popul_living_gender.do?initId=30",
   "real_note": "2025년 1~12월 월평균 293511명. 2025년 7월~2026년 6월 평균은 300366명·2026년 상반기 평균은 288478명"
  },
  {
   "kpi_id": "T1",
   "domain": "관광·역사문화",
   "name": "연간 관광객 수",
   "unit": "만명",
   "direction": "up",
   "actual_2025": 1141.9,
   "target_2025": 1084,
   "target_2030": 1459,
   "source": "한국관광데이터랩 지역별 관광현황(방문자 수·연인원·외지인)",
   "definition": "주요 관광지점 입장객 및 이동통신 기반 방문객",
   "rationale": "백제역사유적지구(유네스코 세계유산) 보유 — 핵심 성장 동력",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://datalab.visitkorea.or.kr/datalab/portal/loc/getAreaDataForm.do",
   "real_note": "이동통신 기반 외지인 방문자 11419345명(연인원). 주요관광지점 입장객(2025년 365.3만명)과는 집계 방식이 다름"
  },
  {
   "kpi_id": "T2",
   "domain": "관광·역사문화",
   "name": "숙박(체류형) 관광객 비율",
   "unit": "%",
   "direction": "up",
   "actual_2025": 11.4,
   "target_2025": 13.3,
   "target_2030": 18.2,
   "source": "한국관광데이터랩 지역별 관광현황(숙박 방문자 비율·외지인)",
   "definition": "전체 관광객 중 1박 이상 머문 관광객 비율",
   "rationale": "당일치기 위주 관광을 체류형으로 바꿔 지역소비 확대",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://datalab.visitkorea.or.kr/datalab/portal/loc/getAreaDataForm.do",
   "real_note": "연간 외지인 방문자 9621753명 중 숙박 방문자 비율(평균 숙박일 2.64일)"
  },
  {
   "kpi_id": "T3",
   "domain": "관광·역사문화",
   "name": "관광객 1인당 지출액",
   "unit": "원",
   "direction": "up",
   "actual_2025": 17316,
   "target_2025": 17991,
   "target_2030": 22488,
   "source": "한국관광데이터랩 지역별 관광현황(관광소비·방문자 수·외지인)",
   "definition": "외지인 관광소비액(카드) ÷ 외지인 방문자 수(연인원)",
   "rationale": "방문객 수보다 지역에 남는 돈이 중요",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://datalab.visitkorea.or.kr/datalab/portal/loc/getAreaDataForm.do",
   "real_note": "외지인 관광소비 1,977억원(카드) ÷ 외지인 방문자 11,419,345명(연인원)"
  },
  {
   "kpi_id": "T4",
   "domain": "관광·역사문화",
   "name": "백제문화제 방문객",
   "unit": "만명",
   "direction": "up",
   "actual_2025": 95,
   "target_2025": 88,
   "target_2030": 106,
   "source": "부여군 발표(뉴시스 2025-10-13 보도)",
   "definition": "백제문화제 기간 중 행사장 방문객",
   "rationale": "부여·공주 공동 개최 대표 축제의 집객력",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://mobile.newsis.com/view/NISX20251013_0003360030",
   "real_note": "제71회 백제문화제 관람객 잠정 집계. 2026년 제72회는 71만명(추정치)"
  },
  {
   "kpi_id": "T5",
   "domain": "관광·역사문화",
   "name": "충남 관광여행 만족도",
   "unit": "점",
   "direction": "up",
   "actual_2025": 80.3,
   "target_2025": 82.1,
   "target_2030": 85,
   "source": "2025 국민여행조사 보고서 분석편 표 2-2-93",
   "definition": "국민여행조사 여행지별 관광여행 전반적 만족도(충남, 100점 환산)",
   "rationale": "재방문·추천으로 이어지는 관광 품질 지표. 부여군 단위 통계가 없어 충남 값으로 본다",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://datalab.visitkorea.or.kr/site/portal/ex/bbs/View.do?cbIdx=1127&bcIdx=310925",
   "real_note": "여행지별 전반적 만족도-관광여행 표의 충남 전체 값(100점 환산). 부여군 단위 값 없음"
  },
  {
   "kpi_id": "A1",
   "domain": "농업·농촌",
   "name": "농가 평균소득",
   "unit": "만원",
   "direction": "up",
   "actual_2025": 5045,
   "target_2025": 5065,
   "target_2030": 6078,
   "source": "통계청 2025년 농가경제조사(충청남도 인용)",
   "definition": "농가 1호당 연간 농업·농외·이전소득 합계",
   "rationale": "농업 종사 비중이 높은 군 경제의 기반",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://www.chungnam.go.kr/governor/bbs/B0000092/view.do?nttId=2187669&menuNo=600009",
   "real_note": "부여군 단위 통계가 없어 충청남도 평균값"
  },
  {
   "kpi_id": "A2",
   "domain": "농업·농촌",
   "name": "굿뜨래 브랜드 매출",
   "unit": "억원",
   "direction": "up",
   "actual_2025": 3403,
   "target_2025": 3219,
   "target_2030": 4024,
   "source": "부여군 발표(농수축산신문 2025-04-02 보도)",
   "definition": "굿뜨래 공동브랜드 인증 농산물 판매액",
   "rationale": "부여 대표 농산물 브랜드의 시장 경쟁력",
   "is_real": true,
   "data_year": 2024,
   "source_url": "https://www.aflnews.co.kr/news/articleView.html?idxno=292749",
   "real_note": "브랜드 20주년 '현재 연간 매출'로 보도돼 기준 연도가 기사에 없음. 2025년 4월 보도라 2024년 값으로 둠"
  },
  {
   "kpi_id": "A3",
   "domain": "농업·농촌",
   "name": "스마트팜 보급 면적",
   "unit": "ha",
   "direction": "up",
   "actual_2025": 90.3,
   "target_2025": 99.5,
   "target_2030": 191,
   "source": "부여군 발표(KBS 대전 2023-07-05 보도)",
   "definition": "ICT 융복합 스마트팜 온실(시설원예) 면적",
   "rationale": "고령화·인력난 대응을 위한 생산성 혁신",
   "is_real": true,
   "data_year": 2023,
   "source_url": "https://news.kbs.co.kr/news/view.do?ncd=7716432",
   "real_note": "충남 스마트팜 면적의 40%. 기준 시점은 보도에 없어 보도 연도로 둠. 언론 보도 1건(2025-05 KBS는 충남의 43%라고만 보도)"
  },
  {
   "kpi_id": "A4",
   "domain": "농업·농촌",
   "name": "청년농업인 영농정착 지원 인원",
   "unit": "명/년",
   "direction": "up",
   "actual_2025": 56,
   "target_2025": 59,
   "target_2030": 82,
   "source": "부여군 발표(충청신문 2025-01-18 보도)",
   "definition": "해마다 청년농업인 영농정착 지원사업으로 새로 지원한 인원(만 18세 이상 40세 미만)",
   "rationale": "농업 승계와 농촌 공동체 유지의 열쇠. 40세 미만 경영주 수는 시군 단위로 공개되지 않아 정착 지원 인원으로 본다",
   "is_real": true,
   "data_year": 2024,
   "source_url": "https://www.dailycc.net/news/articleView.html?idxno=822241",
   "real_note": "해당 연도 청년농업인 영농정착 지원사업 선정 인원. 2020~2024년 누적 153명(2020년 14명)"
  },
  {
   "kpi_id": "A5",
   "domain": "농업·농촌",
   "name": "충남 학교급식 지역산 공급률",
   "unit": "%",
   "direction": "up",
   "actual_2025": 68.2,
   "target_2025": 70.6,
   "target_2030": 82.3,
   "source": "충청남도 '2026년 11월 공공급식 식재료 공급실적 분석'(투데이충남 2026-12-04 보도)",
   "definition": "학교(공공)급식지원센터가 공급한 농·축·수산물 중 지역산 비율(충남 평균)",
   "rationale": "지역 내 선순환 먹거리 체계 구축. 부여군 단위 값이 공개되지 않아 충남 평균으로 본다",
   "is_real": true,
   "data_year": 2026,
   "source_url": "https://www.todaychungnam.net/news/articleView.html?idxno=482249",
   "real_note": "2026년 3~11월 학교급식 농·축·수산물 중 지역산 비율의 도 평균(연간 확정 아님). 1위 예산군 77.9%. 부여군 값은 공개되지 않음"
  },
  {
   "kpi_id": "E1",
   "domain": "경제·일자리·재정",
   "name": "고용률(15~64세)",
   "unit": "%",
   "direction": "up",
   "actual_2025": 75.2,
   "target_2025": 74.6,
   "target_2030": 76.7,
   "source": "통계청 지역별고용조사(충청남도 고용통계)",
   "definition": "15~64세 인구 중 취업자 비율",
   "rationale": "지역 일자리 정책의 종합 성과",
   "is_real": true,
   "data_year": 2026,
   "source_url": "https://www.chungnam.go.kr/cnportal/main/contents.do?menuNo=500262",
   "real_note": "2026년 상반기 값(연간 아님). 표본조사라 시군 값의 오차가 큼"
  },
  {
   "kpi_id": "E2",
   "domain": "경제·일자리·재정",
   "name": "굿뜨래페이 일평균 사용액",
   "unit": "억원",
   "direction": "up",
   "actual_2025": 4.41,
   "target_2025": 4.6,
   "target_2030": 5.7,
   "source": "부여군 발표(투데이충남 2026-10-13 보도)",
   "definition": "지역사랑상품권(굿뜨래페이) 하루 평균 사용액(7월 1일~10월 11일 기준)",
   "rationale": "소상공인 매출과 역외 유출 방지 효과. 연간 결제액이 공개되지 않아 부여군이 발표한 같은 기간 일평균으로 본다",
   "is_real": true,
   "data_year": 2026,
   "source_url": "https://www.todaychungnam.net/news/articleView.html?idxno=477470",
   "real_note": "7월 1일~10월 11일 누적 454.7억원(103일). 백제문화제 9일간은 44.36억원(일평균 4.93억). 연간 값 아님"
  },
  {
   "kpi_id": "E3",
   "domain": "경제·일자리·재정",
   "name": "사업체 종사자 수",
   "unit": "명",
   "direction": "up",
   "actual_2025": 15396,
   "target_2025": 15499,
   "target_2030": 16533,
   "source": "DataKorea(고용노동부 사업체노동실태현황 인용)",
   "definition": "부여군 소재 사업체 종사자 합계",
   "rationale": "고용 기반의 규모 변화",
   "is_real": true,
   "data_year": 2024,
   "source_url": "https://www.datakorea.io/profile/region/44760",
   "real_note": "전국사업체조사 기반 사업체노동실태현황 종사자수. 전국 군 평균 17126명"
  },
  {
   "kpi_id": "E4",
   "domain": "경제·일자리·재정",
   "name": "산업단지 분양률",
   "unit": "%",
   "direction": "up",
   "actual_2025": 100,
   "target_2025": 100,
   "target_2030": 100,
   "source": "부여군청 산업(농공)단지현황",
   "definition": "조성된 산업단지 면적 중 분양 완료 비율",
   "rationale": "기업 유치와 일자리 창출의 선행 지표",
   "is_real": true,
   "data_year": 2024,
   "source_url": "https://www.buyeo.go.kr/kor/sub04_03_04.do",
   "real_note": "2024.1.1 기준 농공단지 6곳 분양면적이 산업시설 면적과 같음(분양 완료). 조성 중인 부여일반산업단지(2028 준공 목표)는 제외"
  },
  {
   "kpi_id": "E5",
   "domain": "경제·일자리·재정",
   "name": "재정자립도",
   "unit": "%",
   "direction": "up",
   "actual_2025": 10,
   "target_2025": 10.6,
   "target_2030": 12.5,
   "source": "충청남도 재정정보공개(행정안전부 재정공시)",
   "definition": "일반회계 세입 중 자체수입 비율",
   "rationale": "자주재원 확충 — 소멸 대응 재정 여력",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://www.chungnam.go.kr/finance/main/contents.do?menuNo=2300149",
   "real_note": "당초예산 기준(세입과목 개편 후)"
  },
  {
   "kpi_id": "W1",
   "domain": "복지·보건",
   "name": "노인일자리 참여자",
   "unit": "명",
   "direction": "up",
   "actual_2025": 4953,
   "target_2025": 4779,
   "target_2030": 5793,
   "source": "충남노인일자리통합지원센터 게재 기사(투데이충남 2024-10-14)",
   "definition": "노인일자리 및 사회활동 지원사업 참여 인원",
   "rationale": "고령인구 비율 높은 지역의 소득·건강 보장",
   "is_real": true,
   "data_year": 2024,
   "source_url": "https://cnsj.or.kr/_NBoard/board.php?bo_table=events&wr_id=54",
   "real_note": "2024년 10월 기준 운영 인원(연말 확정 실적 아님)"
  },
  {
   "kpi_id": "W2",
   "domain": "복지·보건",
   "name": "통합돌봄 서비스 제공 가구(누적)",
   "unit": "가구",
   "direction": "up",
   "actual_2025": 86,
   "target_2025": 82.7,
   "target_2030": 138,
   "source": "부여군 발표(아주경제 2026-06-01 보도)",
   "definition": "통합돌봄 체계로 맞춤형 서비스를 제공한 가구 수(누적)",
   "rationale": "살던 곳에서 노후를 보내는 돌봄 체계 — 이용 인원이 공개되지 않아 부여군이 발표한 누적 제공 가구로 본다",
   "is_real": true,
   "data_year": 2026,
   "source_url": "https://www.ajunews.com/view/20260601121407506",
   "real_note": "현재까지 누적 86가구에 맞춤형 통합돌봄 서비스 제공. 집계 시작 시점은 밝히지 않음(시범사업 2025년 7월 시작)"
  },
  {
   "kpi_id": "W3",
   "domain": "복지·보건",
   "name": "일반건강검진 수검률",
   "unit": "%",
   "direction": "up",
   "actual_2025": 68.6,
   "target_2025": 69.7,
   "target_2030": 71.5,
   "source": "국민건강보험공단 1차 일반·생애건강검진 수검률(공공데이터포털)",
   "definition": "검진 대상자 중 실제 수검자 비율",
   "rationale": "의료 접근성 낮은 농촌의 예방적 건강관리",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://www.data.go.kr/data/15064618/fileData.do",
   "real_note": "대상 27574명 중 수검 18906명(68.56%). 파일의 지표연도 기준. 전국 평균(2024) 75.6%"
  },
  {
   "kpi_id": "W4",
   "domain": "복지·보건",
   "name": "응급실 30분 내 도달 인구",
   "unit": "%",
   "direction": "up",
   "actual_2025": 91.6,
   "target_2025": 95.3,
   "target_2030": 100,
   "source": "국립중앙의료원 헬스맵 공공보건의료 통계(공공데이터포털)",
   "definition": "응급실(응급의료기관)까지 30분 내 도달 가능한 인구 비율(100 − 응급실 30분 접근성취약인구율)",
   "rationale": "면 지역 의료 공백 해소",
   "is_real": true,
   "data_year": 2023,
   "source_url": "https://www.data.go.kr/data/15154171/fileData.do",
   "real_note": "응급실(30분) 접근성취약인구율 8.4%를 뺀 값. 충남 평균 94.3%. 지역응급의료센터(30분) 기준으로는 35.4%(취약 64.6%)"
  },
  {
   "kpi_id": "W5",
   "domain": "복지·보건",
   "name": "독거노인 응급안전서비스 가입률",
   "unit": "%",
   "direction": "up",
   "actual_2025": 31.4,
   "target_2025": 30.5,
   "target_2030": 37.5,
   "source": "보건복지부 응급안전안심서비스 대상자 기본정보(공공데이터포털)·부여 통계연보",
   "definition": "독거노인 중 응급안전안심서비스 이용 비율",
   "rationale": "고독사·안전사고 예방",
   "is_real": true,
   "data_year": 2024,
   "source_url": "https://www.data.go.kr/data/15128127/fileData.do",
   "real_note": "65세 이상 대상자 2913명(2024-05-20 기준) ÷ 독거노인 9271명(부여 통계연보 2023년 말). 기준 시점이 5개월 다름. 장애인 포함 전체 대상자는 2978명"
  },
  {
   "kpi_id": "V1",
   "domain": "환경·안전",
   "name": "온실가스 배출량",
   "unit": "천tCO₂eq",
   "direction": "down",
   "actual_2025": 614.2,
   "target_2025": 602,
   "target_2030": 484,
   "source": "온실가스종합정보센터 2025년 지역 온실가스 인벤토리(2010-2023)",
   "definition": "부여군 관할 연간 온실가스 직접 총배출량(흡수량 제외",
   "rationale": " 도로수송은 주행거리 기준)",
   "null": [
    "2050 탄소중립 이행 — 낮을수록 좋음"
   ],
   "is_real": true,
   "data_year": 2023,
   "source_url": "https://www.gir.go.kr/home/board/read.do?menuId=36&boardId=89&boardMasterId=2",
   "real_note": "직접 총배출량(VKT 기준). 흡수원 반영 순배출량 462.7천t. 2018년 기준 670.7천t"
  },
  {
   "kpi_id": "V2",
   "domain": "환경·안전",
   "name": "재생에너지 발전 비중",
   "unit": "%",
   "direction": "up",
   "actual_2025": 46.2,
   "target_2025": 42.4,
   "target_2030": 63.6,
   "source": "한국에너지공단 신재생에너지 보급통계(기초) ÷ 한전 시군구별 전력판매량",
   "definition": "관내 전력소비 대비 재생에너지 발전량",
   "rationale": "영농형 태양광 등 농촌형 에너지 전환",
   "is_real": true,
   "data_year": 2024,
   "source_url": "https://www.knrec.or.kr/biz/statistics/supply/supply02_03_list.do",
   "real_note": "재생에너지 발전량 317,262MWh ÷ 전력판매량 687.0GWh(K-Energy Insight 정리, 한전 자료)"
  },
  {
   "kpi_id": "V3",
   "domain": "환경·안전",
   "name": "생활폐기물 재활용률",
   "unit": "%",
   "direction": "up",
   "actual_2025": 29.9,
   "target_2025": 30.7,
   "target_2030": 35.8,
   "source": "환경부·한국환경공단 전국 폐기물 발생 및 처리현황(생활계)",
   "definition": "생활(가정)폐기물 발생량 중 재활용(물질·에너지회수)된 비율",
   "rationale": "자원순환과 처리비용 절감",
   "is_real": true,
   "data_year": 2024,
   "source_url": "https://www.recycling-info.or.kr/rrs/stat/envStatList.do?bbsId=BBSMSTR_000000000002&s_nttSj=KEC006",
   "real_note": "생활(가정)폐기물 발생 16,256.5톤 중 재활용 4,863.7톤"
  },
  {
   "kpi_id": "V4",
   "domain": "환경·안전",
   "name": "교통사고 사망자",
   "unit": "명",
   "direction": "down",
   "actual_2025": 9,
   "target_2025": 10,
   "target_2030": 5,
   "source": "도로교통공단 TAAS 시군구별 교통사고",
   "definition": "연간 교통사고 사망자 수 — 낮을수록 좋음",
   "rationale": "고령 보행자·농기계 사고 비중이 높은 지역 특성",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://taas.koroad.or.kr/sta/acs/gus/selectSignguTfcacd.do?menuId=WEB_KMP_OVT_MVT_TAG_SGT",
   "real_note": "사고 200건·부상 286명. 전국 합계가 2025년 값과 일치해 2025년으로 판단"
  },
  {
   "kpi_id": "V5",
   "domain": "환경·안전",
   "name": "지역안전지수 평균등급",
   "unit": "등급",
   "direction": "down",
   "actual_2025": 3.17,
   "target_2025": 3,
   "target_2030": 2.4,
   "source": "행정안전부 지역안전지수(국립재난안전연구원 게시)",
   "definition": "6개 분야 안전등급 평균(1등급이 가장 안전)",
   "rationale": "재난·안전 관리 수준의 종합 평가",
   "is_real": true,
   "data_year": 2025,
   "source_url": "https://www.ndmi.go.kr/home/board/download.do?menukey=6011&fno=8960&bid=10&did=2239255",
   "real_note": "교통사고2·화재4·범죄3·생활안전3·자살3·감염병4의 평균"
  }
 ],
 "trend": [
  {
   "kpi_id": "P3",
   "year": 2021,
   "value": 0.68
  },
  {
   "kpi_id": "P3",
   "year": 2022,
   "value": 0.75
  },
  {
   "kpi_id": "P3",
   "year": 2023,
   "value": 0.54
  },
  {
   "kpi_id": "P3",
   "year": 2024,
   "value": 0.67
  },
  {
   "kpi_id": "P3",
   "year": 2025,
   "value": 0.61
  },
  {
   "kpi_id": "A1",
   "year": 2021,
   "value": 4764
  },
  {
   "kpi_id": "A1",
   "year": 2022,
   "value": 4548
  },
  {
   "kpi_id": "A1",
   "year": 2023,
   "value": 5057
  },
  {
   "kpi_id": "A1",
   "year": 2024,
   "value": 4882
  },
  {
   "kpi_id": "A1",
   "year": 2025,
   "value": 5045
  },
  {
   "kpi_id": "A2",
   "year": 2021,
   "value": null
  },
  {
   "kpi_id": "A2",
   "year": 2022,
   "value": 2790
  },
  {
   "kpi_id": "A2",
   "year": 2023,
   "value": 3092
  },
  {
   "kpi_id": "A2",
   "year": 2024,
   "value": 3403
  },
  {
   "kpi_id": "A2",
   "year": 2025,
   "value": null
  },
  {
   "kpi_id": "E1",
   "year": 2021,
   "value": 72.5
  },
  {
   "kpi_id": "E1",
   "year": 2022,
   "value": 76.3
  },
  {
   "kpi_id": "E1",
   "year": 2023,
   "value": 71.6
  },
  {
   "kpi_id": "E1",
   "year": 2024,
   "value": 75.8
  },
  {
   "kpi_id": "E1",
   "year": 2025,
   "value": 75.1
  },
  {
   "kpi_id": "E5",
   "year": 2021,
   "value": null
  },
  {
   "kpi_id": "E5",
   "year": 2022,
   "value": null
  },
  {
   "kpi_id": "E5",
   "year": 2023,
   "value": null
  },
  {
   "kpi_id": "E5",
   "year": 2024,
   "value": 10
  },
  {
   "kpi_id": "E5",
   "year": 2025,
   "value": 10
  },
  {
   "kpi_id": "W1",
   "year": 2021,
   "value": null
  },
  {
   "kpi_id": "W1",
   "year": 2022,
   "value": null
  },
  {
   "kpi_id": "W1",
   "year": 2023,
   "value": 4252
  },
  {
   "kpi_id": "W1",
   "year": 2024,
   "value": 4953
  },
  {
   "kpi_id": "W1",
   "year": 2025,
   "value": null
  },
  {
   "kpi_id": "V4",
   "year": 2021,
   "value": 13
  },
  {
   "kpi_id": "V4",
   "year": 2022,
   "value": 9
  },
  {
   "kpi_id": "V4",
   "year": 2023,
   "value": 13
  },
  {
   "kpi_id": "V4",
   "year": 2024,
   "value": 11
  },
  {
   "kpi_id": "V4",
   "year": 2025,
   "value": 9
  },
  {
   "kpi_id": "V5",
   "year": 2021,
   "value": null
  },
  {
   "kpi_id": "V5",
   "year": 2022,
   "value": null
  },
  {
   "kpi_id": "V5",
   "year": 2023,
   "value": null
  },
  {
   "kpi_id": "V5",
   "year": 2024,
   "value": 2.83
  },
  {
   "kpi_id": "V5",
   "year": 2025,
   "value": 3.17
  },
  {
   "kpi_id": "E3",
   "year": 2021,
   "value": 11045
  },
  {
   "kpi_id": "E3",
   "year": 2022,
   "value": 12455
  },
  {
   "kpi_id": "E3",
   "year": 2023,
   "value": 14159
  },
  {
   "kpi_id": "E3",
   "year": 2024,
   "value": 15396
  },
  {
   "kpi_id": "E3",
   "year": 2025,
   "value": null
  },
  {
   "kpi_id": "E4",
   "year": 2021,
   "value": 98.3
  },
  {
   "kpi_id": "E4",
   "year": 2022,
   "value": 99.7
  },
  {
   "kpi_id": "E4",
   "year": 2023,
   "value": 99.7
  },
  {
   "kpi_id": "E4",
   "year": 2024,
   "value": 100
  },
  {
   "kpi_id": "E4",
   "year": 2025,
   "value": null
  },
  {
   "kpi_id": "W3",
   "year": 2021,
   "value": 68.8
  },
  {
   "kpi_id": "W3",
   "year": 2022,
   "value": 69.4
  },
  {
   "kpi_id": "W3",
   "year": 2023,
   "value": 70.9
  },
  {
   "kpi_id": "W3",
   "year": 2024,
   "value": null
  },
  {
   "kpi_id": "W3",
   "year": 2025,
   "value": 68.6
  },
  {
   "kpi_id": "P1",
   "year": 2021,
   "value": 63774
  },
  {
   "kpi_id": "P1",
   "year": 2022,
   "value": 62343
  },
  {
   "kpi_id": "P1",
   "year": 2023,
   "value": 61046
  },
  {
   "kpi_id": "P1",
   "year": 2024,
   "value": 59550
  },
  {
   "kpi_id": "P1",
   "year": 2025,
   "value": 58377
  },
  {
   "kpi_id": "P4",
   "year": 2021,
   "value": 14.3
  },
  {
   "kpi_id": "P4",
   "year": 2022,
   "value": 13.6
  },
  {
   "kpi_id": "P4",
   "year": 2023,
   "value": 13
  },
  {
   "kpi_id": "P4",
   "year": 2024,
   "value": 12.5
  },
  {
   "kpi_id": "P4",
   "year": 2025,
   "value": 12.1
  },
  {
   "kpi_id": "P2",
   "year": 2021,
   "value": 1654
  },
  {
   "kpi_id": "P2",
   "year": 2022,
   "value": 1557
  },
  {
   "kpi_id": "P2",
   "year": 2023,
   "value": 1410
  },
  {
   "kpi_id": "P2",
   "year": 2024,
   "value": 1297
  },
  {
   "kpi_id": "P2",
   "year": 2025,
   "value": 1339
  },
  {
   "kpi_id": "P5",
   "year": 2021,
   "value": null
  },
  {
   "kpi_id": "P5",
   "year": 2022,
   "value": null
  },
  {
   "kpi_id": "P5",
   "year": 2023,
   "value": null
  },
  {
   "kpi_id": "P5",
   "year": 2024,
   "value": 29.4
  },
  {
   "kpi_id": "P5",
   "year": 2025,
   "value": 29.4
  },
  {
   "kpi_id": "T2",
   "year": 2021,
   "value": 13.2
  },
  {
   "kpi_id": "T2",
   "year": 2022,
   "value": 14.1
  },
  {
   "kpi_id": "T2",
   "year": 2023,
   "value": 14.4
  },
  {
   "kpi_id": "T2",
   "year": 2024,
   "value": 12.9
  },
  {
   "kpi_id": "T2",
   "year": 2025,
   "value": 11.4
  },
  {
   "kpi_id": "T1",
   "year": 2021,
   "value": 1018.4
  },
  {
   "kpi_id": "T1",
   "year": 2022,
   "value": 1102.4
  },
  {
   "kpi_id": "T1",
   "year": 2023,
   "value": 1078.2
  },
  {
   "kpi_id": "T1",
   "year": 2024,
   "value": 1005.8
  },
  {
   "kpi_id": "T1",
   "year": 2025,
   "value": 1141.9
  },
  {
   "kpi_id": "T4",
   "year": 2021,
   "value": null
  },
  {
   "kpi_id": "T4",
   "year": 2022,
   "value": 40
  },
  {
   "kpi_id": "T4",
   "year": 2023,
   "value": 140.9
  },
  {
   "kpi_id": "T4",
   "year": 2024,
   "value": 106
  },
  {
   "kpi_id": "T4",
   "year": 2025,
   "value": 95
  },
  {
   "kpi_id": "T5",
   "year": 2021,
   "value": 80.7
  },
  {
   "kpi_id": "T5",
   "year": 2022,
   "value": 80.5
  },
  {
   "kpi_id": "T5",
   "year": 2023,
   "value": 79.7
  },
  {
   "kpi_id": "T5",
   "year": 2024,
   "value": 79.1
  },
  {
   "kpi_id": "T5",
   "year": 2025,
   "value": 80.3
  },
  {
   "kpi_id": "A3",
   "year": 2021,
   "value": 77.3
  },
  {
   "kpi_id": "A3",
   "year": 2022,
   "value": null
  },
  {
   "kpi_id": "A3",
   "year": 2023,
   "value": 90.3
  },
  {
   "kpi_id": "A3",
   "year": 2024,
   "value": null
  },
  {
   "kpi_id": "A3",
   "year": 2025,
   "value": null
  },
  {
   "kpi_id": "A5",
   "year": 2021,
   "value": null
  },
  {
   "kpi_id": "A5",
   "year": 2022,
   "value": 64.2
  },
  {
   "kpi_id": "A5",
   "year": 2023,
   "value": 65
  },
  {
   "kpi_id": "A5",
   "year": 2024,
   "value": 66
  },
  {
   "kpi_id": "A5",
   "year": 2025,
   "value": 66.1
  },
  {
   "kpi_id": "E2",
   "year": 2021,
   "value": null
  },
  {
   "kpi_id": "E2",
   "year": 2022,
   "value": null
  },
  {
   "kpi_id": "E2",
   "year": 2023,
   "value": null
  },
  {
   "kpi_id": "E2",
   "year": 2024,
   "value": 3.01
  },
  {
   "kpi_id": "E2",
   "year": 2025,
   "value": 4.28
  },
  {
   "kpi_id": "A4",
   "year": 2021,
   "value": 25
  },
  {
   "kpi_id": "A4",
   "year": 2022,
   "value": 26
  },
  {
   "kpi_id": "A4",
   "year": 2023,
   "value": 32
  },
  {
   "kpi_id": "A4",
   "year": 2024,
   "value": 56
  },
  {
   "kpi_id": "A4",
   "year": 2025,
   "value": null
  },
  {
   "kpi_id": "T3",
   "year": 2021,
   "value": 14602
  },
  {
   "kpi_id": "T3",
   "year": 2022,
   "value": 15089
  },
  {
   "kpi_id": "T3",
   "year": 2023,
   "value": 15519
  },
  {
   "kpi_id": "T3",
   "year": 2024,
   "value": 16988
  },
  {
   "kpi_id": "T3",
   "year": 2025,
   "value": 17316
  },
  {
   "kpi_id": "W2",
   "year": 2021,
   "value": null
  },
  {
   "kpi_id": "W2",
   "year": 2022,
   "value": null
  },
  {
   "kpi_id": "W2",
   "year": 2023,
   "value": null
  },
  {
   "kpi_id": "W2",
   "year": 2024,
   "value": null
  },
  {
   "kpi_id": "W2",
   "year": 2025,
   "value": null
  },
  {
   "kpi_id": "W4",
   "year": 2021,
   "value": null
  },
  {
   "kpi_id": "W4",
   "year": 2022,
   "value": null
  },
  {
   "kpi_id": "W4",
   "year": 2023,
   "value": 91.6
  },
  {
   "kpi_id": "W4",
   "year": 2024,
   "value": null
  },
  {
   "kpi_id": "W4",
   "year": 2025,
   "value": null
  },
  {
   "kpi_id": "W5",
   "year": 2021,
   "value": null
  },
  {
   "kpi_id": "W5",
   "year": 2022,
   "value": null
  },
  {
   "kpi_id": "W5",
   "year": 2023,
   "value": null
  },
  {
   "kpi_id": "W5",
   "year": 2024,
   "value": 31.4
  },
  {
   "kpi_id": "W5",
   "year": 2025,
   "value": null
  },
  {
   "kpi_id": "V1",
   "year": 2021,
   "value": 656.2
  },
  {
   "kpi_id": "V1",
   "year": 2022,
   "value": 629.2
  },
  {
   "kpi_id": "V1",
   "year": 2023,
   "value": 614.2
  },
  {
   "kpi_id": "V1",
   "year": 2024,
   "value": null
  },
  {
   "kpi_id": "V1",
   "year": 2025,
   "value": null
  },
  {
   "kpi_id": "V2",
   "year": 2021,
   "value": null
  },
  {
   "kpi_id": "V2",
   "year": 2022,
   "value": 45.5
  },
  {
   "kpi_id": "V2",
   "year": 2023,
   "value": 45.5
  },
  {
   "kpi_id": "V2",
   "year": 2024,
   "value": 46.2
  },
  {
   "kpi_id": "V2",
   "year": 2025,
   "value": null
  },
  {
   "kpi_id": "V3",
   "year": 2021,
   "value": 16.5
  },
  {
   "kpi_id": "V3",
   "year": 2022,
   "value": 18.3
  },
  {
   "kpi_id": "V3",
   "year": 2023,
   "value": 19.8
  },
  {
   "kpi_id": "V3",
   "year": 2024,
   "value": 29.9
  },
  {
   "kpi_id": "V3",
   "year": 2025,
   "value": null
  }
 ],
 "eupmyeon": [
  {
   "name": "외산면",
   "col": 1,
   "row": 0,
   "population": 1910,
   "aged_pct": 51.8,
   "pop_change_pct": -2.2
  },
  {
   "name": "은산면",
   "col": 2,
   "row": 0,
   "population": 2810,
   "aged_pct": 47.2,
   "pop_change_pct": -1.8
  },
  {
   "name": "초촌면",
   "col": 3,
   "row": 0,
   "population": 1710,
   "aged_pct": 49.6,
   "pop_change_pct": -2
  },
  {
   "name": "내산면",
   "col": 0,
   "row": 1,
   "population": 1410,
   "aged_pct": 54.1,
   "pop_change_pct": -2.3
  },
  {
   "name": "구룡면",
   "col": 1,
   "row": 1,
   "population": 2110,
   "aged_pct": 48.9,
   "pop_change_pct": -2.2
  },
  {
   "name": "규암면",
   "col": 2,
   "row": 1,
   "population": 7230,
   "aged_pct": 36.4,
   "pop_change_pct": -1.6
  },
  {
   "name": "부여읍",
   "col": 3,
   "row": 1,
   "population": 22880,
   "aged_pct": 29.7,
   "pop_change_pct": -1.3
  },
  {
   "name": "석성면",
   "col": 4,
   "row": 1,
   "population": 2110,
   "aged_pct": 46.3,
   "pop_change_pct": -2.5
  },
  {
   "name": "옥산면",
   "col": 0,
   "row": 2,
   "population": 1610,
   "aged_pct": 52.7,
   "pop_change_pct": -2.9
  },
  {
   "name": "홍산면",
   "col": 1,
   "row": 2,
   "population": 3510,
   "aged_pct": 44.8,
   "pop_change_pct": -2.5
  },
  {
   "name": "남면",
   "col": 2,
   "row": 2,
   "population": 1610,
   "aged_pct": 53.4,
   "pop_change_pct": -3
  },
  {
   "name": "장암면",
   "col": 3,
   "row": 2,
   "population": 2110,
   "aged_pct": 47.9,
   "pop_change_pct": -2.5
  },
  {
   "name": "세도면",
   "col": 4,
   "row": 2,
   "population": 2810,
   "aged_pct": 45.1,
   "pop_change_pct": -2.2
  },
  {
   "name": "충화면",
   "col": 1,
   "row": 3,
   "population": 1410,
   "aged_pct": 55.2,
   "pop_change_pct": -2.6
  },
  {
   "name": "양화면",
   "col": 2,
   "row": 3,
   "population": 1710,
   "aged_pct": 50.3,
   "pop_change_pct": -2.2
  },
  {
   "name": "임천면",
   "col": 3,
   "row": 3,
   "population": 3210,
   "aged_pct": 46,
   "pop_change_pct": -1.8
  }
 ],
 "tourism": [
  {
   "month": 1,
   "visitors": 20.1,
   "event": ""
  },
  {
   "month": 2,
   "visitors": 14.4,
   "event": ""
  },
  {
   "month": 3,
   "visitors": 19.5,
   "event": ""
  },
  {
   "month": 4,
   "visitors": 22.7,
   "event": ""
  },
  {
   "month": 5,
   "visitors": 28.2,
   "event": ""
  },
  {
   "month": 6,
   "visitors": 23.4,
   "event": ""
  },
  {
   "month": 7,
   "visitors": 23.3,
   "event": "서동연꽃축제"
  },
  {
   "month": 8,
   "visitors": 22.6,
   "event": ""
  },
  {
   "month": 9,
   "visitors": 21.4,
   "event": ""
  },
  {
   "month": 10,
   "visitors": 40.4,
   "event": "백제문화제"
  },
  {
   "month": 11,
   "visitors": 26.7,
   "event": ""
  },
  {
   "month": 12,
   "visitors": 16.5,
   "event": ""
  }
 ],
 "crops": [
  {
   "crop": "수박",
   "sales": 620
  },
  {
   "crop": "방울토마토",
   "sales": 540
  },
  {
   "crop": "양송이버섯",
   "sales": 380
  },
  {
   "crop": "멜론",
   "sales": 290
  },
  {
   "crop": "밤",
   "sales": 260
  },
  {
   "crop": "딸기",
   "sales": 210
  },
  {
   "crop": "표고버섯",
   "sales": 180
  },
  {
   "crop": "오이",
   "sales": 150
  },
  {
   "crop": "기타 품목",
   "sales": 330
  }
 ],
 "poiKpi": [
  {
   "poi": "부소산성",
   "kpi_id": "S1",
   "name": "연간 방문객",
   "unit": "만명",
   "direction": "up",
   "actual_2025": 62,
   "target_2025": 60,
   "definition": "입장권·무인계수기·이동통신 기반 연간 방문객"
  },
  {
   "poi": "부소산성",
   "kpi_id": "S2",
   "name": "숙박 연계율",
   "unit": "%",
   "direction": "up",
   "actual_2025": 10.8,
   "target_2025": 11,
   "definition": "방문객 중 부여군 안에서 1박 이상 머문 비율"
  },
  {
   "poi": "부소산성",
   "kpi_id": "S3",
   "name": "1인당 현장 지출",
   "unit": "원",
   "direction": "up",
   "actual_2025": 14200,
   "target_2025": 15000,
   "definition": "관광지 반경 1km 카드 소비액 ÷ 방문객 수"
  },
  {
   "poi": "부소산성",
   "kpi_id": "S4",
   "name": "방문 만족도",
   "unit": "점",
   "direction": "up",
   "actual_2025": 86.4,
   "target_2025": 85,
   "definition": "현장 설문 100점 만점 평균"
  },
  {
   "poi": "부소산성",
   "kpi_id": "S5",
   "name": "재방문 의향",
   "unit": "%",
   "direction": "up",
   "actual_2025": 41,
   "target_2025": 40,
   "definition": "다시 방문하겠다는 응답 비율"
  },
  {
   "poi": "정림사지",
   "kpi_id": "S1",
   "name": "연간 방문객",
   "unit": "만명",
   "direction": "up",
   "actual_2025": 48,
   "target_2025": 52,
   "definition": "입장권·무인계수기·이동통신 기반 연간 방문객"
  },
  {
   "poi": "정림사지",
   "kpi_id": "S2",
   "name": "숙박 연계율",
   "unit": "%",
   "direction": "up",
   "actual_2025": 9.1,
   "target_2025": 10,
   "definition": "방문객 중 부여군 안에서 1박 이상 머문 비율"
  },
  {
   "poi": "정림사지",
   "kpi_id": "S3",
   "name": "1인당 현장 지출",
   "unit": "원",
   "direction": "up",
   "actual_2025": 9800,
   "target_2025": 11000,
   "definition": "관광지 반경 1km 카드 소비액 ÷ 방문객 수"
  },
  {
   "poi": "정림사지",
   "kpi_id": "S4",
   "name": "방문 만족도",
   "unit": "점",
   "direction": "up",
   "actual_2025": 87.9,
   "target_2025": 86,
   "definition": "현장 설문 100점 만점 평균"
  },
  {
   "poi": "정림사지",
   "kpi_id": "S5",
   "name": "재방문 의향",
   "unit": "%",
   "direction": "up",
   "actual_2025": 36.5,
   "target_2025": 38,
   "definition": "다시 방문하겠다는 응답 비율"
  },
  {
   "poi": "궁남지",
   "kpi_id": "S1",
   "name": "연간 방문객",
   "unit": "만명",
   "direction": "up",
   "actual_2025": 95,
   "target_2025": 90,
   "definition": "입장권·무인계수기·이동통신 기반 연간 방문객"
  },
  {
   "poi": "궁남지",
   "kpi_id": "S2",
   "name": "숙박 연계율",
   "unit": "%",
   "direction": "up",
   "actual_2025": 8.2,
   "target_2025": 10,
   "definition": "방문객 중 부여군 안에서 1박 이상 머문 비율"
  },
  {
   "poi": "궁남지",
   "kpi_id": "S3",
   "name": "1인당 현장 지출",
   "unit": "원",
   "direction": "up",
   "actual_2025": 12500,
   "target_2025": 12000,
   "definition": "관광지 반경 1km 카드 소비액 ÷ 방문객 수"
  },
  {
   "poi": "궁남지",
   "kpi_id": "S4",
   "name": "방문 만족도",
   "unit": "점",
   "direction": "up",
   "actual_2025": 84.6,
   "target_2025": 85,
   "definition": "현장 설문 100점 만점 평균"
  },
  {
   "poi": "궁남지",
   "kpi_id": "S5",
   "name": "재방문 의향",
   "unit": "%",
   "direction": "up",
   "actual_2025": 48.2,
   "target_2025": 45,
   "definition": "다시 방문하겠다는 응답 비율"
  },
  {
   "poi": "국립부여박물관",
   "kpi_id": "S1",
   "name": "연간 방문객",
   "unit": "만명",
   "direction": "up",
   "actual_2025": 41,
   "target_2025": 45,
   "definition": "입장권·무인계수기·이동통신 기반 연간 방문객"
  },
  {
   "poi": "국립부여박물관",
   "kpi_id": "S2",
   "name": "숙박 연계율",
   "unit": "%",
   "direction": "up",
   "actual_2025": 7.4,
   "target_2025": 9,
   "definition": "방문객 중 부여군 안에서 1박 이상 머문 비율"
  },
  {
   "poi": "국립부여박물관",
   "kpi_id": "S3",
   "name": "1인당 현장 지출",
   "unit": "원",
   "direction": "up",
   "actual_2025": 8600,
   "target_2025": 10000,
   "definition": "관광지 반경 1km 카드 소비액 ÷ 방문객 수"
  },
  {
   "poi": "국립부여박물관",
   "kpi_id": "S4",
   "name": "방문 만족도",
   "unit": "점",
   "direction": "up",
   "actual_2025": 90.2,
   "target_2025": 88,
   "definition": "현장 설문 100점 만점 평균"
  },
  {
   "poi": "국립부여박물관",
   "kpi_id": "S5",
   "name": "재방문 의향",
   "unit": "%",
   "direction": "up",
   "actual_2025": 39.8,
   "target_2025": 40,
   "definition": "다시 방문하겠다는 응답 비율"
  },
  {
   "poi": "부여 왕릉원(능산리 고분군)",
   "kpi_id": "S1",
   "name": "연간 방문객",
   "unit": "만명",
   "direction": "up",
   "actual_2025": 27,
   "target_2025": 30,
   "definition": "입장권·무인계수기·이동통신 기반 연간 방문객"
  },
  {
   "poi": "부여 왕릉원(능산리 고분군)",
   "kpi_id": "S2",
   "name": "숙박 연계율",
   "unit": "%",
   "direction": "up",
   "actual_2025": 6.9,
   "target_2025": 9,
   "definition": "방문객 중 부여군 안에서 1박 이상 머문 비율"
  },
  {
   "poi": "부여 왕릉원(능산리 고분군)",
   "kpi_id": "S3",
   "name": "1인당 현장 지출",
   "unit": "원",
   "direction": "up",
   "actual_2025": 7200,
   "target_2025": 9000,
   "definition": "관광지 반경 1km 카드 소비액 ÷ 방문객 수"
  },
  {
   "poi": "부여 왕릉원(능산리 고분군)",
   "kpi_id": "S4",
   "name": "방문 만족도",
   "unit": "점",
   "direction": "up",
   "actual_2025": 85.1,
   "target_2025": 86,
   "definition": "현장 설문 100점 만점 평균"
  },
  {
   "poi": "부여 왕릉원(능산리 고분군)",
   "kpi_id": "S5",
   "name": "재방문 의향",
   "unit": "%",
   "direction": "up",
   "actual_2025": 30.4,
   "target_2025": 35,
   "definition": "다시 방문하겠다는 응답 비율"
  },
  {
   "poi": "백제문화단지",
   "kpi_id": "S1",
   "name": "연간 방문객",
   "unit": "만명",
   "direction": "up",
   "actual_2025": 88,
   "target_2025": 85,
   "definition": "입장권·무인계수기·이동통신 기반 연간 방문객"
  },
  {
   "poi": "백제문화단지",
   "kpi_id": "S2",
   "name": "숙박 연계율",
   "unit": "%",
   "direction": "up",
   "actual_2025": 18.6,
   "target_2025": 18,
   "definition": "방문객 중 부여군 안에서 1박 이상 머문 비율"
  },
  {
   "poi": "백제문화단지",
   "kpi_id": "S3",
   "name": "1인당 현장 지출",
   "unit": "원",
   "direction": "up",
   "actual_2025": 31500,
   "target_2025": 30000,
   "definition": "관광지 반경 1km 카드 소비액 ÷ 방문객 수"
  },
  {
   "poi": "백제문화단지",
   "kpi_id": "S4",
   "name": "방문 만족도",
   "unit": "점",
   "direction": "up",
   "actual_2025": 83.2,
   "target_2025": 85,
   "definition": "현장 설문 100점 만점 평균"
  },
  {
   "poi": "백제문화단지",
   "kpi_id": "S5",
   "name": "재방문 의향",
   "unit": "%",
   "direction": "up",
   "actual_2025": 44.7,
   "target_2025": 45,
   "definition": "다시 방문하겠다는 응답 비율"
  },
  {
   "poi": "구드래나루",
   "kpi_id": "S1",
   "name": "연간 방문객",
   "unit": "만명",
   "direction": "up",
   "actual_2025": 35,
   "target_2025": 40,
   "definition": "입장권·무인계수기·이동통신 기반 연간 방문객"
  },
  {
   "poi": "구드래나루",
   "kpi_id": "S2",
   "name": "숙박 연계율",
   "unit": "%",
   "direction": "up",
   "actual_2025": 11.2,
   "target_2025": 12,
   "definition": "방문객 중 부여군 안에서 1박 이상 머문 비율"
  },
  {
   "poi": "구드래나루",
   "kpi_id": "S3",
   "name": "1인당 현장 지출",
   "unit": "원",
   "direction": "up",
   "actual_2025": 16800,
   "target_2025": 18000,
   "definition": "관광지 반경 1km 카드 소비액 ÷ 방문객 수"
  },
  {
   "poi": "구드래나루",
   "kpi_id": "S4",
   "name": "방문 만족도",
   "unit": "점",
   "direction": "up",
   "actual_2025": 81.9,
   "target_2025": 84,
   "definition": "현장 설문 100점 만점 평균"
  },
  {
   "poi": "구드래나루",
   "kpi_id": "S5",
   "name": "재방문 의향",
   "unit": "%",
   "direction": "up",
   "actual_2025": 33.1,
   "target_2025": 35,
   "definition": "다시 방문하겠다는 응답 비율"
  },
  {
   "poi": "성흥산성",
   "kpi_id": "S1",
   "name": "연간 방문객",
   "unit": "만명",
   "direction": "up",
   "actual_2025": 12,
   "target_2025": 10,
   "definition": "입장권·무인계수기·이동통신 기반 연간 방문객"
  },
  {
   "poi": "성흥산성",
   "kpi_id": "S2",
   "name": "숙박 연계율",
   "unit": "%",
   "direction": "up",
   "actual_2025": 4.1,
   "target_2025": 6,
   "definition": "방문객 중 부여군 안에서 1박 이상 머문 비율"
  },
  {
   "poi": "성흥산성",
   "kpi_id": "S3",
   "name": "1인당 현장 지출",
   "unit": "원",
   "direction": "up",
   "actual_2025": 5400,
   "target_2025": 6000,
   "definition": "관광지 반경 1km 카드 소비액 ÷ 방문객 수"
  },
  {
   "poi": "성흥산성",
   "kpi_id": "S4",
   "name": "방문 만족도",
   "unit": "점",
   "direction": "up",
   "actual_2025": 91.3,
   "target_2025": 88,
   "definition": "현장 설문 100점 만점 평균"
  },
  {
   "poi": "성흥산성",
   "kpi_id": "S5",
   "name": "재방문 의향",
   "unit": "%",
   "direction": "up",
   "actual_2025": 52.6,
   "target_2025": 45,
   "definition": "다시 방문하겠다는 응답 비율"
  },
  {
   "poi": "무량사",
   "kpi_id": "S1",
   "name": "연간 방문객",
   "unit": "만명",
   "direction": "up",
   "actual_2025": 16,
   "target_2025": 18,
   "definition": "입장권·무인계수기·이동통신 기반 연간 방문객"
  },
  {
   "poi": "무량사",
   "kpi_id": "S2",
   "name": "숙박 연계율",
   "unit": "%",
   "direction": "up",
   "actual_2025": 5.8,
   "target_2025": 7,
   "definition": "방문객 중 부여군 안에서 1박 이상 머문 비율"
  },
  {
   "poi": "무량사",
   "kpi_id": "S3",
   "name": "1인당 현장 지출",
   "unit": "원",
   "direction": "up",
   "actual_2025": 9100,
   "target_2025": 9000,
   "definition": "관광지 반경 1km 카드 소비액 ÷ 방문객 수"
  },
  {
   "poi": "무량사",
   "kpi_id": "S4",
   "name": "방문 만족도",
   "unit": "점",
   "direction": "up",
   "actual_2025": 89.4,
   "target_2025": 88,
   "definition": "현장 설문 100점 만점 평균"
  },
  {
   "poi": "무량사",
   "kpi_id": "S5",
   "name": "재방문 의향",
   "unit": "%",
   "direction": "up",
   "actual_2025": 46,
   "target_2025": 42,
   "definition": "다시 방문하겠다는 응답 비율"
  }
 ],
 "living": [
  {
   "ym": "202401",
   "total": 215492,
   "registered": 60869,
   "staying": 153002,
   "foreign": 1621
  },
  {
   "ym": "202402",
   "total": 298054,
   "registered": 60731,
   "staying": 235689,
   "foreign": 1634
  },
  {
   "ym": "202403",
   "total": 268108,
   "registered": 60561,
   "staying": 205888,
   "foreign": 1659
  },
  {
   "ym": "202404",
   "total": 303834,
   "registered": 60408,
   "staying": 241736,
   "foreign": 1690
  },
  {
   "ym": "202405",
   "total": 315851,
   "registered": 60245,
   "staying": 253830,
   "foreign": 1776
  },
  {
   "ym": "202406",
   "total": 295271,
   "registered": 60156,
   "staying": 233264,
   "foreign": 1851
  },
  {
   "ym": "202407",
   "total": 284770,
   "registered": 60039,
   "staying": 222881,
   "foreign": 1850
  },
  {
   "ym": "202408",
   "total": 281881,
   "registered": 59948,
   "staying": 220069,
   "foreign": 1864
  },
  {
   "ym": "202409",
   "total": 358676,
   "registered": 59823,
   "staying": 296959,
   "foreign": 1894
  },
  {
   "ym": "202410",
   "total": 365831,
   "registered": 59727,
   "staying": 304181,
   "foreign": 1923
  },
  {
   "ym": "202411",
   "total": 316645,
   "registered": 59638,
   "staying": 255077,
   "foreign": 1930
  },
  {
   "ym": "202412",
   "total": 223359,
   "registered": 59550,
   "staying": 161984,
   "foreign": 1825
  },
  {
   "ym": "202501",
   "total": 262463,
   "registered": 59484,
   "staying": 201239,
   "foreign": 1740
  },
  {
   "ym": "202502",
   "total": 204714,
   "registered": 59294,
   "staying": 143705,
   "foreign": 1715
  },
  {
   "ym": "202503",
   "total": 255978,
   "registered": 59215,
   "staying": 195018,
   "foreign": 1745
  },
  {
   "ym": "202504",
   "total": 287899,
   "registered": 59110,
   "staying": 227034,
   "foreign": 1755
  },
  {
   "ym": "202505",
   "total": 342625,
   "registered": 58982,
   "staying": 281771,
   "foreign": 1872
  },
  {
   "ym": "202506",
   "total": 294931,
   "registered": 58874,
   "staying": 234115,
   "foreign": 1942
  },
  {
   "ym": "202507",
   "total": 294281,
   "registered": 58797,
   "staying": 233427,
   "foreign": 2057
  },
  {
   "ym": "202508",
   "total": 286648,
   "registered": 58712,
   "staying": 225885,
   "foreign": 2051
  },
  {
   "ym": "202509",
   "total": 274412,
   "registered": 58638,
   "staying": 213706,
   "foreign": 2068
  },
  {
   "ym": "202510",
   "total": 464774,
   "registered": 58529,
   "staying": 404160,
   "foreign": 2085
  },
  {
   "ym": "202511",
   "total": 327830,
   "registered": 58477,
   "staying": 267326,
   "foreign": 2027
  },
  {
   "ym": "202512",
   "total": 225577,
   "registered": 58377,
   "staying": 165215,
   "foreign": 1985
  },
  {
   "ym": "202601",
   "total": 216746,
   "registered": 58223,
   "staying": 156549,
   "foreign": 1974
  },
  {
   "ym": "202602",
   "total": 300805,
   "registered": 58036,
   "staying": 240797,
   "foreign": 1972
  },
  {
   "ym": "202603",
   "total": 253037,
   "registered": 57984,
   "staying": 192958,
   "foreign": 2095
  },
  {
   "ym": "202604",
   "total": 302284,
   "registered": 57907,
   "staying": 242144,
   "foreign": 2233
  },
  {
   "ym": "202605",
   "total": 369833,
   "registered": 57822,
   "staying": 309666,
   "foreign": 2345
  },
  {
   "ym": "202606",
   "total": 288164,
   "registered": 57762,
   "staying": 228063,
   "foreign": 2339
  }
 ],
 "meta": {
  "isSample": true,
  "baseYear": 2025,
  "realCount": 30
 }
};
