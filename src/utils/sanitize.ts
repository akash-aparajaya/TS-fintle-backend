import xss from "xss";

// Recursive sanitizer
export const sanitizeInput = (data: any): any => {
  // ✅ If array → sanitize each item
  if (Array.isArray(data)) {
    return data.map((item) => sanitizeInput(item));
  }

  // ✅ If object → loop keys
  if (data !== null && typeof data === "object") {
    const cleanObj: any = {};

    for (const key in data) {
      cleanObj[key] = sanitizeInput(data[key]);
    }

    return cleanObj;
  }

  // ✅ If string → sanitize
  if (typeof data === "string") {
    return xss(data);
  }

  // ✅ number, boolean, null → return as is
  return data;
};
