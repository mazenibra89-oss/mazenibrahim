import urllib.request
import re

url = "https://mazenibrahim.site/assets/index-Ll-gLu7p.js"
content = urllib.request.urlopen(url).read().decode('utf-8', errors='ignore')

# print strings around project/experience/skills definitions
idx = content.find("sh=[{id:")
if idx != -1:
    print(content[idx:idx+8000])
else:
    print("sh NOT FOUND")

