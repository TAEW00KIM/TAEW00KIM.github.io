import type { ReactNode } from "react";
import "../components/device-frames.css";

interface BrowserFrameProps {
  url: string;
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  eager?: boolean;
}

export function BrowserFrame({
  url,
  src,
  srcSet,
  alt,
  width,
  height,
  eager = false,
}: BrowserFrameProps) {
  return (
    <div className="ktw-device-browser">
      <div className="ktw-browser-bar" aria-hidden="true">
        <span className="ktw-browser-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="ktw-browser-url mono">{url}</span>
        <span className="ktw-browser-spacer" />
      </div>
      <div className="ktw-browser-viewport">
        <img
          src={src}
          srcSet={srcSet}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
    </div>
  );
}

interface PhoneFrameProps {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  size?: "sm" | "md";
  tone?: "light" | "dark";
  children?: ReactNode;
}

export function PhoneFrame({
  src,
  alt = "",
  width = 416,
  height = 900,
  size = "md",
  tone = "light",
  children,
}: PhoneFrameProps) {
  return (
    <div className={`ktw-iphone is-${size} is-${tone}`}>
      <div className="ktw-iphone-btn-l1" aria-hidden="true" />
      <div className="ktw-iphone-btn-l2" aria-hidden="true" />
      <div className="ktw-iphone-btn-r" aria-hidden="true" />
      <div className="ktw-iphone-screen">
        <div className="ktw-iphone-island" aria-hidden="true" />
        {src ? (
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            decoding="async"
          />
        ) : (
          children
        )}
        <div className="ktw-iphone-home" aria-hidden="true" />
      </div>
    </div>
  );
}

interface TerminalFrameProps {
  title: string;
  children: ReactNode;
}

export function TerminalFrame({ title, children }: TerminalFrameProps) {
  return (
    <div className="ktw-device-terminal">
      <div className="ktw-terminal-bar" aria-hidden="true">
        <span className="ktw-browser-dots is-dark">
          <i />
          <i />
          <i />
        </span>
        <span className="ktw-terminal-title mono">{title}</span>
        <span className="ktw-browser-spacer" />
      </div>
      <div className="ktw-terminal-body">{children}</div>
    </div>
  );
}
