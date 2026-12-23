# Domain TLD Validator

This package provides a simple function to validate domain names based on general domain formatting rules and Top-Level Domain (TLD) verification. It checks whether a given domain is correctly formatted and contains a valid TLD.

## Installation

```bash
npm install domain-tld-validator
```

## Usage

```ts
import { validateDomain } from "domain-tld-validator";

console.log(validateDomain("google.com")); // true
console.log(validateDomain("sub.google.com")); // true
console.log(validateDomain("go-ogle.com")); // true
console.log(validateDomain("goo.gle.com")); // true
console.log(validateDomain("correct-format-with-dashes-google.com")); // true

console.log(validateDomain("goo gle.com")); // false
console.log(validateDomain("google.com.")); // false
console.log(validateDomain("google.whatever123")); // false
console.log(validateDomain(".google.com")); // false
console.log(validateDomain("google")); // false
console.log(validateDomain(".com")); // false
```

### Getting the reason

`checkDomain` applies the same rules and also tells you why a domain is invalid.

```ts
import { checkDomain } from "domain-tld-validator";

checkDomain("google.com"); // { valid: true }
checkDomain("google.whatever"); // { valid: false, reason: "unknown-tld" }
```

It reports the first problem found:

| Reason | Meaning | Example |
| --- | --- | --- |
| `empty` | Nothing to check | `""` |
| `too-long` | Longer than 253 characters | |
| `invalid-characters` | Contains characters other than letters, digits, dots and hyphens | `goo gle.com` |
| `empty-label` | Leading, trailing or consecutive dots | `google..com` |
| `missing-tld` | No dot in the domain | `google` |
| `invalid-hyphen` | A part starts or ends with a hyphen, or has consecutive hyphens | `-google.com` |
| `unknown-tld` | The TLD is not in the IANA list | `google.whatever` |
