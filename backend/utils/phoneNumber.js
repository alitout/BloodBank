export class InvalidPhoneNumberError extends Error {
  constructor() {
    super("Enter a valid phone number, for example +96170123456.");
    this.name = "InvalidPhoneNumberError";
  }
}

export function normalizePhoneNumber(value) {
  if (typeof value !== "string") throw new InvalidPhoneNumberError();

  const cleaned = value.normalize("NFKC").trim()
    .replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 15))
    .replace(/[\s().-]/g, "");
  if (!/^\+?\d+$/.test(cleaned)) throw new InvalidPhoneNumberError();

  if (cleaned.startsWith("+961") || cleaned.startsWith("00961") || /^961\d{7,9}$/.test(cleaned)) {
    return lebaneseNumber(cleaned.replace(/^(?:\+|00)?961/, ""));
  }
  if (!cleaned.startsWith("+") && !cleaned.startsWith("00")) {
    return lebaneseNumber(cleaned);
  }

  const international = cleaned.replace(/^00/, "+");
  if (!/^\+[1-9]\d{6,14}$/.test(international)) throw new InvalidPhoneNumberError();
  return international;
}

function lebaneseNumber(number) {
  const national = number.replace(/^0/, "");
  if (!/^(?:[1-9]\d{6}|[2-9]\d{7})$/.test(national)) throw new InvalidPhoneNumberError();
  return "+961" + national;
}

export function isHospitalPhoneConflict(error) {
  return error?.code === 11000 && Boolean(error.keyPattern?.phoneNumber || error.keyValue?.phoneNumber);
}
