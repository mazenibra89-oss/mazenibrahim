import urllib.request
import re

url = "https://mazenibrahim.site/assets/index-Ll-gLu7p.js"
content = urllib.request.urlopen(url).read().decode('utf-8', errors='ignore')

# Extract all string literals
pattern = r'["\']([^"\']{5,500})["\']'
matches = re.findall(pattern, content)

print("FOUND MATCHES:")
for m in matches:
    if any(k in m.lower() for k in ["mazen", "fullstack", "developer", "experience", "education", "project", "skill", "contact", "about", "github", "linkedin", "surabaya", "email", "porto"]):
        if not "react" in m.lower() and not "error" in m.lower():
            print("MATCH:", m)

