"use client";
import { SITE, wa } from "@/lib/config";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NavLink } from "./NavLoader";

/**
 * Floating pill.
 * - "Find a room" side  -> KirayaSaathi owner icon (links to /for-owners)
 * - "I'm an owner" side -> WhatsApp icon (opens WhatsApp with a ready message about the app)
 */
export default function OwnerWidget() {
  const [min, setMin] = useState(false);
  const owner = usePathname().startsWith("/for-owners");

  return (
    <div className={`ownw${min ? " min" : ""}`}>
      {owner ? (
        <a
          href={wa(`Hi, I want to know about the ${SITE.ownerApp} app.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="own wa"
          aria-label={`Chat on WhatsApp about the ${SITE.ownerApp} app`}
        >
          <span className="ow-ic wa">
            <svg
              viewBox="0 0 32 32"
              width="30"
              height="30"
              fill="#fff"
              aria-hidden="true"
            >
              <path d="M16.003 3C9.373 3 4 8.373 4 15c0 2.36.69 4.56 1.87 6.42L4 29l7.76-1.83A11.94 11.94 0 0 0 16.003 27C22.63 27 28 21.627 28 15S22.63 3 16.003 3zm0 21.8c-1.9 0-3.67-.55-5.16-1.5l-.37-.22-4.6 1.08 1.1-4.48-.24-.38A9.76 9.76 0 0 1 6.2 15c0-5.42 4.4-9.8 9.8-9.8s9.8 4.38 9.8 9.8-4.4 9.8-9.8 9.8zm5.4-7.34c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
            </svg>
          </span>
          <span className="ow-tx">
            <b>Chat on WhatsApp</b>
            <small>Know about {SITE.ownerApp} app →</small>
          </span>
        </a>
      ) : (
        <NavLink
          href="/for-owners"
          className="own"
          aria-label={`Are you a property owner? Visit ${SITE.ownerApp}`}
        >
          <span className="ow-ic">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/owner-icon.png" alt={SITE.ownerApp} />
          </span>
          <span className="ow-tx">
            <b>Are you a property owner?</b>
            <small>Manage rent with {SITE.ownerApp} →</small>
          </span>
        </NavLink>
      )}
      <button className="ownx" aria-label="Hide" onClick={() => setMin(true)}>
        ✕
      </button>
    </div>
  );
}
