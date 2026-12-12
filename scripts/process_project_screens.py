"""Convierte las capturas de proyectos (PNG 1920x1080) a WebP livianos para la galería.

Uso: python scripts/process_project_screens.py <carpeta-de-capturas>
La carpeta tiene subcarpetas por proyecto con los PNG originales numerados.
Escribe en public/images/<proyecto>/<nombre>.webp.
"""
import os
import sys
from PIL import Image

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT_DIR = os.path.join(ROOT_DIR, "public", "images")
WIDTH = 1600
QUALITY = 80

# proyecto -> [(prefijo del PNG original, nombre de salida)]
SCREENS = {
    "beta-stroller": [
        ("01-", "inicio"),
        ("02-", "catalogo"),
        ("03-", "producto"),
        ("41-", "fechas"),
        ("42-", "reserva"),
        ("43-", "reserva-entrega"),
        ("29-", "bob-single"),
        ("27-", "city-single"),
        ("28-", "city-double"),
        ("19-", "precios"),
        ("11-", "pasos"),
        ("14-", "nosotros"),
        ("32-", "contacto"),
        ("33-", "preguntas"),
        ("06-", "galeria"),
        ("35-", "afiliados"),
        ("07-", "seguimiento"),
        ("38-", "contrato"),
    ],
    "somos-mente-y-alma": [
        ("01-", "inicio"),
        ("02-", "sesiones"),
        ("03-", "formaciones"),
        ("04-", "sobre-mi"),
        ("05-", "preguntas"),
        ("06-", "contacto"),
        ("08-", "panel-inicio"),
        ("09-", "panel-productos"),
    ],
    "gr-rehab": [
        ("01-", "inicio"),
        ("02-", "enfoque"),
        ("03-", "sobre-german"),
        ("05-", "agenda"),
        ("06-", "contacto"),
        ("09-", "panel-agenda"),
        ("10-", "panel-servicios"),
    ],
    "frasco-de-peliculas": [
        ("01-", "inicio"),
        ("03-", "catalogo"),
        ("04-", "ficha"),
        ("05-", "ficha-serie"),
        ("09-", "grupos"),
        ("10-", "grupo"),
        ("11-", "propuestas"),
        ("14-", "sorteo"),
    ],
}


def main(src_root: str) -> None:
    for project, screens in SCREENS.items():
        src_dir = os.path.join(src_root, project)
        files = sorted(f for f in os.listdir(src_dir) if f.lower().endswith(".png"))
        out_dir = os.path.join(OUT_DIR, project)
        os.makedirs(out_dir, exist_ok=True)
        for prefix, name in screens:
            match = [f for f in files if f.startswith(prefix)]
            if len(match) != 1:
                raise SystemExit(f"{project}: se esperaba un PNG con prefijo {prefix}, hay {match}")
            im = Image.open(os.path.join(src_dir, match[0])).convert("RGB")
            h = round(im.height * WIDTH / im.width)
            im = im.resize((WIDTH, h), Image.LANCZOS)
            out = os.path.join(out_dir, f"{name}.webp")
            im.save(out, "WEBP", quality=QUALITY, method=6)
            print(f"{project}/{name}.webp  {os.path.getsize(out) // 1024} KB  <- {match[0]}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    main(sys.argv[1])
