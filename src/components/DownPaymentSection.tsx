import React from "react";
import { BOOKING_LINKS } from "@/lib/bookingLinks";

export default function DownPaymentSection() {
  return (
    <section
      aria-label="Texas Down Payment Assistance Programs"
      style={{
        backgroundColor: "var(--cl-stone)",
        color: "var(--cl-charcoal)",
        padding: "80px 24px",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      <div style={{ maxWidth: "1180px", margin: "0 auto" }}>
        {/* Eyebrow */}
        <p
          style={{
            fontSize: "11px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--cl-cognac-ink)",
            marginBottom: "20px",
            fontWeight: 500,
          }}
        >
          Down Payment Assistance · Texas · All Credit Profiles
        </p>

        {/* Headline */}
        <h2
          style={{
            fontFamily: "'Lora', serif",
            fontSize: "clamp(28px, 4vw, 46px)",
            fontWeight: 700,
            lineHeight: 1.15,
            marginBottom: "20px",
            maxWidth: "720px",
          }}
        >
          Texas Has Serious Down Payment Help Available.{" "}
          <span style={{ color: "var(--cl-cognac-ink)" }}>Most Buyers Never Hear About It.</span>
        </h2>

        {/* Intro line */}
        <p
          style={{
            fontSize: "16px",
            lineHeight: 1.65,
            color: "var(--cl-taupe-strong)",
            maxWidth: "640px",
            marginBottom: "52px",
          }}
        >
          Texas has more than a dozen active DPA programs — and most buyers find
          out about them after it's too late. Here are the three we place clients
          in most often, and the credit floor that applies to each.
        </p>

        {/* Two-column layout: CTA left, action buttons right */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: "40px 60px",
            alignItems: "start",
          }}
        >
          {/* Single CTA button */}
          <div>
            <a
              href="/down-payment-assistance-texas"
              style={{
                display: "inline-block",
                backgroundColor: "transparent",
                color: "var(--cl-olive)",
                padding: "16px 32px",
                borderRadius: 0,
                fontWeight: 700,
                fontSize: "15px",
                textDecoration: "none",
                border: "1px solid var(--cl-olive)",
                transition: "background-color 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.backgroundColor = "var(--cl-taupe-strong)";
                (e.target as HTMLElement).style.borderColor = "var(--cl-line-strong)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.backgroundColor = "transparent";
                (e.target as HTMLElement).style.borderColor = "var(--cl-line-strong)";
              }}
            >
              See All Texas DPA Programs →
            </a>
          </div>

          {/* CTAs */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              minWidth: "200px",
            }}
          >
            <a
              href={BOOKING_LINKS.homebuyer}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                backgroundColor: "var(--cl-white)",
                color: "var(--cl-charcoal)",
                textAlign: "center",
                padding: "16px 28px",
                borderRadius: 0,
                fontWeight: 700,
                fontSize: "15px",
                textDecoration: "none",
                letterSpacing: "0.01em",
                transition: "background-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.backgroundColor = "var(--cl-ivory)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.backgroundColor = "var(--cl-white)";
              }}
            >
              See If I Qualify
            </a>
            <a
              href="https://scl.my1003app.com/554554/register?time=1775490954917"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                backgroundColor: "var(--cl-olive)",
                color: "var(--cl-white)",
                textAlign: "center",
                padding: "16px 28px",
                borderRadius: 0,
                fontWeight: 700,
                fontSize: "15px",
                textDecoration: "none",
                letterSpacing: "0.01em",
                transition: "background-color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.backgroundColor = "var(--cl-cognac)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.backgroundColor = "var(--cl-cognac)";
              }}
            >
              Apply Now
            </a>
            <p
              style={{
                fontSize: "12px",
                color: "var(--cl-taupe-strong)",
                textAlign: "center",
                margin: 0,
                lineHeight: 1.5,
              }}
            >
              Programs available starting
              <br />
              at 580 credit score
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}