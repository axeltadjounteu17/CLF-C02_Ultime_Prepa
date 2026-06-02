import os
import re
import json

WORKSPACE = "/home/axel/Téléchargements/aws"
QUIZ_COMPLET_DIR = os.path.join(WORKSPACE, "quiz_complet")
QUIZ_DOMAINES_DIR = os.path.join(WORKSPACE, "quiz_domaines")
OUTPUT_JSON = os.path.join(WORKSPACE, "CLF-C02 Ultime Prepa/CLF-02 App/questions_fr.json")

def clean_text(text):
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def parse_md_file(file_path, theme_id, theme_name, fiche_id):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Split content by question separator
    # We want to split on lines that are just '---' or similar separators
    # But let's be careful. The questions are usually separated by '---'
    # We can split on '---'
    blocks = re.split(r'\n---\n|\n---(?:\r?\n)', content)
    
    questions = []
    
    for block in blocks:
        block = block.strip()
        if not block:
            continue
        
        # Check if this block contains a question
        q_match = re.search(r'^Q(\d+)\.\s*([\s\S]+?)(?=\n[A-E]\.|\n✅|\n📝|$)', block)
        if not q_match:
            # Maybe it's a title block or end of file block
            continue
            
        q_num = int(q_match.group(1))
        q_text = clean_text(q_match.group(2))
        
        # Find options
        # Options are like: A. 4 or B. 5
        opts = []
        opt_matches = re.finditer(r'\n([A-E])\.\s*([\s\S]+?)(?=\n[A-E]\.|\n✅|\n📝|$)', block)
        for om in opt_matches:
            opts.append({
                "k": om.group(1),
                "t": clean_text(om.group(2))
            })
            
        # If no options found, try another pattern
        if not opts:
            # Try without newline if it's the first line after question text
            opt_matches = re.finditer(r'(?:^|\n)([A-E])\.\s*([\s\S]+?)(?=\n[A-E]\.|\n✅|\n📝|$)', block)
            for om in opt_matches:
                opts.append({
                    "k": om.group(1),
                    "t": clean_text(om.group(2))
                })
        
        # Find response
        ans_match = re.search(r'✅\s*Réponse\s*:\s*(.*)', block)
        correct_keys = []
        if ans_match:
            raw_ans = ans_match.group(1).upper()
            # Find all letters A-E in the response line
            correct_keys = re.findall(r'[A-E]', raw_ans)
            
        # Find explanation
        exp_match = re.search(r'📝\s*Explication\s*:\s*([\s\S]+)$', block)
        explanation = ""
        if exp_match:
            explanation = clean_text(exp_match.group(1))
            # Clean up potential end-of-file markers in the explanation
            explanation = re.sub(r'===+.*', '', explanation).strip()
            
        if opts and correct_keys:
            max_sel = len(correct_keys)
            is_multi = max_sel > 1
            
            # Additional fallback check for multiple choice in question text
            if not is_multi:
                if "SÉLECTIONNEZ DEUX" in q_text.upper() or "CHOISISSEZ DEUX" in q_text.upper() or "SELECT TWO" in q_text.upper() or "CHOOSE TWO" in q_text.upper():
                    max_sel = 2
                    is_multi = True
                elif "SÉLECTIONNEZ TROIS" in q_text.upper() or "CHOISISSEZ TROIS" in q_text.upper() or "SELECT THREE" in q_text.upper() or "CHOOSE THREE" in q_text.upper():
                    max_sel = 3
                    is_multi = True
            
            questions.append({
                "id": f"t{theme_id}f{fiche_id}q{q_num}",
                "theme_id": theme_id,
                "theme_name": theme_name,
                "fiche_id": fiche_id,
                "num": q_num,
                "text": q_text,
                "opts": opts,
                "ans": correct_keys,
                "multi": is_multi,
                "maxSel": max_sel,
                "explanation": explanation
            })
            
    return questions

def main():
    print("Début du parsing des fiches de quiz...")
    all_questions = []
    
    # List and sort themes from quiz_complet
    themes = sorted([d for d in os.listdir(QUIZ_COMPLET_DIR) if os.path.isdir(os.path.join(QUIZ_COMPLET_DIR, d))])
    
    for theme_idx, theme_dir in enumerate(themes, 1):
        theme_path = os.path.join(QUIZ_COMPLET_DIR, theme_dir)
        # Human readable theme name from folder name (e.g. 01_architecture_waf -> Architecture WAF)
        theme_display_name = theme_dir.split('_', 1)[1].replace('_', ' ').title()
        
        # List and sort fiches in this theme
        fiche_files = sorted([f for f in os.listdir(theme_path) if f.startswith('fiche') and f.endswith('.md')])
        
        print(f"Parsing du thème {theme_idx}/{len(themes)} : {theme_display_name} ({len(fiche_files)} fiches)")
        
        for fiche_file in fiche_files:
            # Extract fiche ID
            fiche_id_match = re.search(r'fiche(\d+)', fiche_file)
            fiche_id = int(fiche_id_match.group(1)) if fiche_id_match else 1
            
            file_path = os.path.join(theme_path, fiche_file)
            qs = parse_md_file(file_path, theme_idx, theme_display_name, fiche_id)
            all_questions.extend(qs)
            
    # Parse quiz_domaines
    domaine_files = sorted([f for f in os.listdir(QUIZ_DOMAINES_DIR) if f.endswith('.md')])
    print(f"\nParsing de {len(domaine_files)} domaines...")
    for dom_idx, dom_file in enumerate(domaine_files, 1):
        file_path = os.path.join(QUIZ_DOMAINES_DIR, dom_file)
        theme_display_name = f"Examen Blanc: {dom_file.replace('.md', '').replace('_', ' ').title()}"
        qs = parse_md_file(file_path, 100 + dom_idx, theme_display_name, 1)
        all_questions.extend(qs)
            
    # Save to JSON
    print(f"Total questions parsées : {len(all_questions)}")
    os.makedirs(os.path.dirname(OUTPUT_JSON), exist_ok=True)
    with open(OUTPUT_JSON, 'w', encoding='utf-8') as f:
        json.dump(all_questions, f, ensure_ascii=False, indent=2)
    print(f"Fichier JSON écrit avec succès dans : {OUTPUT_JSON}")

    # Save to JS (allows offline local file:// load without CORS issues)
    OUTPUT_JS = os.path.join(WORKSPACE, "CLF-C02 Ultime Prepa/CLF-02 App/questions_fr.js")
    with open(OUTPUT_JS, 'w', encoding='utf-8') as f:
        f.write("window.ALL_Q_DATA = ")
        json.dump(all_questions, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    print(f"Fichier JS écrit avec succès dans : {OUTPUT_JS}")

if __name__ == "__main__":
    main()
