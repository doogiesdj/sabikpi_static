# W5 독거노인 응급안전서비스: 보건복지부_응급안전안심 서비스 정보 API(공공데이터포털 15098766)에서
# 부여군 대상자 목록(등록일시·종결여부)을 받아 JSON 으로 저장한다.
# 인증키는 저장소 밖 ~/.datagokr_key 에서 읽고 화면에 찍지 않는다.
# 사용: python scripts/fetch_emergency_safety.py out.json
import json, sys, time, urllib.request, urllib.parse
from pathlib import Path
sys.stdout.reconfigure(encoding="utf-8")
key = open(Path.home() / ".datagokr_key", encoding="utf-8").read().strip()
if "%" not in key:  # Decoding 키면 인코딩
    key = urllib.parse.quote(key, safe="")
out = sys.argv[1]
base = "https://apis.data.go.kr/1352000/ODMS_EMG_05/callEmg05Api"
rows, page = [], 1
while True:
    q = urllib.parse.urlencode({"pageNo": page, "numOfRows": 500, "apiType": "JSON", "sido": "충청남도", "sigungu": "부여군"})
    req = urllib.request.Request(f"{base}?serviceKey={key}&{q}", headers={"User-Agent": "Mozilla/5.0"})
    try:
        raw = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "replace")
    except Exception as e:
        print("HTTP 오류:", type(e).__name__, str(e).replace(key, "***")[:200]); break
    try:
        d = json.loads(raw)
    except Exception:
        print("JSON 아님:", raw.replace(key, "***")[:300]); break
    if page == 1:
        print("응답 최상위 키:", list(d)[:6])
    body = d.get("response", d)
    hdr = body.get("header", body)
    items = (body.get("body", body).get("items") or {})
    if isinstance(items, dict): items = items.get("item", [])
    if isinstance(items, dict): items = [items]
    total = int(body.get("body", body).get("totalCount", 0) or 0)
    print(f"page {page}: {len(items)}건 / total {total} / {hdr.get('resultCode')} {hdr.get('resultMsg')}")
    rows += items
    if not items or len(rows) >= total: break
    page += 1; time.sleep(0.3)
json.dump(rows, open(out, "w", encoding="utf-8"), ensure_ascii=False)
print("저장", len(rows))
