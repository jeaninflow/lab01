# sales.js 文件說明

## 檔案摘要
本檔案提供一個用於計算台灣營業稅（5%）的簡單函式 `calculateSalesTax`，並示範如何使用該函式進行測試。

## 主要函式
### `calculateSalesTax(salesAmount)`

- 參數：
  - `salesAmount`（Number）：銷售金額（新台幣）。
- 行為：
  - 依照固定稅率 5% 計算營業稅金額。
  - 若銷售金額超過 1,000,000（100 萬），視為「需要申報」。
- 回傳值（Object）：
  - `needsDeclaration`（Boolean）：是否需要申報（`true` 或 `false`）。
  - `taxAmount`（Number）：申報時的稅額；若不需要申報則為 `0`。

計算公式：營業稅 = 銷售金額 * 0.05

## 使用範例
在 `sales.js` 中，已示範兩組測試：

```js
const salesAmount1 = 500000; // 不需要申報
const salesAmount2 = 1500000; // 需要申報

console.log(calculateSalesTax(salesAmount1));
// 範例輸出: { needsDeclaration: false, taxAmount: 0 }

console.log(calculateSalesTax(salesAmount2));
// 範例輸出: { needsDeclaration: true, taxAmount: 75000 }
```

## 注意事項
- 稅率固定為 5%（0.05），若稅率或門檻變動，請同步更新程式碼中的常數。
- 輸入未驗證：若呼叫方可能傳入非數字或負值，建議在呼叫前或函式內加入輸入檢查與錯誤處理。

## 建議改進
- 可加入輸入型別與範圍檢查，並回傳錯誤訊息或丟出例外。
- 若要支援不同稅率或申報門檻，可改為接受額外參數或使用設定物件。

## 如何執行
在命令列中使用 Node.js 執行：

```bash
node sales.js
```
