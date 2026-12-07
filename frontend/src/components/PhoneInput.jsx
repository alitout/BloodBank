import React, { useState } from "react";
import { useLanguage } from "./LanguageContext.jsx";

const callingCodes = (
  "1 7 20 27 30 31 32 33 34 36 39 40 41 43 44 45 46 47 48 49 51 52 53 54 55 56 57 58 60 61 62 63 64 65 66 81 82 84 86 90 91 92 93 94 95 98 " +
  "211 212 213 216 218 220 221 222 223 224 225 226 227 228 229 230 231 232 233 234 235 236 237 238 239 240 241 242 243 244 245 246 247 248 249 250 251 252 253 254 255 256 257 258 260 261 262 263 264 265 266 267 268 269 290 291 297 298 299 " +
  "350 351 352 353 354 355 356 357 358 359 370 371 372 373 374 375 376 377 378 380 381 382 383 385 386 387 389 420 421 423 " +
  "500 501 502 503 504 505 506 507 508 509 590 591 592 593 594 595 596 597 598 599 670 672 673 674 675 676 677 678 679 680 681 682 683 685 686 687 688 689 690 691 692 " +
  "800 808 850 852 853 855 856 870 878 880 881 882 883 886 888 960 961 962 963 964 965 966 967 968 970 971 972 973 974 975 976 977 979 992 993 994 995 996 998"
).split(" ");

const digitsOnly = (value) => value.normalize("NFKC")
  .replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 15))
  .replace(/[^0-9]/g, "");

function splitPhone(value) {
  const digits = digitsOnly(value);
  const international = value.trim().startsWith("+") ? digits
    : digits.startsWith("00") ? digits.slice(2) : null;
  const code = international && callingCodes.find((item) => international.startsWith(item));
  return code ? { code, number: international.slice(code.length) }
    : { code: null, number: digits };
}

export default function PhoneInput({ value = "", onChange, className = "", required, autoFocus }) {
  const { t } = useLanguage();
  const [selectedCode, setSelectedCode] = useState("961");
  const phone = splitPhone(value || "");
  const code = phone.code || selectedCode;

  function updateNumber(raw) {
    const pasted = splitPhone(raw);
    const nextCode = pasted.code || code;
    setSelectedCode(nextCode);
    onChange(pasted.number ? `+${nextCode}${pasted.number}` : "");
  }

  return (
    <div dir="ltr" className="grid grid-cols-[5.25rem_minmax(0,1fr)] items-stretch gap-2">
      <select aria-label={t("phoneCountryCode")} autoComplete="tel-country-code" value={code}
        onChange={(event) => {
          const nextCode = event.target.value;
          setSelectedCode(nextCode);
          if (phone.number) onChange(`+${nextCode}${phone.number}`);
        }}
        className="w-full min-w-0 rounded-lg border border-slate-300 bg-slate-50 px-2 text-sm focus:border-red-600">
        <option value="961" label="+961">+961 · {t("phoneLebanon")}</option>
        {callingCodes.filter((item) => item !== "961").map((item) => (
          <option key={item} value={item}>+{item}</option>
        ))}
      </select>
      <input aria-label={t("phoneNumber")} type="tel" inputMode="numeric" pattern={`[0-9]{1,${15 - code.length}}`}
        autoComplete="tel-national" value={phone.number} onChange={(event) => updateNumber(event.target.value)}
        placeholder={t("phoneNationalPlaceholder")} required={required} autoFocus={autoFocus}
        className={`w-full min-w-0 ${className}`} />
    </div>
  );
}
