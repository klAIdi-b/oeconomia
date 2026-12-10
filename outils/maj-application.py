#!/usr/bin/env python3
"""Œconomia, application installable : met à jour la liste des fichiers enregistrés hors ligne.

À lancer depuis la racine du dépôt après avoir ajouté, renommé ou supprimé un fichier du site :

    python outils/maj-application.py
    python outils/maj-application.py CHEMIN_DU_SITE_GENERE   (pour la version hébergée, si sw.js y est copié)

Le script parcourt le dossier, écrit la liste dans sw.js (entre les repères FICHIERS:debut et FICHIERS:fin)
et ne touche à rien d'autre. Sans lui, un nouveau fichier reste consultable en ligne et s'enregistre
hors ligne dès qu'il est ouvert une première fois ; le script sert seulement à le rendre disponible d'avance.
"""
import pathlib
import re
import sys

RACINE = pathlib.Path(__file__).resolve().parent.parent
EXCLUS_DOSSIERS = {".git", ".github", "outils", "node_modules", "audit-annexes", "partage"}
EXCLUS_FICHIERS = {"sw.js", "README.md", "LICENSE.md", "CLAUDE.md"}
EXTENSIONS = {".html", ".js", ".css", ".json", ".webmanifest", ".woff2", ".png", ".jpg", ".jpeg", ".svg", ".webp"}


def fichiers():
    for p in sorted(RACINE.rglob("*")):
        rel = p.relative_to(RACINE)
        if not p.is_file() or rel.parts[0] in EXCLUS_DOSSIERS or p.name in EXCLUS_FICHIERS:
            continue
        if p.suffix.lower() not in EXTENSIONS or p.name.startswith("google"):
            continue
        # Les pages HTML de la version hébergée répètent toute l'application (environ 45 Mo en tout) :
        # seul l'accueil est enregistré d'avance, les autres le sont quand on les ouvre.
        if p.suffix.lower() == ".html" and rel.as_posix() != "index.html":
            continue
        yield rel.as_posix()


def main():
    global RACINE
    if len(sys.argv) > 1:
        RACINE = pathlib.Path(sys.argv[1]).resolve()
    sw = RACINE / "sw.js"
    texte = sw.read_text(encoding="utf-8")
    liste = list(fichiers())
    lignes = ",\n".join("  " + ", ".join(f'"{f}"' for f in liste[i:i + 6]) for i in range(0, len(liste), 6))
    bloc = f"const FICHIERS = [\n{lignes}\n];"
    motif = re.compile(r"(/\* FICHIERS:debut[^\n]*\*/\n).*?(\n/\* FICHIERS:fin \*/)", re.S)
    if not motif.search(texte):
        sys.exit("Repères FICHIERS:debut et FICHIERS:fin introuvables dans sw.js")
    nouveau = motif.sub(lambda m: m.group(1) + bloc + m.group(2), texte)
    if nouveau != texte:
        sw.write_text(nouveau, encoding="utf-8")
        print(f"sw.js mis à jour : {len(liste)} fichiers.")
    else:
        print(f"sw.js déjà à jour : {len(liste)} fichiers.")


if __name__ == "__main__":
    main()
