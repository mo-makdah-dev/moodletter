import { test as base, expect, type Page } from "@playwright/test";

const test = base.extend<{ localOnly: void }>({
  localOnly: [async ({ context }, use) => {
    const unexpected: string[] = [];
    const errors: string[] = [];
    const watchPage = (page: Page) => page.on("pageerror", (error) => errors.push(error.message));
    context.pages().forEach(watchPage);
    context.on("page", watchPage);
    context.on("request", (request) => { if (new URL(request.url()).origin !== "http://127.0.0.1:4173") unexpected.push(request.url()); });
    await context.route("**/*", (route) => new URL(route.request().url()).origin === "http://127.0.0.1:4173" ? route.continue() : route.abort("internetdisconnected"));
    await use();
    expect(unexpected, "No outbound network requests").toEqual([]);
    expect(errors, "No uncaught browser errors").toEqual([]);
  }, { auto: true }],
});

const card = (page: Page, title: string) => page.getByLabel(`Campaign ${title}`, { exact: true });
async function seed(page: Page) {
  await page.goto("/campaigns");
  await page.getByRole("button", { name: "Load synthetic demo" }).click();
  await expect(page.getByRole("heading", { name: "Community bulletin", exact: true })).toBeVisible();
}

test("saved drafts reopen, edit, duplicate, preview, and delete after refresh", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Celebration/ }).click();
  await page.getByLabel("Newsletter Title", { exact: true }).fill("Fictional saved draft");
  await page.getByLabel("Newsletter Content", { exact: true }).fill("Line one\nLine two");
  await page.getByLabel("Action Label", { exact: true }).fill("Read demo");
  await page.getByLabel("Action URL", { exact: true }).fill("https://example.com/demo");
  await page.getByRole("button", { name: "Select color 2" }).click();
  await page.getByRole("button", { name: "Save Draft", exact: true }).click();
  await page.reload();
  await expect(card(page, "Fictional saved draft").getByText("Draft", { exact: true })).toBeVisible();
  await card(page, "Fictional saved draft").getByRole("link", { name: "Edit", exact: true }).click();
  await expect(page.getByLabel("Newsletter Content", { exact: true })).toHaveValue("Line one\nLine two");
  await expect(page.getByRole("button", { name: "Select color 2" })).toHaveClass(/ring-2/);
  await page.getByLabel("Newsletter Title", { exact: true }).fill("Edited fictional draft");
  await page.getByRole("button", { name: "Save Draft", exact: true }).click();
  await card(page, "Edited fictional draft").getByRole("button", { name: "Duplicate", exact: true }).click();
  await expect(card(page, "Edited fictional draft (copy)")).toBeVisible();
  await card(page, "Edited fictional draft").getByRole("link", { name: "Details & Preview" }).click();
  await expect(page.getByRole("region", { name: "Newsletter preview" })).toContainText("Line one");
  await expect(page.getByText("No engagement events.")).toBeVisible();
  await page.getByRole("link", { name: "Back to Campaigns" }).click();
  page.once("dialog", (dialog) => dialog.accept());
  await card(page, "Edited fictional draft").getByRole("button", { name: "Delete", exact: true }).click();
  await page.reload();
  await expect(card(page, "Edited fictional draft")).toHaveCount(0);
  await expect(card(page, "Edited fictional draft (copy)")).toBeVisible();
});

test("synthetic seed, campaign filters, comparison, and mobile layouts use actual stored data", async ({ page }) => {
  await seed(page);
  await expect(page.getByText("4 unique recipients", { exact: false })).toBeVisible();
  await card(page, "Community bulletin").getByLabel("Compare", { exact: true }).check();
  await card(page, "Open studio invitation").getByLabel("Compare", { exact: true }).check();
  const comparison = page.getByRole("table");
  await expect(comparison.getByRole("row").filter({ hasText: "Community bulletin" })).toContainText("67%");
  await expect(comparison.getByRole("row").filter({ hasText: "Open studio invitation" })).toContainText("100%");
  await page.screenshot({ path: ".verification/screenshots/dashboard.png", fullPage: true });
  await page.getByLabel("Filter campaign status").selectOption("draft");
  await expect(card(page, "Next edition draft")).toBeVisible();
  await expect(card(page, "Community bulletin")).toHaveCount(0);
  await page.getByLabel("Filter campaign status").selectOption("all");
  await page.getByLabel("Search campaigns").fill("studio");
  await expect(card(page, "Open studio invitation")).toBeVisible();
  await expect(card(page, "Community bulletin")).toHaveCount(0);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/recipients");
  await expect(page.getByRole("heading", { name: "Recipient Groups" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: ".verification/screenshots/recipients-mobile.png", fullPage: true });
  await page.goto("/?campaign=demo-campaign-3");
  await expect(page.getByLabel("Newsletter Title", { exact: true })).toHaveValue("Next edition draft");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: ".verification/screenshots/builder-mobile.png", fullPage: true });
});

test("recipient editing, reserved-domain validation, search, assignment, and group filtering persist", async ({ page }) => {
  await seed(page);
  await page.goto("/recipients");
  await page.getByLabel("Filter recipient group").selectOption("demo-readers");
  await page.getByRole("button", { name: "3 users", exact: true }).click();
  await page.getByRole("button", { name: "Edit Sam Example", exact: true }).click();
  await page.getByLabel("Recipient Name").fill("Sam Fictional");
  await page.getByLabel("Recipient Email").fill("sam.fictional@example.org");
  await page.getByRole("button", { name: "Save Recipient" }).click();
  await page.getByLabel("Recipient Name").fill("Duplicate Example");
  await page.getByLabel("Recipient Email").fill("sam.fictional@example.org");
  await page.getByRole("button", { name: "Add", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("already in the group");
  await page.getByLabel("Recipient Email").fill("fictional@invalid.invalid");
  await page.getByRole("button", { name: "Add", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("fictional recipient");
  await page.getByLabel("Search group recipients").fill("Sam Fictional");
  await expect(page.getByText("sam.fictional@example.org", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Edit Robin Example" })).toHaveCount(0);
  await page.getByRole("button", { name: "Close", exact: true }).click();
  await page.reload();
  await page.getByLabel("Search recipients and groups").fill("sam.fictional@example.org");
  await expect(page.getByRole("heading", { name: "Demo Readers", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Demo Events", exact: true })).toHaveCount(0);
  await page.getByLabel("Search recipients and groups").clear();
  await page.getByLabel("Filter recipient group").selectOption("demo-events");
  await page.getByRole("button", { name: "2 users", exact: true }).click();
  await page.getByLabel("Existing recipient").selectOption("demo-sam");
  await page.getByRole("button", { name: "Assign to Group" }).click();
  await expect(page.getByText("sam.fictional@example.org", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Close", exact: true }).click();
  await page.reload();
  await page.getByLabel("Filter recipient group").selectOption("demo-events");
  await expect(page.getByRole("button", { name: "3 users", exact: true })).toBeVisible();
});

test("draft delivery deduplicates audience and simulated edits retain engagement", async ({ page }) => {
  await seed(page);
  await card(page, "Next edition draft").getByRole("link", { name: "Edit", exact: true }).click();
  await page.getByRole("combobox").click();
  await page.getByRole("option", { name: "Demo Events (2 users)" }).click();
  await page.getByRole("button", { name: "Send", exact: true }).click();
  const sent = card(page, "Next edition draft");
  await expect(sent.getByText("4 recipients", { exact: true })).toBeVisible();
  const popupPromise = page.context().waitForEvent("page");
  await sent.getByRole("link", { name: "Visit Link" }).first().click();
  const preview = await popupPromise;
  await expect(preview.getByText("Local simulated recipient preview.", { exact: false })).toBeVisible();
  await preview.getByRole("link", { name: "Explore the demo", exact: true }).click();
  await preview.reload();
  await preview.close();
  await page.reload();
  await sent.getByRole("link", { name: "Edit", exact: true }).click();
  await page.getByLabel("Newsletter Content", { exact: true }).fill("Updated simulated copy");
  await page.getByRole("button", { name: "Save Changes" }).click();
  await sent.getByRole("link", { name: "Details & Preview" }).click();
  await expect(page.getByText("Simulated · 4 recipients · 1 opens · 1 clicks", { exact: false })).toBeVisible();
  await expect(page.getByRole("listitem").filter({ hasText: "local-preview" })).toHaveCount(2);
  await expect(page.getByRole("region", { name: "Newsletter preview" })).toContainText("Updated simulated copy");
  await page.screenshot({ path: ".verification/screenshots/campaign-preview.png", fullPage: true });
});

test("legacy browser storage migrates without losing campaigns or contact groups", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("groups-storage", JSON.stringify({ state: { groups: [{ id: "legacy-group", name: "Legacy Demo", description: "Synthetic", users: [{ id: "legacy-user", name: "Legacy Example", email: "legacy@example.com" }] }] }, version: 0 }));
    localStorage.setItem("campaigns-storage", JSON.stringify({ state: { campaigns: [{ id: "legacy-campaign", createdAt: "2026-01-01T12:00:00.000Z", chosenTheme: "informative", email: { title: "Legacy fictional campaign", content: "Preserved", actionLabel: "Explore", actionUrl: "https://example.org" }, theme: { mainColor: "#2563EB", secondaryColor: "#60A5FA", textColor: "white", icon: {} }, links: [{ id: "legacy-link", groupId: "legacy-group", userId: "legacy-user", userEmail: "legacy@example.com", opened: true, ctaClicked: true }] }] }, version: 0 }));
  });
  await page.goto("/campaigns/legacy-campaign");
  await expect(page.getByText("Simulated · 1 recipients · 1 opens · 1 clicks", { exact: false })).toBeVisible();
  await expect(page.getByRole("listitem").filter({ hasText: "legacy-simulation" })).toHaveCount(2);
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem("campaigns-storage")!));
  expect(stored.version).toBe(1);
  expect(stored.state.campaigns[0].theme.icon).toBeUndefined();
  expect(stored.state.campaigns[0].groupIds).toEqual(["legacy-group"]);
});

test("storage failures are visible and corrupt values are preserved", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("groups-storage", "not-json"));
  await page.goto("/campaigns");
  await expect(page.getByRole("alert")).toContainText("Saved data could not be read");
  await page.getByRole("button", { name: "Load synthetic demo" }).click();
  expect(await page.evaluate(() => localStorage.getItem("groups-storage"))).toBe("not-json");
});

test("quota failures never masquerade as successful persistence", async ({ page }) => {
  await page.addInitScript(() => { Storage.prototype.setItem = () => { throw new DOMException("Test quota", "QuotaExceededError"); }; });
  await page.goto("/");
  await page.getByRole("button", { name: /Informative/ }).click();
  await page.getByLabel("Newsletter Title", { exact: true }).fill("Memory-only fictional draft");
  await page.getByRole("button", { name: "Save Draft", exact: true }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Browser storage is unavailable" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Newsletter Builder" })).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem("campaigns-storage"))).toBeNull();
});
