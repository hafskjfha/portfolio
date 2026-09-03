import { render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";

import messages from "../../../../messages/en.json";
import AboutPage from "./page";

describe("AboutPage", () => {
  it("shows each competitive-programming profile with its username and external link", () => {
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <AboutPage />
      </NextIntlClientProvider>,
    );

    const profiles = screen.getByRole("heading", { name: "Profiles" }).parentElement;

    expect(profiles).not.toBeNull();

    const codeforcesLink = within(profiles!).getByRole("link", { name: /Codeforces.*jtw7913/i });
    const atCoderLink = within(profiles!).getByRole("link", { name: /AtCoder.*jtw7913/i });

    expect(codeforcesLink).toHaveAttribute("href", "https://codeforces.com/profile/jtw7913");
    expect(codeforcesLink).toHaveAttribute("target", "_blank");
    expect(atCoderLink).toHaveAttribute("href", "https://atcoder.jp/users/jtw7913");
    expect(atCoderLink).toHaveAttribute("target", "_blank");
  });
});
