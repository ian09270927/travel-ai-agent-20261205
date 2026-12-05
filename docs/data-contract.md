# 資料契約 v1

所有真實旅遊事實需有來源與實際查詢日期。初始化與模擬日期不是官方查詢證據。

## 正式研究資料

research/travel-data.json 根欄位：schema_version、data_mode、is_mock、queried_on、records。

- data_mode 使用 official_web_research；初始化 records=[]、queried_on=null，表示尚未研究。
- queried_on 為資料集整理基準日；每筆來源的實際查詢日獨立保留。
- 每筆使用穩定 id、type（景點／活動）、name、region、features、suitable_audiences、audience_assessment、activity_dates、price、opening_hours、transport_schedule、source、queried_on、is_mock、pending_confirmation。
- region 至少含 city；audience_assessment 含 basis、reason、conditions，表示企劃判斷。
- activity_dates 含 start、end、source_id、note；日期為 YYYY-MM-DD 或 null，未知不得自動補值。
- source 含 id、publisher、url、queried_on、updated_at、access_status；真實來源必須有完整 URL 與實際查詢日。
- 營運數值非 null 時以 field_evidence 記錄來源 ID、查詢日、適用票種／時間／單位；價格含幣別，不用 0 代表未知。
- 每個來源在 research/sources.md 留正文摘要與支持欄位。來源 ID 可重用於同一原頁；研究 id 不可重複。

## 模擬研究

範例位於 research/examples/research.mock.json：data_mode=mock、is_mock=true，每筆也需 is_mock=true、mock_notice 與 mock_fields。來源 publisher 含「模擬」，url=null。queried_on 僅為模擬整理日，access_status 必須說明未查詢。不得加入正式資料集。

## 模擬商品

site/data/mock-plans.json 為獨立資料集，目前 plans=[]。日後每筆必填：id、title、audiences、days、styles、demo_price_per_person_twd、research_ids、itinerary_outline、cautions、event_requirements、is_mock、mock_fields、mock_notice。

示範價為新台幣／每人／整趟；不預設包含交通、住宿、餐食。event_requirements 使用 research_id 與從 1 起算的 day_index；出發日加 day_index−1 必須位於有效活動日期內。沒有出發日或有效活動起訖時不得推薦活動型方案；公告期間不等於有場次或庫存。

## 客戶偏好

templates/customer-preferences.json 是去識別模擬輸入，含 id、is_mock、audience、departure_date、days、regions、budget_per_person_twd、styles、mobility_needs、pending_confirmation。日期未知為 null；預算物件須保留 currency=TWD、unit=每人整趟。

偏好不含姓名、電話、email、身分證或支付資料。真實需求須另有個資告知與保存規則，不得直接把真實資料填回此版本管理範例。

## 旅遊提案

依 templates/proposal.md 建立 proposals/ 日期與匿名需求 ID 檔案。包含需求版本、推薦原因、逐日行程、預算單位、研究 ID／來源／查詢日、未知與限制、核價人、狀態及下一步。

狀態只可如實填草稿、待確認、承辦人已確認；草稿不可顯示報價或訂位成功。未經核價一律明示示範或待報價。
