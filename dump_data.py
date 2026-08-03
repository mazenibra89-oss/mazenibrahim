import urllib.request
import re

url = "https://mazenibrahim.site/assets/index-Ll-gLu7p.js"
content = urllib.request.urlopen(url).read().decode('utf-8', errors='ignore')

# Find JS objects or text strings
# Let's search for words with spaces
words = re.findall(r'[A-Za-z0-9\s,\.\?\!\:\;\-\_\@\/]{8,300}', content)
for w in words:
    w_clean = w.strip()
    if len(w_clean.split()) >= 3:
        if not any(bad in w_clean for bad in ["function", "return", "var ", "const ", "let ", "createElement", "document", "window", "className", "prototype", "Error"]):
            print("-", w_clean)

