# Mapping OWASP Top 10 (2021) to OWASP Secure Coding Practices Checklist

---

## A01 - Broken Access Control

Broken Access Control occurs when restrictions on authenticated users are not properly enforced, allowing unauthorized access to data or functionality.

**Secure Coding Practices Checklist Items:**

**Access Control:**

- Ensure that proper access controls are enforced for every request to sensitive resources.
- Use a single set of strong access control mechanisms across the application.
- Deny access by default, except for public resources.
- Limit the exposure of privileged functions to authorized users only.
- Implement role-based access control (RBAC) where appropriate.

---

## A02 - Cryptographic Failures

Cryptographic Failures (previously Sensitive Data Exposure) involve inadequate protection of sensitive data.

**Secure Coding Practices Checklist Items:**

**Cryptography:**

- Use strong, approved cryptographic algorithms (e.g., AES, RSA) with secure key lengths.
- Establish and utilize a key management policy and process.
- Encrypt sensitive data in transit and at rest using secure protocols (e.g., TLS).
- Use modules that comply with FIPS 140-2 or equivalent standards.

**Data Protection:**

- Do not disclose sensitive information in error responses or debugging data.

---

## A03 - Injection

Injection attacks (e.g., SQL injection, XSS) occur when untrusted input is processed unsafely.

**Secure Coding Practices Checklist Items:**

**Input Validation:**

- Validate all input data for type, length, format, and range.
- Use parameterized queries or prepared statements for database access.
- Avoid dynamic queries or non-parameterized calls.
- Implement allow-list validation for inputs where possible.

**Output Encoding:**

- Sanitize and encode user input before use in output (e.g., HTML, JavaScript).

---

## A04 - Insecure Design

**Secure Coding Practices Checklist Items:**

**General Coding Practices:**

- Follow secure design principles and patterns.
- Perform threat modeling during design phases.
- Use secure software development lifecycle (SDLC) processes.

**Access Control:**

- Deny access by default, except for public resources.

**Error Handling and Logging:**

- Implement generic error messages to avoid exposing system details.

**Explanation:** Insecure Design focuses on flaws in application design. The General Coding Practices promote secure SDLC, threat modeling, and design principles to prevent design-level vulnerabilities. The Access Control practice of denying access by default and the Error Handling and Logging practice of using generic error messages further reduce risks by limiting access and concealing system details.

## A05 - Security Misconfiguration

Security Misconfiguration arises from improper server or application settings.

**Secure Coding Practices Checklist Items:**

**System Configuration:**

- Harden system configurations (e.g., disable unnecessary features, accounts, and services).
- Remove or do not install unused dependencies, features, or components.
- Keep software and dependencies up to date.
- Disable directory listings and ensure file permissions are secure.

**Error Handling and Logging:**

- Use generic error messages and custom error pages to avoid exposing system details.

---

## A06 - Vulnerable and Outdated Components

Vulnerable and Outdated Components involve using software with known vulnerabilities.

**Secure Coding Practices Checklist Items:**

**System Configuration:**

- Keep software and dependencies up to date.
- Remove or do not install unused dependencies, features, or components.

**General Coding Practices:**

- Use tools to monitor and update third-party libraries for known vulnerabilities.

---

## A07 - Identification and Authentication Failures

Identification and Authentication Failures occur when authentication mechanisms are weak.

**Secure Coding Practices Checklist Items:**

**Authentication:**

- Require authentication for all resources/pages linked to the CIA triad.
- Implement strong password policies (e.g., complexity, minimum age).
- Prevent password reuse and notify users of password resets.
- Report failed login attempts to users upon successful login.
- Use short expiry times for temporary passwords.
- Disable autocomplete for password fields.

**Session Management:**

- Fully terminate sessions and connections upon logout.
- Use secure session IDs and regenerate them after login.

---

## A08 - Software and Data Integrity Failures

Software and Data Integrity Failures involve unverified software or data.

**Secure Coding Practices Checklist Items:**

**System Configuration:**

- Use digital signatures to verify software or data integrity.
- Use trusted repositories for libraries and dependencies.

**General Coding Practices:**

- Implement a review process for code and configuration changes.
- Use software supply chain security tools to check for vulnerabilities.

---

## A09 - Security Logging and Monitoring Failures

Security Logging and Monitoring Failures occur when logs are insufficient or unmonitored.

**Secure Coding Practices Checklist Items:**

**Error Handling and Logging:**

- Implement secure logging to capture security-relevant events.
- Ensure logs do not contain sensitive information.
- Regularly monitor logs to detect abuse.

**General Coding Practices:**

- Implement monitoring to identify attacks using the same password across multiple accounts.

---

## A10:2021 - Server-Side Request Forgery (SSRF)

SSRF occurs when an attacker manipulates server-side requests to access unauthorized resources.

**Secure Coding Practices Checklist Items:**

**Input Validation:**

- Validate and sanitize all user-supplied URLs and network requests.

**Access Control:**

- Restrict outbound requests to only trusted destinations.

**System Configuration:**

- Configure firewalls to limit outbound traffic to necessary services.

---
