"use client";

import React, { useState } from "react";

// Dictionary mapping common country names and aliases to their ISO 3166-1 alpha-2 codes
const countryNameToCode: Record<string, string> = {
  "united kingdom": "gb",
  "uk": "gb",
  "great britain": "gb",
  "england": "gb",
  "scotland": "gb",
  "wales": "gb",
  "india": "in",
  "pakistan": "pk",
  "nigeria": "ng",
  "bangladesh": "bd",
  "united states": "us",
  "united states of america": "us",
  "usa": "us",
  "us": "us",
  "canada": "ca",
  "australia": "au",
  "uae": "ae",
  "united arab emirates": "ae",
  "dubai": "ae",
  "japan": "jp",
  "france": "fr",
  "switzerland": "ch",
  "netherlands": "nl",
  "holland": "nl",
  "germany": "de",
  "singapore": "sg",
  "thailand": "th",
  "china": "cn",
  "spain": "es",
  "italy": "it",
  "turkey": "tr",
  "saudi arabia": "sa",
  "qatar": "qa",
  "new zealand": "nz",
  "south africa": "za",
  "ireland": "ie",
  "malaysia": "my",
  "portugal": "pt",
  "greece": "gr",
  "sri lanka": "lk",
  "philippines": "ph",
  "indonesia": "id",
  "vietnam": "vn",
  "egypt": "eg",
  "brazil": "br",
  "mexico": "mx",
  "kenya": "ke",
  "ghana": "gh",
};

/**
 * Resolves a 2-letter ISO country code from an emoji flag, country code, or country name.
 */
export function getCountryCode(flagOrCodeOrName?: string): string {
  if (!flagOrCodeOrName) return "";
  const trimmed = flagOrCodeOrName.trim();

  // 1. If it's already a 2-letter ISO code
  if (/^[a-zA-Z]{2}$/.test(trimmed)) {
    return trimmed.toLowerCase();
  }

  // 2. If it's an emoji flag (consisting of regional indicator symbols 0x1F1E6 to 0x1F1FF)
  const chars = [...trimmed];
  if (
    chars.length >= 2 &&
    chars[0].codePointAt(0)! >= 0x1F1E6 &&
    chars[0].codePointAt(0)! <= 0x1F1FF &&
    chars[1].codePointAt(0)! >= 0x1F1E6 &&
    chars[1].codePointAt(0)! <= 0x1F1FF
  ) {
    const code = chars
      .slice(0, 2)
      .map((c) => String.fromCharCode(c.codePointAt(0)! - 0x1F1E6 + 65))
      .join("")
      .toLowerCase();
    if (code.length === 2) return code;
  }

  // 3. If it's a country name (case insensitive lookup)
  const lowerName = trimmed.toLowerCase();
  if (countryNameToCode[lowerName]) {
    return countryNameToCode[lowerName];
  }

  return "";
}

interface CountryFlagProps {
  flag?: string;
  name?: string;
  code?: string;
  className?: string;
  width?: number;
  height?: number;
}

export function CountryFlag({
  flag,
  name,
  code,
  className = "w-5 h-3.5 object-cover rounded-[2px] shadow-xs shrink-0 inline-block align-middle border border-black/10",
  width = 20,
  height = 14,
}: CountryFlagProps) {
  const resolvedCode = (code || getCountryCode(flag) || getCountryCode(name)).toLowerCase();
  const [useCdn, setUseCdn] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);

  if (!resolvedCode || loadFailed) {
    return <span className="text-sm leading-none shrink-0 inline-block align-middle">{flag || "🌐"}</span>;
  }

  const imageSrc = useCdn
    ? `https://flagcdn.com/w40/${resolvedCode}.png`
    : `/images/flags/${resolvedCode}.png`;

  return (
    <img
      src={imageSrc}
      srcSet={useCdn ? `https://flagcdn.com/w80/${resolvedCode}.png 2x` : undefined}
      alt={name ? `${name} flag` : `${resolvedCode.toUpperCase()} flag`}
      width={width}
      height={height}
      className={className}
      loading="lazy"
      onError={() => {
        if (!useCdn) {
          // Switch to online FlagCDN if local file is missing
          setUseCdn(true);
        } else {
          // Both failed, fallback to text/symbol
          setLoadFailed(true);
        }
      }}
    />
  );
}
