"""Tratamento das fotos do site (Fonteles & Melo).

Gera, para cada foto real do escritório e dos sócios, duas versões:
  <nome>.webp      cor tratada: dessaturada, sombras puxadas para o verde da marca,
                   pretos levantados, vinheta suave
  <nome>-duo.webp  duotom verde da marca (verde-noite -> névoa)

No site a versão -duo aparece primeiro e "revela" para a cor conforme a foto entra
na tela. As duas versões têm o mesmo enquadramento, então a troca é só de opacidade.

Uso:  python scripts/tratar-fotos.py
"""
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "site-atual"
OUT = ROOT / "public" / "img"

NOITE = np.array([6, 31, 22], float)
VERDE = np.array([0, 59, 40], float)
MEIO = np.array([40, 98, 76], float)
NEVOA = np.array([222, 234, 226], float)

# nome de saída: (origem, largura, crop opcional como frações l, t, r, b)
FOTOS = {
    "hero-predio": ("escritorio/bs-design-corporate-towers.jpg", 1600, None),
    "hero-predio-900": ("escritorio/bs-design-corporate-towers.jpg", 900, None),
    "sala-individual": ("escritorio/sala-reuniao-individual.jpeg", 680, None),
    "sala-reunioes": ("escritorio/sala-reunioes-1.jpeg", 680, None),
    # retratos de 2026 (originais em assets/socios/)
    "socio-lucas": ("../socios/lucas-melo-2026.jpg", 864, None),
    "socio-diego": ("../socios/diego-fonteles-2026.jpg", 864, None),
}


def carregar(path: Path) -> np.ndarray:
    im = Image.open(path)
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        fundo = Image.new("RGBA", im.size, (18, 38, 30, 255))
        im = Image.alpha_composite(fundo, im)
    return np.asarray(im.convert("RGB"), float) / 255.0


def curva_s(x: np.ndarray, forca: float = 0.18) -> np.ndarray:
    # contraste suave em S: escurece as sombras, abre as altas, preserva 0, 0.5 e 1
    return np.clip(x - forca * np.sin(2 * np.pi * x) / (2 * np.pi) * 4, 0, 1)


def vinheta(h: int, w: int, forca: float) -> np.ndarray:
    y, x = np.mgrid[0:h, 0:w]
    d = np.sqrt(((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2) / np.sqrt(2)
    return 1 - forca * np.clip((d - 0.35) / 0.65, 0, 1) ** 1.6


def cor_tratada(rgb: np.ndarray) -> np.ndarray:
    lum = (rgb @ np.array([0.2126, 0.7152, 0.0722]))[..., None]
    x = lum + (rgb - lum) * 0.8                      # dessatura 20%
    x = curva_s(x, 0.18)
    lum = (x @ np.array([0.2126, 0.7152, 0.0722]))[..., None]
    sombra = (1 - lum) ** 2.2
    x = x * (1 - 0.32 * sombra) + (VERDE / 255) * 0.32 * sombra   # sombras no verde
    x = x * (1 - 0.06 * lum ** 2) + (NEVOA / 255) * 0.06 * lum ** 2  # altas levemente frias
    x = NOITE / 255 * 0.55 + x * (1 - NOITE / 255 * 0.55)          # pretos levantados
    x = x * vinheta(*x.shape[:2], 0.28)[..., None] + (NOITE / 255) * (1 - vinheta(*x.shape[:2], 0.28)[..., None])
    return np.clip(x, 0, 1)


def duotom(rgb: np.ndarray) -> np.ndarray:
    lum = rgb @ np.array([0.2126, 0.7152, 0.0722])
    lum = curva_s(np.clip((lum - 0.04) / 0.92, 0, 1), 0.2)[..., None]
    baixo = NOITE + (MEIO - NOITE) * np.clip(lum / 0.5, 0, 1)
    alto = MEIO + (NEVOA - MEIO) * np.clip((lum - 0.5) / 0.5, 0, 1)
    x = np.where(lum < 0.5, baixo, alto) / 255
    v = vinheta(*x.shape[:2], 0.22)[..., None]
    return np.clip(x * v + (NOITE / 255) * (1 - v), 0, 1)


def salvar(arr: np.ndarray, largura: int, destino: Path) -> None:
    im = Image.fromarray((arr * 255).round().astype(np.uint8))
    if im.width != largura:
        im = im.resize((largura, round(im.height * largura / im.width)), Image.LANCZOS)
    im.save(destino, "WEBP", quality=82, method=6)
    print(f"{destino.name:28s} {im.size}  {destino.stat().st_size // 1024} KB")


if __name__ == "__main__":
    for nome, (origem, largura, _) in FOTOS.items():
        rgb = carregar(SRC / origem)
        salvar(cor_tratada(rgb), largura, OUT / f"{nome}.webp")
        salvar(duotom(rgb), largura, OUT / f"{nome}-duo.webp")
