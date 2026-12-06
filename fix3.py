path = 'c:/Users/Akmal/OneDrive/Документы/Vs_proeckt/Black-Road-main/index.html'
with open(path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Line 574 is index 573 - fix it by removing trailing junk
lines[573] = "                    alert(t('alerts.sentSuccess', { name: usrName.trim(), contact: usrContact.trim(), service: modalTitle.textContent || '', area: areaVal, total: totalVal }));\n"

with open(path, 'w', encoding='utf-8') as f:
    f.writelines(lines)

print('Fixed line 574!')