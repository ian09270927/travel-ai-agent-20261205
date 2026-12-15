# AI 台灣旅遊情報員 × 智慧行程推薦網站

台灣旅行社的 AI 獲客系統專案骨架：以每週旅遊情報吸引親子、情侶、熟齡旅客，再根據偏好形成可供承辦人審查的旅遊提案。

**目前狀態：專案初始化與首批真實研究已完成。** 2026-12-05 查詢 9 筆官方旅遊資料（6 景點、3 活動；8 已驗證、1 待確認、0 模擬），詳見 [來源紀錄](research/sources.md)。已驗證僅指列明的基本事實，出團與營運條件仍待確認。[台灣旅遊情報週報](docs/weekly-report.md)已依同一快照完成七部分講義、問答與演練，編輯週別為2026-11-30～12-06，內容截至12-05；本次未重新查詢。8張GPT圖片式行銷簡報已完成HTML、圖片式PPTX及內容大綱；影片及網站尚未同步；網站仍是靜態起始頁，沒有推薦功能、收單或後端。模擬範例另存，不混入正式研究。

## 開始使用

1. 閱讀 [工作規則](AGENTS.md)、[角色與交接](docs/roles.md)、[流程與關卡](docs/workflow.md)。
2. 填寫 [研究任務書](templates/research-brief.md)，確定地區、旅行日期與客群。
3. 指示 Agent 以 live-research 完成研究與來源檢查，再逐步交接；也可先以 mock-demo 演練。未填條件維持待確認。
4. 在專案根目錄執行結構檢查：`powershell -NoProfile -File scripts/validate-project.ps1`。
5. 直接以瀏覽器開啟 `site/index.html`，查看起始頁。本階段無須 npm、API Key 或付費服務。

可直接使用的下一步指令：

```text
請先讀 AGENTS.md 與 templates/research-brief.md，提出本期研究計畫。
先完成已指定地區與期間的官方旅遊資料研究，記錄來源與實際查詢日，
通過來源關卡後再交週報編輯。資訊不足標示待確認；不要發布或部署。
```

## 專案結構

```text
Travel-ai-Agent/
├─ AGENTS.md                    六角色規則與安全界線
├─ README.md                    導覽、操作與目前狀態
├─ .gitignore                   秘密、私人資料、暫存排除
├─ docs/
│  ├─ project-plan.md           分階段工作計畫
│  ├─ roles.md                  輸入、產出、交接、驗收詳細定義
│  ├─ workflow.md               內容流程、獲客流程與退回關卡
│  ├─ data-contract.md          研究、來源、偏好與提案格式
│  ├─ weekly-report.md          本期旅遊情報與業務訓練講義
│  └─ content-factory-run.md    本次範圍與完成證據
├─ research/
│  ├─ travel-data.json          正式資料集，首批 9 筆官方研究
│  ├─ sources.md               官方來源、查詢日期與限制
│  └─ examples/research.mock.json  獨立模擬研究範例
├─ templates/
│  ├─ research-brief.md         任務書
│  ├─ handoff.md                各階段交接單
│  ├─ customer-preferences.json 去識別模擬需求
│  └─ proposal.md               旅遊提案範本
├─ slides/outline.md            8張圖片式行銷簡報大綱
├─ video/
│  ├─ storyboard.md             30 秒分鏡範本
│  └─ prompts.md                生成提示詞填寫規則
├─ site/
│  ├─ index.html                靜態起始頁
│  └─ data/mock-plans.json      模擬商品資料容器，目前為空
├─ proposals/README.md          提案存放與命名規則
├─ qa/acceptance.md             驗收清單與初始化結果
├─ scripts/validate-project.ps1 結構與基本資料規則檢查
└─ content-runs/README.md       各期歷程與交接單存放說明
```

## 運作方式

旅遊研究員 → 來源關卡 → 週報編輯 → 內容關卡 → 簡報企劃／影片企劃／網站工程師 → 驗收員 → 承辦人審查與授權發布。沒有多 Agent 環境時，依同一順序由一個 Agent 執行即可。

網站日後承接的旅客流程：看情報 → 選旅伴、出發日、天數、地區、預算與風格 → 看推薦理由及限制 → 產生需求摘要 → 承辦人核價與確認 → 正式提案。當前僅定義流程，尚未實作推薦或收件。

未來可觀察指標：情報閱讀、推薦開始／完成、諮詢意向、有效諮詢、提案與成交。這是量測規劃，尚無追蹤碼、真實數據或成效承諾。

## 資料與安全

- 事實須有來源與查詢日期；不確定內容寫「待確認」。資料規則見 [資料契約](docs/data-contract.md)。
- `research/travel-data.json` 留給真實資料；模擬研究與模擬商品獨立存放，不能當成可售行程。
- 不提交密碼、API Key、私人客戶資料。前端不存秘密；Git 提交前檢查暫存差異。
- Git版本管理與私人GitHub儲存庫設定見下方；未啟用排程、寄信、收集真實名單或部署。正式串接 CRM、分析、報價與收單前需補需求與驗收。

完整驗收紀錄見 [qa/acceptance.md](qa/acceptance.md)。結構檢查通過不代表真實來源、網站功能或商業成效已驗證。


## 旅行社行銷簡報（GPT圖片式）

- [直接開啟HTML](slides.html)：8張，桌面16:9；左右鍵切換、F／按鈕全螢幕，點圖或「放大」查看細節。
- [圖片式PPTX](outputs/台灣旅遊情報員_GPT圖片式行銷簡報_20261205_v2.pptx)：8頁，主體文字嵌於圖片內，來源註記與講者備註另保留。
- [HTML完整包](outputs/台灣旅遊情報員_GPT圖片式_HTML完整包_20261205.zip)：含8張原圖、HTML、大綱、提示詞及引用的本機文件；搬移時可整包解壓後開啟slides.html。
- [內容大綱](slides/outline.md)、[GPT提示詞組](slides/gpt-image-prompts.json)；原圖位於slides/assets/gpt/。

所有主畫面皆使用內建image_gen生成，標示為情境示意，非景點實拍。來源沿用2026-12-05研究快照，沒有新增市場統計、實績或服務保證。第2張需求為假設，第6、7張為提案。手機可放大圖片或開啟文字面板。

更新HTML可執行 `python scripts/build-image-slides.py`。圖片式PPTX建置腳本為scripts/build-image-pptx.mjs，需安裝 Codex 桌面版的簡報執行環境及簡報工具。在根目錄執行 `node scripts/build-image-pptx.mjs`，會另存至 `.build/slides/gpt-隨機識別碼/delivery/travel-slides.pptx`。為避免 Windows 在輸出預覽圖後異常結束，重建只生成簡報與驗收資料。逐頁原圖可從 `slides/assets/gpt/` 開啟。若位置不同，可設定 `CODEX_RUNTIME_DEPS` 指向含 node、python 的 dependencies 目錄，以及 `CODEX_PRESENTATIONS_SKILL` 指向含 container_tools 的簡報技能目錄。scripts/build-slides.py保留舊文字版建置方式，非目前交付版本。

已驗：Edge本機瀏覽器360／768／1440像素、切換、全螢幕、放大、文字面板、複製與8頁檢查，以及PPTX逐頁渲染與結構。未做原生PowerPoint、實體手機或正式發布驗收。


## GitHub版本保存

本專案於 2026-12-16 整理為公開版。儲存庫 `ian09270927/travel-ai-agent-20261205`，保存2026-12-05版本。先前同名公開儲存庫 `travel-ai-agent` 為另一個10月版本，保持原狀。

上傳內容包含專案規則、來源研究、週報、HTML、8張GPT原圖、生成腳本、大綱及兩個最終交付檔。忽略本機建置、瀏覽器測試輸出、各期快照及私人／環境設定。詳細執行快照保留在本機content-runs/，不隨Git提交。

本次只上傳GitHub，沒有啟用GitHub Pages或部署服務。網頁入口為 `slides.html`，網站起始頁為 `site/index.html`；推薦系統與正式收單尚未建置。
