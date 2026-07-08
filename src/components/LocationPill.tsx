"use client";

import { useEffect, useState } from "react";
import { MapPin, Loader2 } from "lucide-react";

type Status = "idle" | "requesting" | "found" | "denied" | "unsupported" | "error";

const STORAGE_KEY = "goodbyeq_detected_city";

export default function LocationPill() {
  const [status, setStatus] = useState<Status>("idle");
  const [area, setArea] = useState<string>("");

  useEffect(() => {
    // Reuse a previously detected city for this browser session so we don't
    // re-prompt on every page view.
    const cached = window.sessionStorage.getItem(STORAGE_KEY);
    if (cached) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration sync from sessionStorage
      setArea(cached);
      setStatus("found");
      return;
    }

    if (!("geolocation" in navigator)) {
      setStatus("unsupported");
      return;
    }

    setStatus("requesting");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          // BigDataCloud's client-side reverse geocode endpoint: free, no API
          // key, and CORS-enabled for direct browser calls.
          const res = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          if (!res.ok) throw new Error("reverse geocode failed");
          const data = await res.json();
          const detected =
            data.locality || data.city || data.principalSubdivision || "";
          if (detected) {
            setArea(detected);
            setStatus("found");
            window.sessionStorage.setItem(STORAGE_KEY, detected);
          } else {
            setStatus("error");
          }
        } catch {
          setStatus("error");
        }
      },
      (err) => {
        // Permission denied or position unavailable — fail gracefully, no retry prompts.
        if (err.code === err.PERMISSION_DENIED) {
          setStatus("denied");
        } else {
          setStatus("error");
        }
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 }
    );
  }, []);

  if (status === "idle" || status === "unsupported") return null;

  return (
    <div className="location-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-dm-sans w-fit">
      {status === "requesting" && (
        <>
          <Loader2 size={13} className="animate-spin" />
          <span className="en">Detecting your area…</span>
          <span className="hi">Aapka area detect ho raha hai…</span>
        </>
      )}
      {status === "found" && (
        <>
          <MapPin size={13} className="text-[#1B4332]" />
          <span className="en">Showing GoodbyeQ for {area}</span>
          <span className="hi">{area} ke liye GoodbyeQ dikha rahe hain</span>
        </>
      )}
      {(status === "denied" || status === "error") && (
        <>
          <MapPin size={13} />
          <span className="en">
            Can&apos;t detect your area — tell us your city on WhatsApp
          </span>
          <span className="hi">
            Area detect nahi ho paya — WhatsApp par apna city bata dijiye
          </span>
        </>
      )}
    </div>
  );
}
