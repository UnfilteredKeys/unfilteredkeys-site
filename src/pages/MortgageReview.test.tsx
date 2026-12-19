import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import MortgageReview from "./MortgageReview";

// Every submission in this file goes to a mocked fetch; nothing reaches Netlify.
const fetchMock = vi.fn();

const setPrivacySignals = (gpc: boolean | undefined, dnt: string | null = null) => {
  Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: gpc });
  Object.defineProperty(navigator, "doNotTrack", { configurable: true, value: dnt });
};

const renderPage = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/mortgage-review"]}>
        <MortgageReview />
      </MemoryRouter>
    </HelmetProvider>,
  );

const form = () => document.querySelector<HTMLFormElement>('form[name="mortgage-review"]')!;
const box = (name: string) => form().querySelector<HTMLInputElement>(`input[name="${name}"]`)!;

const fillRequired = () => {
  fireEvent.change(screen.getByLabelText(/First name/), { target: { value: "Test" } });
  fireEvent.change(screen.getByLabelText(/Email address/), { target: { value: "test@example.com" } });
  fireEvent.click(box("contactConsent"));
};

const submit = () => fireEvent.submit(form());

const posted = () => {
  expect(fetchMock).toHaveBeenCalledTimes(1);
  const [url, init] = fetchMock.mock.calls[0];
  expect(url).toBe("/");
  expect(init.method).toBe("POST");
  expect(init.headers).toEqual({ "Content-Type": "application/x-www-form-urlencoded" });
  return Object.fromEntries(new URLSearchParams(init.body as string));
};

beforeEach(() => {
  fetchMock.mockReset();
  fetchMock.mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", fetchMock);
  localStorage.clear();
  sessionStorage.clear();
  document.cookie = "__obref=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  setPrivacySignals(undefined);
  window.history.replaceState(null, "", "/mortgage-review");
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Mortgage Review request form", () => {
  it("posts the Netlify form and shows the thank-you message on success", async () => {
    renderPage();
    fillRequired();
    fireEvent.click(screen.getByLabelText("Property taxes increased"));
    submit();

    expect(await screen.findByRole("heading", { name: /I’ve received your request/ })).toBeInTheDocument();
    const data = posted();
    expect(data).toMatchObject({
      "form-name": "mortgage-review",
      firstName: "Test",
      email: "test@example.com",
      contactConsent: "yes",
      contactPreference: "Email",
      concerns: "Property taxes increased",
      marketingConsent: "no",
      measurementConsent: "no",
      measurementOptOut: "no",
      sourceUrl: `${window.location.origin}/mortgage-review`,
      source: "direct",
      "bot-field": "",
    });
    expect(data).not.toHaveProperty("openaiOppref");
    expect(data).not.toHaveProperty("openaiObref");
  });

  it("keeps the form, shows the error and allows another attempt when the server rejects it", async () => {
    fetchMock.mockResolvedValueOnce({ ok: false, status: 500 });
    renderPage();
    fillRequired();
    submit();

    expect(await screen.findByRole("alert")).toHaveTextContent("Something went wrong. Please try again");
    expect(screen.queryByRole("heading", { name: /I’ve received your request/ })).not.toBeInTheDocument();
    expect(localStorage.length).toBe(0);
    expect(screen.getByRole("button", { name: "Request a Mortgage Review" })).toBeEnabled();

    submit();
    expect(await screen.findByRole("heading", { name: /I’ve received your request/ })).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("shows the error when the network fails", async () => {
    fetchMock.mockRejectedValueOnce(new Error("offline"));
    renderPage();
    fillRequired();
    submit();

    expect(await screen.findByRole("alert")).toHaveTextContent("Something went wrong.");
  });

  it("rejects an invalid email without sending anything", () => {
    renderPage();
    fireEvent.change(screen.getByLabelText(/Email address/), { target: { value: "not-an-email" } });
    submit();

    expect(screen.getByRole("alert")).toHaveTextContent("Please enter a valid email address.");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends only one request when the form is submitted twice quickly", async () => {
    renderPage();
    fillRequired();
    submit();
    submit();

    await screen.findByRole("heading", { name: /I’ve received your request/ });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("requires contact consent and leaves both optional consents unchecked by default", () => {
    renderPage();

    expect(box("contactConsent")).toBeRequired();
    expect(box("marketingConsent")).not.toBeRequired();
    expect(box("measurementConsent")).not.toBeRequired();
    expect(box("contactConsent")).not.toBeChecked();
    expect(box("marketingConsent")).not.toBeChecked();
    expect(box("measurementConsent")).not.toBeChecked();

    fireEvent.change(screen.getByLabelText(/First name/), { target: { value: "Test" } });
    fireEvent.change(screen.getByLabelText(/Email address/), { target: { value: "test@example.com" } });
    expect(form().checkValidity()).toBe(false);
    fireEvent.click(box("contactConsent"));
    expect(form().checkValidity()).toBe(true);
  });

  it("withholds ad references unless measurement consent is given", async () => {
    window.history.replaceState(null, "", "/mortgage-review?oppref=click-123");
    document.cookie = "__obref=browser-456; path=/";
    renderPage();
    fillRequired();
    fireEvent.click(box("marketingConsent"));
    submit();

    await screen.findByRole("heading", { name: /I’ve received your request/ });
    const data = posted();
    expect(data.marketingConsent).toBe("yes");
    expect(data.measurementConsent).toBe("no");
    expect(data).not.toHaveProperty("openaiOppref");
    expect(data).not.toHaveProperty("openaiObref");
  });

  it("includes ad references only after measurement consent", async () => {
    window.history.replaceState(null, "", "/mortgage-review?oppref=click-123");
    document.cookie = "__obref=browser-456; path=/";
    renderPage();
    fillRequired();
    fireEvent.click(box("measurementConsent"));
    submit();

    await screen.findByRole("heading", { name: /I’ve received your request/ });
    expect(posted()).toMatchObject({
      measurementConsent: "yes",
      measurementOptOut: "no",
      openaiOppref: "click-123",
      openaiObref: "browser-456",
      sourceUrl: `${window.location.origin}/mortgage-review`,
    });
  });

  it("honours a browser privacy signal by disabling measurement and sending no references", async () => {
    setPrivacySignals(true);
    window.history.replaceState(null, "", "/mortgage-review?oppref=click-123");
    document.cookie = "__obref=browser-456; path=/";
    renderPage();

    await waitFor(() => expect(box("measurementConsent")).toBeDisabled());
    expect(screen.getByText(/ad measurement is off for this request/)).toBeInTheDocument();
    fillRequired();
    submit();

    await screen.findByRole("heading", { name: /I’ve received your request/ });
    const data = posted();
    expect(data).toMatchObject({ measurementConsent: "no", measurementOptOut: "yes" });
    expect(data).not.toHaveProperty("openaiOppref");
    expect(data).not.toHaveProperty("openaiObref");
  });

  it("passes campaign codes from the address and removes them from the address bar", async () => {
    window.history.replaceState(null, "", "/mortgage-review?utm_source=newsletter&utm_campaign=escrow");
    renderPage();
    await waitFor(() => expect(window.location.search).toBe(""));
    fillRequired();
    submit();

    await screen.findByRole("heading", { name: /I’ve received your request/ });
    expect(posted()).toMatchObject({
      utm_source: "newsletter",
      utm_campaign: "escrow",
      utm_medium: "",
      source: "utm_source=newsletter&utm_campaign=escrow",
    });
  });
});
