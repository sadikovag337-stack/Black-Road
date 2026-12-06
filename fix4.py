path = 'c:/Users/Akmal/OneDrive/Документы/Vs_proeckt/Black-Road-main/index.html'
with open(path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Remove line 575 (index 574) which is just ");"
del lines[574]

with open(path, 'w', encoding='utf-8') as f:
    f.writelines(lines)

print('Removed line 575!')