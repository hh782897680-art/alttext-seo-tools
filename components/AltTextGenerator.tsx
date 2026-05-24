"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  Check,
  Clipboard,
  Download,
  ImageUp,
  Loader2,
  LockKeyhole,
  Sparkles
} from "lucide-react";

type AltTextResult = {
  seoAlt: string;
  accessibilityAlt: string;
  productAlt: string;
  filename: string;
  notes: string;
  demo?: boolean;
};

type UploadedImage = {
  id: string;
  file: File;
  preview: string;
  result?: AltTextResult;
  error?: string;
  status: "queued" | "generating" | "done" | "error";
};

const platforms = [
  "Website",
  "Shopify",
  "WordPress",
  "Etsy",
  "WooCommerce",
  "Blog",
  "SaaS landing page"
];

const freeLimit = Number(process.env.NEXT_PUBLIC_FREE_GENERATION_LIMIT || 5);
const userStorageKey = "alttext_user_email";
const quotaStorageKey = "alttext_free_generations_used";

export function AltTextGenerator() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [platform, setPlatform] = useState("Shopify");
  const [keyword, setKeyword] = useState("");
  const [context, setContext] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [usedGenerations, setUsedGenerations] = useState(0);

  useEffect(() => {
    setUserEmail(window.localStorage.getItem(userStorageKey) || "");
    setUsedGenerations(Number(window.localStorage.getItem(quotaStorageKey) || 0));
  }, []);

  const completedImages = images.filter((image) => image.result);
  const queuedImages = images.filter((image) => !image.result);
  const remainingGenerations = Math.max(0, freeLimit - usedGenerations);

  const uploadLabel = useMemo(() => {
    if (images.length === 0) return "PNG, JPG, WEBP, or non-animated GIF";
    return `${images.length} image${images.length === 1 ? "" : "s"} selected`;
  }, [images.length]);

  function onFileChange(fileList: FileList | null) {
    setError("");
    setCopied("");

    if (!fileList?.length) return;

    const nextImages: UploadedImage[] = [];
    const rejected: string[] = [];

    Array.from(fileList).forEach((file) => {
      if (!file.type.startsWith("image/")) {
        rejected.push(`${file.name} is not an image.`);
        return;
      }

      if (file.size > 8 * 1024 * 1024) {
        rejected.push(`${file.name} is larger than 8 MB.`);
        return;
      }

      nextImages.push({
        id: crypto.randomUUID(),
        file,
        preview: URL.createObjectURL(file),
        status: "queued"
      });
    });

    setImages((current) => [...current, ...nextImages].slice(0, 20));

    if (rejected.length) {
      setError(rejected.join(" "));
    }
  }

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = emailInput.trim().toLowerCase();

    if (!email.includes("@") || email.length < 5) {
      setError("Enter a valid email to use your free credits.");
      return;
    }

    window.localStorage.setItem(userStorageKey, email);
    setUserEmail(email);
    setEmailInput("");
    setError("");
  }

  function signOut() {
    window.localStorage.removeItem(userStorageKey);
    setUserEmail("");
  }

  function updateUsedGenerations(nextValue: number) {
    setUsedGenerations(nextValue);
    window.localStorage.setItem(quotaStorageKey, String(nextValue));
  }

  async function copyText(id: string, text: string) {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    window.setTimeout(() => setCopied(""), 1400);
  }

  async function generateAltText() {
    setError("");
    setCopied("");

    if (!images.length) {
      setError("Upload one or more images first.");
      return;
    }

    if (!userEmail) {
      setError("Sign in with an email to use your free credits.");
      return;
    }

    if (!queuedImages.length) {
      setError("All selected images already have results. Add more images to generate again.");
      return;
    }

    if (queuedImages.length > remainingGenerations) {
      setError(`You have ${remainingGenerations} free generation${remainingGenerations === 1 ? "" : "s"} left. Upgrade for more.`);
      return;
    }

    setLoading(true);
    let successful = 0;

    for (const image of queuedImages) {
      setImages((current) =>
        current.map((item) =>
          item.id === image.id ? { ...item, status: "generating", error: undefined } : item
        )
      );

      const formData = new FormData();
      formData.append("image", image.file);
      formData.append("platform", platform);
      formData.append("keyword", keyword);
      formData.append("context", context);
      formData.append("email", userEmail);

      try {
        const response = await fetch("/api/generate-alt-text", {
          method: "POST",
          body: formData
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Generation failed.");
        }

        successful += 1;
        setImages((current) =>
          current.map((item) =>
            item.id === image.id ? { ...item, result: data, status: "done" } : item
          )
        );
      } catch (err) {
        setImages((current) =>
          current.map((item) =>
            item.id === image.id
              ? {
                  ...item,
                  status: "error",
                  error: err instanceof Error ? err.message : "Generation failed."
                }
              : item
          )
        );
      }
    }

    if (successful > 0) {
      updateUsedGenerations(usedGenerations + successful);
    }

    setLoading(false);
  }

  function removeImage(id: string) {
    setImages((current) => current.filter((image) => image.id !== id));
  }

  function clearImages() {
    setImages([]);
    setError("");
    setCopied("");
  }

  function exportStandardCsv() {
    const rows = completedImages.map((image) => ({
      "Original Filename": image.file.name,
      Platform: platform,
      Keyword: keyword,
      Context: context,
      "SEO Alt Text": image.result?.seoAlt || "",
      "Accessibility Alt Text": image.result?.accessibilityAlt || "",
      "Product Alt Text": image.result?.productAlt || "",
      "Suggested Filename": image.result?.filename || "",
      Notes: image.result?.notes || ""
    }));

    downloadCsv("alt-text-results.csv", rows);
  }

  function exportShopifyCsv() {
    const rows = completedImages.map((image, index) => {
      const handle = slugify(keyword || image.result?.filename || image.file.name);

      return {
        Handle: handle,
        Title: keyword || cleanName(image.file.name),
        "Image Src": "",
        "Image Position": String(index + 1),
        "Image Alt Text": image.result?.productAlt || image.result?.seoAlt || ""
      };
    });

    downloadCsv("shopify-image-alt-text.csv", rows);
  }

  return (
    <section className="tool-panel" aria-label="Alt text generator">
      <div className="tool-header">
        <div className="tool-title">
          <Sparkles size={19} />
          <span>Free generator</span>
        </div>
        <span className="tool-badge">{remainingGenerations} free credits left</span>
      </div>
      <div className="tool-body">
        <label className={`dropzone ${images.length ? "has-preview" : ""}`}>
          {images.length ? (
            <span className="drop-copy light">
              <ImageUp size={30} />
              <strong>Add more images</strong>
              <span>{uploadLabel}</span>
            </span>
          ) : (
            <span className="drop-copy">
              <ImageUp size={30} />
              <strong>Upload images</strong>
              <span>{uploadLabel}</span>
            </span>
          )}
          <input
            type="file"
            multiple
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={(event) => {
              onFileChange(event.target.files);
              event.currentTarget.value = "";
            }}
            aria-label="Upload images"
          />
        </label>

        {images.length ? (
          <div className="upload-list" aria-label="Selected images">
            {images.map((image) => (
              <article className="upload-item" key={image.id}>
                <img className="thumb" src={image.preview} alt="" />
                <div>
                  <strong>{image.file.name}</strong>
                  <span>{image.status}</span>
                  {image.error ? <span className="upload-error">{image.error}</span> : null}
                </div>
                <button className="icon-button" type="button" onClick={() => removeImage(image.id)} aria-label="Remove image">
                  x
                </button>
              </article>
            ))}
          </div>
        ) : null}

        <div className="form-grid">
          <label className="field">
            <span className="label-row">Platform</span>
            <select value={platform} onChange={(event) => setPlatform(event.target.value)}>
              {platforms.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span className="label-row">Target keyword</span>
            <input
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="organic cotton tote bag"
            />
          </label>
          <label className="field full">
            <span className="label-row">Image context</span>
            <textarea
              value={context}
              onChange={(event) => setContext(event.target.value)}
              placeholder="Optional: product name, page topic, audience, or what matters in the image."
            />
          </label>
        </div>

        <div className="login-box">
          {userEmail ? (
            <>
              <div>
                <strong>{userEmail}</strong>
                <span>{usedGenerations} of {freeLimit} free generations used</span>
              </div>
              <button className="button" type="button" onClick={signOut}>
                Sign out
              </button>
            </>
          ) : (
            <form className="login-form" onSubmit={signIn}>
              <LockKeyhole size={18} />
              <input
                value={emailInput}
                onChange={(event) => setEmailInput(event.target.value)}
                placeholder="Email for free credits"
                type="email"
              />
              <button className="button" type="submit">
                Start free
              </button>
            </form>
          )}
        </div>

        <div className="generate-row">
          <button className="button primary" type="button" onClick={generateAltText} disabled={loading}>
            {loading ? <Loader2 size={17} className="spin" /> : <Sparkles size={17} />}
            {loading ? "Generating..." : `Generate ${queuedImages.length || images.length} image${(queuedImages.length || images.length) === 1 ? "" : "s"}`}
          </button>
        </div>

        <div className="export-row">
          <button className="button" type="button" onClick={exportStandardCsv} disabled={!completedImages.length}>
            <Download size={16} /> Export CSV
          </button>
          <button className="button" type="button" onClick={exportShopifyCsv} disabled={!completedImages.length}>
            <Download size={16} /> Shopify CSV
          </button>
          <button className="button" type="button" onClick={clearImages} disabled={!images.length}>
            Clear
          </button>
        </div>

        {error ? <div className="status error">{error}</div> : null}
        {completedImages.some((image) => image.result?.demo) ? (
          <div className="status demo">
            Preview mode is on for local testing. Add an API key before launching.
          </div>
        ) : null}

        {completedImages.length ? (
          <div className="results" aria-live="polite">
            {completedImages.map((image) => (
              <article className="result-card" key={image.id}>
                <div className="result-top">
                  <strong>{image.file.name}</strong>
                  <button
                    className="icon-button"
                    type="button"
                    onClick={() => copyText(image.id, image.result?.seoAlt || "")}
                    aria-label={`Copy alt text for ${image.file.name}`}
                  >
                    {copied === image.id ? <Check size={16} /> : <Clipboard size={16} />}
                  </button>
                </div>
                <p className="result-text">{image.result?.seoAlt}</p>
                <p className="result-text muted-result">{image.result?.accessibilityAlt}</p>
                <div className="file-name">
                  <span>{image.result?.filename}</span>
                  <button
                    className="icon-button"
                    type="button"
                    onClick={() => copyText(`${image.id}-filename`, image.result?.filename || "")}
                    aria-label="Copy filename"
                  >
                    {copied === `${image.id}-filename` ? <Check size={16} /> : <Clipboard size={16} />}
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function downloadCsv(filename: string, rows: Array<Record<string, string>>) {
  if (!rows.length) return;

  const headers = Object.keys(rows[0]);
  const csv = [
    headers.map(escapeCsv).join(","),
    ...rows.map((row) => headers.map((header) => escapeCsv(row[header] || "")).join(","))
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function escapeCsv(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

function cleanName(name: string) {
  return name.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ").trim();
}

function slugify(value: string) {
  return cleanName(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}
