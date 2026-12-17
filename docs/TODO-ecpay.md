# 待辦：課程完成後改用綠界（ECPay）

**觸發時機：** Course 2 全部 milestone 完成、準備向台灣使用者真實收款時。

## 背景
- 目前 M2 點數付款用 Stripe **Sandbox**（帳號國家選香港，未啟用 Payments，不做商家驗證）。
- Stripe 不支援台灣商家開戶，正式收款需改用綠界。

## 要做的事
1. 重寫 skills：`m2-stripe-credits-prerequisites`、`m2-stripe-credits`、`m2-stripe-credits-checklist`、`stripe-best-practice` → 綠界版本。
2. 價格改存 Supabase（`credit_products`），不再依賴 Stripe Price。
3. 重寫 `/api/credits/checkout`（產生綠界 AIO 表單 + CheckMacValue SHA256）。
4. 重寫付款通知路由（驗 CheckMacValue、冪等、回傳 `1|OK`）。
5. `credit_transactions.stripe_payment_intent_id` 改為通用欄位（如 `provider_trade_no`），保留唯一索引。
6. 先用綠界公開測試商店驗證，再申請正式商店。

不需改：`/credits` 頁、EC2 worker 扣點、`/api/jobs` 餘額檢查。
