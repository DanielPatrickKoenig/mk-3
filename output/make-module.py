from pathlib import Path

# folder_path = Path("/Users/dangerbird/Documents/dev/milk-carton-2/mk-3/dist/assets")
folder_path = Path("../dist/assets")

# Get all .txt files in the folder (non-recursive)
js_file = list(folder_path.glob("*.js"))
css_file = list(folder_path.glob("*.css"))

def feadFile(f):
    with open(f, "r", encoding="utf-8") as file:
        return file.read()

js_content = feadFile(js_file[0])

css_content = feadFile(css_file[0])

file_contents = f"""
<div id="carton-container">
      <div id="cartonApp"></div>
      <div id="overlay">
        
      </div>
      <div id="pointerImage"></div>
      <script>
        {js_content}
      </script>
      <style>
        {css_content}
      </style>
    </div>
"""

with open("output.txt", "w", encoding="utf-8") as file:
    file.write(file_contents)

print(file_contents)