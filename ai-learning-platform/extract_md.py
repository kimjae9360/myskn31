import json
import os
import glob

notebook_dir = r"C:\Document\SKN31\SKN31\10_AI_Agent"
output_dir = r"C:\Document\SKN31\SKN31\ai-learning-platform\temp_md"

os.makedirs(output_dir, exist_ok=True)

notebooks = glob.glob(os.path.join(notebook_dir, "*.ipynb"))

for nb_path in notebooks:
    try:
        with open(nb_path, "r", encoding="utf-8") as f:
            data = json.load(f)
        
        md_content = []
        for cell in data.get("cells", []):
            if cell.get("cell_type") == "markdown":
                source = "".join(cell.get("source", []))
                md_content.append(source)
                md_content.append("\n\n---\n\n")
        
        base_name = os.path.basename(nb_path).replace(".ipynb", ".md")
        out_path = os.path.join(output_dir, base_name)
        
        with open(out_path, "w", encoding="utf-8") as f:
            f.write("".join(md_content))
            
        print(f"Extracted {base_name}")
    except Exception as e:
        print(f"Error processing {nb_path}: {e}")

print("Extraction complete.")
