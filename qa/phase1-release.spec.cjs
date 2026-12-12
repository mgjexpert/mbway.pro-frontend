const { test, expect } = require("@playwright/test");

test("A+A+B keeps one stable checkout request and shows verified order status", async ({ page }) => {
  const orderId = "30000000-0000-4000-8000-000000000001";
  const requests = [];
  let verified = false;
  await page.route("**/api/me", route => route.fulfill({
    json: { data: { merchant: { status: "DEMO", display_name: "QA", is_demo: true } } },
  }));
  await page.route("**/api/licenses/me", route => route.fulfill({ json: { data: [] } }));
  await page.route("**/api/plans", route => route.fulfill({
    json: { data: { plans: [
      { code: "D0_LIMITED", name: "D0 Limited", current_price_eur: 100, original_price_eur: 100, discount_percent: 0 },
      { code: "D0_UNLIMITED", name: "D0 Unlimited", current_price_eur: 250, original_price_eur: 250, discount_percent: 0 },
    ] } },
  }));
  await page.route("**/api/billing/checkout", route => {
    requests.push(route.request().postDataJSON());
    return route.fulfill({ status: 202, json: { data: {
      order_id: orderId, payment_id: "fixture", status: "PENDING_PAYMENT",
      payment_status: "VERIFYING", amount_eur: 450, amount_brl: 2700, fx_rate: 6, pix: {},
    } } });
  });
  await page.route("**/api/billing/orders/*", route => route.fulfill({
    json: { data: { id: orderId, status: verified ? "PAID" : "PENDING_PAYMENT",
      final_amount_eur: 450, amount_brl: 2700, fx_rate: 6,
      payment: { id: "fixture", status: verified ? "CONFIRMED" : "VERIFYING" },
    } },
  }));
  await page.route("**/api/billing/orders/*/reconcile", route => {
    expect(route.request().method()).toEqual("POST");
    verified = true;
    return route.fulfill({ json: { data: { order_id: orderId, checked: true } } });
  });

  await page.goto("/dashboard/reservations");
  await page.getByLabel(/D0 Limited —/).fill("2");
  await page.getByLabel(/D0 Unlimited —/).fill("1");
  await page.getByLabel("Nome do pagador").fill("Pessoa QA");
  await page.getByLabel("CPF do pagador").fill("00000000000");
  await page.getByRole("button", { name: /Continuar para pagamento PIX/ }).click();
  await expect(page.getByText("Estado do pagamento: VERIFYING")).toBeVisible();
  expect(requests).toHaveLength(1);
  expect(requests[0].request_id).toMatch(/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i);
  expect(requests[0].items).toEqual([
    { tier_code: "D0_LIMITED", quantity: 2 },
    { tier_code: "D0_UNLIMITED", quantity: 1 },
  ]);
  await expect(page.getByText(/Pagamento em verificação/)).toBeVisible();
  await page.getByRole("button", { name: "Verificar pagamento" }).click();
  await expect(page.getByText("Pagamento confirmado.", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Nova compra" })).toBeVisible();
  expect(requests).toHaveLength(1);
});
