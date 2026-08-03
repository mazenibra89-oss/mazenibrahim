import urllib.request
import re

url = "https://mazenibrahim.site/assets/index-Ll-gLu7p.js"
content = urllib.request.urlopen(url).read().decode('utf-8', errors='ignore')

# print all text between JSX elements or string constants after react libraries
# React ends around index 100000
app_code = content[120000:]
print("APP CODE LENGTH:", len(app_code))

# find all strings in app_code
strings = re.findall(r'["\']([^"\']{3,500})["\']', app_code)
for s in strings:
    if not s.startswith("M") and not s.startswith("m") and not s.startswith("d") and not s.startswith("h-") and not s.startswith("w-") and not s.startswith("flex") and not s.startswith("bg-") and not s.startswith("text-"):
        if len(s.split()) >= 2:
            print(">>>", s)

