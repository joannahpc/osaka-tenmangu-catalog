關西 17 寺社御守與授與品巡禮目錄。

啟動方式：直接開啟 `index.html`，或透過靜態伺服器提供此資料夾。

瀏覽器內新增的商品、圖片、匯率與購物清單會儲存在使用者自己的瀏覽器。
若要讓所有訪客看到固定修改，請將圖片放進專案並更新網頁設定。

## 資料與圖片

- `shrines-data.js`：17 間寺社的地區、參拜資訊、簡介、亮點與來源。
- `categories.js`：型錄分類及篩選標籤。
- `catalog-items.js`：預設授與品、價格、分類與商品圖片路徑。
- `assets/<shrineId>/`：各寺社專屬的固定圖片資料夾，例如伏見稻荷使用 `assets/fushimi-inari/`。新增圖片後，在 `catalog-items.js` 對應商品加入完整路徑，例如 `imageUrl: 'assets/fushimi-inari/除厄守.png'`。

頁面依序載入寺社資料、分類與商品資料；保留商品 `id` 與 `shrineId`，才能維持購物車和寺社分組正常。
