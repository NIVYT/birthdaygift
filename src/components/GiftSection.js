import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";

export default function GiftSection() {
  const [step, setStep] = React.useState("closed");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [unlockedKey, setUnlockedKey] = React.useState("");
  const [copied, setCopied] = React.useState(false);

  async function handleUnlock(e) {
    e.preventDefault();
    const trimmed = password.trim();
    if (!trimmed) {
      setError("Enter the passcode Nived sent you!");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/gift", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: trimmed }),
      });
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("application/json")) {
        setError(
          "Unlock endpoint is only active when deployed on Cloudflare Pages (or wrangler pages dev)."
        );
        return;
      }
      const data = await res.json();
      if (!res.ok || !data?.ok || !data?.key) {
        setError(data?.error || "Wrong passcode — try again!");
        return;
      }
      setUnlockedKey(data.key);
      setStep("open");
      setPassword("");
    } catch {
      setError("Could not reach the unlock server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleCopy() {
    if (!unlockedKey) return;
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    };
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(unlockedKey).then(done).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
    function fallbackCopy() {
      try {
        const ta = document.createElement("textarea");
        ta.value = unlockedKey;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        done();
      } catch {
        // Clipboard unavailable
      }
    }
  }

  return /*#__PURE__*/ _jsxs("div", {
    className: "ansh-gift-section",
    "data-framer-name": "05 • Birthday gift",
    children: [
      /*#__PURE__*/ _jsxs("div", {
        className: "ansh-gift-header",
        children: [
          /*#__PURE__*/ _jsx("p", {
            className: "ansh-gift-eyebrow",
            children: "05 / A GIFT FOR YOU",
          }),
          /*#__PURE__*/ _jsx("h2", {
            className: "ansh-gift-title",
            children: "One more drop in your inventory",
          }),
          /*#__PURE__*/ _jsx("p", {
            className: "ansh-gift-subtitle",
            children:
              "When you’re ready to trade creepers for demons after tonight’s Minecraft run.",
          }),
        ],
      }),
      /*#__PURE__*/ _jsxs("div", {
        className: step === "open" ? "ansh-gift-card is-open" : "ansh-gift-card",
        children: [
          /*#__PURE__*/ _jsx("div", {
            className: "ansh-gift-tape",
            "aria-hidden": "true",
          }),
          /*#__PURE__*/ _jsx("span", {
            className: "ansh-gift-badge",
            children: "GIFT DROP • WINDOWS 10 / XBOX",
          }),
          /*#__PURE__*/ _jsx("p", {
            className: "ansh-gift-hand",
            children: "Picked this up just for you",
          }),
          /*#__PURE__*/ _jsx("h3", {
            className: "ansh-gift-game",
            children: "DOOM Eternal",
          }),
          /*#__PURE__*/ _jsx("p", {
            className: "ansh-gift-platform",
            children: "Windows 10 Digital Game Key (Xbox / Microsoft Store)",
          }),
          step === "open"
            ? /*#__PURE__*/ _jsxs("div", {
                className: "ansh-gift-reveal",
                children: [
                  /*#__PURE__*/ _jsxs("div", {
                    className: "ansh-gift-keybox",
                    children: [
                      /*#__PURE__*/ _jsx("span", {
                        className: "ansh-gift-keylabel",
                        children: "YOUR WINDOWS 10 XBOX KEY",
                      }),
                      /*#__PURE__*/ _jsx("code", {
                        className: "ansh-gift-keycode",
                        children: unlockedKey,
                      }),
                      /*#__PURE__*/ _jsx("span", {
                        className: "ansh-gift-keynote",
                        children: "Ready to redeem on your Microsoft account.",
                      }),
                    ],
                  }),
                  /*#__PURE__*/ _jsxs("div", {
                    className: "ansh-gift-actions",
                    children: [
                      /*#__PURE__*/ _jsx("button", {
                        type: "button",
                        className: "ansh-gift-btn",
                        onClick: handleCopy,
                        children: copied ? "Key copied!" : "Copy game key",
                      }),
                      /*#__PURE__*/ _jsx("button", {
                        type: "button",
                        className: "ansh-gift-btn-ghost",
                        onClick: () => {
                          setStep("closed");
                          setUnlockedKey("");
                          setCopied(false);
                        },
                        children: "Lock gift",
                      }),
                    ],
                  }),
                  /*#__PURE__*/ _jsx("p", {
                    className: "ansh-gift-redeem",
                    children:
                      "Redeem in the Xbox app on Windows 10 or at redeem.microsoft.com.",
                  }),
                  /*#__PURE__*/ _jsx("p", {
                    className: "ansh-gift-signoff",
                    children: "Rip & tear, Ansh — happy birthday! — Nived",
                  }),
                ],
              })
            : step === "prompt"
            ? /*#__PURE__*/ _jsxs("form", {
                className: "ansh-gift-form",
                onSubmit: handleUnlock,
                children: [
                  /*#__PURE__*/ _jsx("label", {
                    className: "ansh-gift-label",
                    htmlFor: "ansh-gift-passcode",
                    children: "Enter the passcode from Nived to reveal your key",
                  }),
                  /*#__PURE__*/ _jsx("input", {
                    id: "ansh-gift-passcode",
                    type: "password",
                    className: "ansh-gift-input",
                    placeholder: "Enter passcode…",
                    value: password,
                    onChange: (ev) => {
                      setPassword(ev.target.value);
                      if (error) setError("");
                    },
                    autoComplete: "off",
                    autoFocus: true,
                  }),
                  error
                    ? /*#__PURE__*/ _jsx("p", {
                        className: "ansh-gift-error",
                        role: "alert",
                        children: error,
                      })
                    : null,
                  /*#__PURE__*/ _jsxs("div", {
                    className: "ansh-gift-actions",
                    children: [
                      /*#__PURE__*/ _jsx("button", {
                        type: "submit",
                        className: "ansh-gift-btn",
                        disabled: loading,
                        children: loading ? "Unlocking…" : "Unlock gift",
                      }),
                      /*#__PURE__*/ _jsx("button", {
                        type: "button",
                        className: "ansh-gift-btn-ghost",
                        onClick: () => {
                          setStep("closed");
                          setError("");
                          setPassword("");
                        },
                        children: "Cancel",
                      }),
                    ],
                  }),
                ],
              })
            : /*#__PURE__*/ _jsxs("div", {
                className: "ansh-gift-closed",
                children: [
                  /*#__PURE__*/ _jsx("button", {
                    type: "button",
                    className: "ansh-gift-btn",
                    onClick: () => setStep("prompt"),
                    children: "Unwrap your gift",
                  }),
                  /*#__PURE__*/ _jsx("p", {
                    className: "ansh-gift-hint",
                    children: "Tap to unlock with your passcode",
                  }),
                ],
              }),
        ],
      }),
    ],
  });
}
