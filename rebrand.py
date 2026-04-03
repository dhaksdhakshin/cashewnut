import os
import re

def replace_text(text):
    text = re.sub(r'Cashewnut', 'Cashewnut', text)
    text = re.sub(r'cashewnut', 'cashewnut', text)
    text = re.sub(r'CASHEWNUT', 'CASHEWNUT', text)
    return text

def process_file(filepath):
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        new_content = replace_text(content)
        if content != new_content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(new_content)
    except Exception:
        pass # ignore binary files or decode errors

def process_directory(directory):
    for root, dirs, files in os.walk(directory, topdown=False):
        # Ignore .git and node_modules
        if '.git' in root or 'node_modules' in root:
            continue
            
        for name in files:
            filepath = os.path.join(root, name)
            process_file(filepath)
            
            # Rename file
            new_name = replace_text(name)
            if new_name != name:
                os.rename(filepath, os.path.join(root, new_name))
                
        for name in dirs:
            dirpath = os.path.join(root, name)
            new_name = replace_text(name)
            if new_name != name:
                os.rename(dirpath, os.path.join(root, new_name))

if __name__ == '__main__':
    process_directory('.')
