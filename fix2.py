import sys
path = 'c:/Users/Akmal/OneDrive/Документы/Vs_proeckt/Black-Road-main/index.html'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the leftover from the multi-line alert
content = content.replace("totalVal }));\\\n\\n' +", "totalVal }));")

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print('Fixed!')