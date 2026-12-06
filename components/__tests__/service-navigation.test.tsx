import { fireEvent, render, screen, within } from "@testing-library/react";
import Home from "@/app/page";
import { metadata as supportMetadata } from "@/app/support/page";
import { metadata as termsMetadata } from "@/app/support/terms/page";
import { LanguageProvider } from "@/lib/i18n-context";

jest.mock("@/components/github-contributions", () => ({
  GithubContributions: () => <section aria-label="Activity calendars" />,
}));

describe("Homepage service navigation", () => {
  afterEach(() => {
    localStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  it.each([
    { language: "en", title: "Services I offer.", action: "Explore technical advice" },
    { language: "ja", title: "提供しているサービス。", action: "技術相談の詳細を見る" },
    { language: "zh", title: "我提供的服务。", action: "了解咨询服务" },
  ])("links to both services in $language without duplicating the plans", async ({ language, title, action }) => {
    window.history.replaceState(null, "", `/?lang=${language}`);
    render(<LanguageProvider><Home /></LanguageProvider>);

    const services = await screen.findByRole("region", { name: title });
    expect(within(services).getByRole("heading", { level: 3, name: "入札ねこ" })).toBeVisible();
    expect(within(services).getAllByRole("link")).toHaveLength(2);
    const procurementLink = within(services).getByRole("link", { name: "入札ねこ｜官公庁のIT入札情報", exact: true });
    expect(procurementLink).toHaveAttribute("href", "https://nyusatsuneko.jp/");
    expect(procurementLink).toHaveAttribute("target", "_blank");
    expect(procurementLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(within(services).getByRole("link", { name: action })).toHaveAttribute("href", `/support?lang=${language}`);
    expect(screen.queryByRole("article", { name: "Casual" })).not.toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Activity calendars" })).toBeInTheDocument();
    expect(document.getElementById("experience")).toBeInTheDocument();
    expect(document.getElementById("support-plans")).toBeInTheDocument();
  });

  it("updates the advisory destination when the homepage language changes", async () => {
    render(<LanguageProvider><Home /></LanguageProvider>);
    await screen.findByRole("heading", { name: "Services I offer." });
    fireEvent.click(screen.getAllByRole("button", { name: "中文", exact: true })[0]);
    expect(screen.getByRole("link", { name: "了解咨询服务" })).toHaveAttribute("href", "/support?lang=zh");
  });

  it("allows indexing the advisory page while keeping draft terms out of search", () => {
    expect(supportMetadata.robots).toEqual({ index: true, follow: true });
    expect(termsMetadata.robots).toEqual({ index: false, follow: false });
    expect(supportMetadata.alternates?.canonical).toBe("/support");
  });
});
