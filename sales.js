//台灣營業稅要怎麼計算
//營業稅率為5%
//計算公式：營業稅 = 銷售金額 * 營業稅率
//回傳是否需要申報,如果銷售金額超過100萬元，則需要申報,否則不需要申報
//要申報的話，還要回傳申報金額,申報金額 = 銷售金額 * 營業稅率
function calculateSalesTax(salesAmount) {
    const taxRate = 0.05; // 營業稅率為5%
    const taxAmount = salesAmount * taxRate; // 計算營業稅金額
    const needsDeclaration = salesAmount > 1000000; // 銷售金額是否超過100萬元，需不需要申報
    return {
        needsDeclaration: needsDeclaration, // 回傳是否需要申報
        taxAmount: needsDeclaration ? taxAmount : 0 // 需要申報時回傳稅額，否則回傳0
    };
}
//測試
const salesAmount1 = 500000; //不需要申報
const salesAmount2 = 1500000; //需要申報
console.log(calculateSalesTax(salesAmount1));
console.log(calculateSalesTax(salesAmount2));