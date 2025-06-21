# Vulnerabilities in the FullStack app

---

# 1. Cross-site scripting

XSS attack were tried in the input field of the title, content and critical XSS attack was found in the content field.

![alt text](/materials/task1/image-5.png)

![alt text](/materials/task1/image-6.png)

The content was rendered using `dangerouslySetInnerHTML`.

`<div dangerouslySetInnerHTML={{ __html: marked(content) }} />`

![alt text](/materials/task1/image-4.png)

The browser doesn't allow `script` tag in the `dangerouslySetInnerHTML`.

**Mitigation:**

Sanitizer like DOMPurify can be used.

---

# 2. Harcoded API Variables

Sensitive API keys are embedded in the frontend code which exposes the backend endpoints publicly.

![alt text](/materials/task1/image-3.png)

**Mitigation:**

Use environment variables to set API URLs.

---

# 3. CORS Misconfiguration

The backend uses `app.use(cors())` which indcates that it allows cross origin to all domains.

![alt text](/materials/task1/image-1.png)

Without restricting origins allows any website to access your backend APIs, potentially leading to unauthorized requests.

**Mitigation:**

Specify allowed origins explicitly in CORS configuration.

![alt text](/materials/task1/image-2.png)

---

# 4. Insecure Markdown Preview (Tabnabbing Risk)

Unsanitized HTML from Markdown is injected directly into a new browser window/tab for preview using document.

![alt text](/materials/task1/image.png)

![alt text](/materials/task1/image-7.png)

**Mitigation:**

Sanitize preview HTML and use "noopener" .

![alt text](/materials/task1/image-9.png)

No malicious XSS could be seen in the new window of preview even if it was sent in the content.

![alt text](/materials/task1/image-8.png)

---
