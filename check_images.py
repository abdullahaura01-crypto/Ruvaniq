import os
import re

root_dir = r"c:\Users\Chaudhry Abdullah\Pictures\Camera Roll\ruvaniq"
html_files = [os.path.join(root_dir, f) for f in os.listdir(root_dir) if f.endswith(".html")]
images_dir = os.path.join(root_dir, "assets", "images")
existing_images = os.listdir(images_dir)

print(f"Existing images in assets/images: {existing_images}\n")

referenced_images = set()

for path in html_files:
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()
    
    # Match all src="assets/images/..."
    srcs = re.findall(r'src=["\']assets/images/([^"\']+)["\']', content)
    for src in srcs:
        referenced_images.add((os.path.basename(path), src))

# Check for existence of each referenced image
print("Status of referenced images:")
for html, img in sorted(referenced_images):
    exists = img in existing_images
    status = "OK" if exists else "MISSING !!!"
    print(f"  {html} -> assets/images/{img} : {status}")
