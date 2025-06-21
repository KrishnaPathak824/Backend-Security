# Remote Code Execution Attack

Remote code execution is a cyber-attack whereby an attacker can remotely execute commands on the victim's on the device where the server is running.

Remote code executions (RCEs) usually occur due to malicious malware downloaded by the host and can happen regardless of the device’s geographic location.

[Remote Code Execution Attack](https://www.bugcrowd.com/glossary/remote-code-execution-rce)

---

**Created a node application in the VM using Express.js allowing users to execute arbitary system commands.**

![alt text](/materials/image-12.png)

**The application includes a POST request which accepts user-given commands using `child_process.exec` without validation or sanitization.**
**This leads the application to remote code execution where attackers can submit malicious system commands.**

![alt text](/materials/image-13.png)

**The frontend includes a form for the system commands to run for the POST request given from the backend.**

![alt text](/materials/image-14.png)

![alt text](/materials/image-15.png)

**The image shows the form to execute system commands.**

![alt text](/materials/image-16.png)

**The application will execute arbitary system commands such as ls.**

![alt text](/materials/image-17.png)

**Since there is no sanitization or validation attackers can submit malicious commands like whoami, cat /etc/passwd and use curl to run malicious script in the bash of the device where the server is running.**

![alt text](/materials/image-18.png)

![alt text](/materials/image-19.png)

---

### Remote Code Execution (RCE) prevention methods:

### 1. Validating input and restricting to commands like ls, pwd instead of executing all the system commands.

### 2. Eliminate `child_process.exec` to avoid user input as system commands.

---

# Path Travesal Attack

A path travesal attack aims to access files and directories that are stored outside the web root folder and access the server or machine on which it is running.

By manipulation variables that reference files with“dot-dot-slash (../)” sequences and its variations or by using absolute file paths, it may be possible to access arbitrary files and directories stored on file system including application source code or configuration and critical system files.

[Path Traversal Attack](https://owasp.org/www-community/attacks/Path_Traversal)

---

**Created a node application in the VM using Express.js and Multer that allows users to upload files to a server-side download and download files from the server by providing the filename.**

![alt text](/materials/image.png)

![alt text](/materials/image-8.png)

**The application includes a multer package to upload the file into a specific location `/downloads`.**

![alt text](/materials/image-9.png)

**The file can be downloaded using a get request and the file is sent as a query parameter. This query of file can be taken as a way to exploit a path traversal attack.**

**Created a forms in the frontend to upload and download files to perform uploading a file and downloading files.**

![alt text](/materials/image-10.png)

![alt text](/materials/image-11.png)

**The image shows two forms one to upload file and download file using the same name.**

![alt text](/materials/image-1.png)

![alt text](/materials/image-2.png)

**The application will direct to a new page with File not found if file name is incorrect. As the application has a query sent as the absolute path of the file being downloaded in the url it can be used to exploit the application and access useful infomation from the application.**

![alt text](/materials/image-3.png)

**Path traversal attack can be used to access different important application code. This can be done by hit and trial by and the convention of file structuring in different frameworks such as going one different levels up and using different names to find the correct. In this image going one level up and using the correct name of the file can give access to the source code.**

![alt text](/materials/image-4.png)

![alt text](/materials/image-5.png)

**Similary path traversal attack can be used to access the machine in which the server is running which is the VM. Sensitive information can be accessed such as the user information from '/etc/passwd'.**

![alt text](/materials/image-6.png)

![alt text](/materials/image-7.png)

---

### Path Traversal attacks prevention methods:

### 1. Sanitizing user input.

### 2. Normalizing and restricting paths.

---

# SSRF Attack

Server side request forgery is an attack where the attacker can abuse the functionality on the server to read or update internal resources.

A Server-Side Request Forgery (SSRF) attack enables an attacker to manipulate the server into making unauthorized HTTP requests to internal or external resources, potentially accessing restricted systems or sensitive data.

[SSRF Attack](https://owasp.org/www-community/attacks/Server_Side_Request_Forgery)

---

**Created a node application in the VM using Express.js allowing users to fetch URL for content of different website or file requests to internal or external resources.**

![alt text](/materials/image-12.png)

**The application has `POST` request to fetch URL using `axios.get` without validation or restrictions.**

**The application also includes `fs.readFileSync` for `file://` URLs without validation or restrictions.**

![alt text](/materials/image-25.png)

**The frontend includes a form for the URL that needs to be fetched**

![alt text](/materials/image-21.png)

![alt text](/materials/image-22.png)

**The different URL can be sent to fetch data from those URL.**

![alt text](/materials/image-23.png)

**The application has `/admin` internal endpoint where sensitive information are stored.**

![alt text](/materials/image-26.png)

---

### Exploitation cases:

**If the attacker knows where the server is running they may access those URL to get data from the application itself.**

![alt text](/materials/image-24.png)

**The attacker can try to access admin endpoint to access internal data of the application.**

**The `/admin` endpoint is restricted to localhost, but SSRF bypasses this as the request originates from the server.**

![alt text](/materials/image-28.png)

**The attackers can submit file URLs to access secret files, internal resources inside the application system.**

![alt text](/materials/image-27.png)

---

### SSRF prevention methods:

**Validate and sanitize all user-supplied URLs and network requests.**

**Restrict outbound requests to only trusted destinations.**

---
