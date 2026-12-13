"""Add the `image` field to any post in data/posts.js that has a cover file in public/images/blog/ but no image field.
Run from web/ after scripts/make-blog-covers.py. Touches nothing else in the file."""
import json, os, re, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATH = f"{ROOT}/data/posts.js"
posts = json.loads(subprocess.check_output(["node", "--no-warnings", "-e",
    f"import('{PATH}').then(m=>console.log(JSON.stringify(m.POSTS.map(p=>({{slug:p.slug,image:p.image||''}})))))"]))
src = open(PATH, encoding="utf-8").read()
changed = []
for p in posts:
    slug = p["slug"]
    if p["image"] or not os.path.exists(f"{ROOT}/public/images/blog/{slug}.webp"):
        continue
    # matches both styles:   slug: "x",   and   "slug": "x",
    m = re.search(r'^([ \t]*)("?)slug\2:[ \t]*"' + re.escape(slug) + r'",[ \t]*$', src, re.M)
    if not m:
        print("skip (slug line not found):", slug)
        continue
    indent, q = m.group(1), m.group(2)
    line = f'\n{indent}{q}image{q}: "/images/blog/{slug}.webp",'
    src = src[:m.end()] + line + src[m.end():]
    changed.append(slug)
if changed:
    open(PATH, "w", encoding="utf-8").write(src)
print("image field added:", ", ".join(changed) if changed else "none")
