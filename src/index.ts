import tlds from "./tlds.json";

export type DomainErrorReason =
  | "empty"
  | "too-long"
  | "invalid-characters"
  | "empty-label"
  | "missing-tld"
  | "invalid-hyphen"
  | "unknown-tld";

export type DomainCheckResult =
  | { valid: true }
  | { valid: false; reason: DomainErrorReason };

const MAX_DOMAIN_LENGTH = 253;

function fail(reason: DomainErrorReason): DomainCheckResult {
  return { valid: false, reason };
}

export function checkDomain(input: string): DomainCheckResult {
  const protocolPattern = /^https?:\/\/|ftp:\/\/|\/\/|^www\./i;
  const domain = input.replace(protocolPattern, "").split("/")[0];

  if (domain === "") return fail("empty");
  if (domain.length > MAX_DOMAIN_LENGTH) return fail("too-long");
  if (/[^a-zA-Z0-9.-]/.test(domain)) return fail("invalid-characters");

  const labels = domain.split(".");

  if (labels.some((label) => label === "")) return fail("empty-label");
  if (labels.length < 2) return fail("missing-tld");
  if (labels.some((label) => /^-|--|-$/.test(label)))
    return fail("invalid-hyphen");

  const tld = labels[labels.length - 1].toUpperCase();

  if (!tlds.includes(tld)) return fail("unknown-tld");

  return { valid: true };
}

export function validateDomain(input: string): boolean {
  return checkDomain(input).valid;
}
