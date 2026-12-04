#!/usr/bin/env python3
"""
scripts/validate_slides.py — Validador Deterministico de Schema, Imagens e Overflow 16:9

Executa auditoria automatizada em headless Chromium (1920x1080) sobre todos os slides de um encontro,
retornando apenas os slides com erros ou avisos para economizar tokens durante ajustes.

Uso:
    python scripts/validate_slides.py <encontro> [--json] [--strict] [--base-url URL]
"""

import argparse
import json
import logging
import os
import socket
import sys
import threading
import time
from typing import Any, Dict, List, Optional

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if ROOT_DIR not in sys.path:
    sys.path.insert(0, ROOT_DIR)

if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

from playwright.sync_api import sync_playwright

KNOWN_SLIDE_TYPES = {
    "capa",
    "apresentacao",
    "cronograma",
    "pilares",
    "fora-escopo",
    "requisito-email",
    "quebra-gelo",
    "comparativo",
    "secao",
    "titulo-secao",
    "citacao",
    "grid-exemplos",
    "missao-email",
    "missao-diagnostica",
    "fechamento",
    "somente-imagem",
    "screenshot-showcase",
    "ia-ficcao",
    "ia-estreita",
    "teste-prompt",
    "quadro-comparativo",
    "conceito-analogia",
    "sequencia-visual",
    "comparacao-prompt-visual",
}

STAGE_CSS = """
html, body {
    width: 1920px !important;
    height: 1080px !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow: hidden !important;
}
* {
    animation: none !important;
    transition: none !important;
}
.projector-topbar,
.presenter-notes-drawer,
.interval-overlay-stage,
#questions-overlay,
.topbar-revealed {
    display: none !important;
}
#deck-viewport {
    width: 1920px !important;
    height: 1080px !important;
    margin: 0 !important;
    padding: 0 !important;
    display: block !important;
    overflow: hidden !important;
}
#deck-stage {
    width: 1920px !important;
    height: 1080px !important;
    margin: 0 !important;
    padding: 0 !important;
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    transform: none !important;
    box-sizing: border-box !important;
}
#slide-container.slide-card {
    width: 1920px !important;
    height: 1080px !important;
    box-sizing: border-box !important;
}
"""

JS_VALIDATE_SLIDES = """
(knownTypes) => {
    const data = window.CURSO_IA_CURRENT_DATA || {};
    const slides = Array.isArray(data.slidesComNotas) ? data.slidesComNotas : [];
    const engine = window.__projectorEngine;
    const knownSet = new Set(knownTypes);
    const results = [];

    function nonEmpty(v) {
        return typeof v === 'string' ? v.trim().length > 0 : Boolean(v);
    }

    function checkSchema(s) {
        const errors = [];
        const warnings = [];
        const tipo = s.tipo;

        if (!tipo) {
            errors.push("Campo obrigatorio ausente: tipo");
        } else if (!knownSet.has(tipo) && !Array.isArray(s.colunas)) {
            errors.push(`Tipo desconhecido sem fallback colunas: '${tipo}'`);
        }

        if (!nonEmpty(s.titulo)) {
            errors.push("Campo obrigatorio ausente: titulo");
        } else if (typeof s.titulo === 'string' && s.titulo.length > 85) {
            warnings.push(`titulo longo (${s.titulo.length} chars > 85)`);
        }

        if (typeof s.subtitulo === 'string' && s.subtitulo.length > 170) {
            warnings.push(`subtitulo longo (${s.subtitulo.length} chars > 170)`);
        }

        switch (tipo) {
            case 'capa':
                if (!nonEmpty(s.subtitulo)) errors.push("capa exige subtitulo");
                if (!Array.isArray(s.detalhes) || s.detalhes.length === 0) errors.push("capa exige detalhes[]");
                break;
            case 'apresentacao':
                if (!Array.isArray(s.itensDestaque) || s.itensDestaque.length === 0) {
                    errors.push("apresentacao exige itensDestaque[]");
                }
                break;
            case 'comparativo':
                if (!(s.caixa1 && s.caixa2) && (!Array.isArray(s.colunas) || s.colunas.length === 0)) {
                    errors.push("comparativo exige colunas[] ou caixa1/caixa2");
                }
                break;
            case 'quadro-comparativo':
                if (!Array.isArray(s.linhasTabela) || s.linhasTabela.length === 0) {
                    errors.push("quadro-comparativo exige linhasTabela[]");
                }
                break;
            case 'missao-diagnostica':
                if (!Array.isArray(s.passos) || s.passos.length === 0) {
                    errors.push("missao-diagnostica exige passos[]");
                }
                break;
            case 'somente-imagem':
            case 'screenshot-showcase':
                if (!nonEmpty(s.imagem)) errors.push(`${tipo} exige imagem`);
                break;
            case 'conceito-analogia':
                if (!nonEmpty(s.imagem || s.imagemPrincipal)) errors.push("conceito-analogia exige imagem");
                break;
            case 'sequencia-visual':
                if (!Array.isArray(s.etapas) || s.etapas.length === 0) errors.push("sequencia-visual exige etapas[]");
                break;
            case 'comparacao-prompt-visual':
                if (!(s.ladoA || s.promptA) || !(s.ladoB || s.promptB)) {
                    errors.push("comparacao-prompt-visual exige ladoA e ladoB");
                }
                break;
            case 'teste-prompt':
                if (!nonEmpty(s.promptUtilizado)) errors.push("teste-prompt exige promptUtilizado");
                if (!s.respostaObtida) errors.push("teste-prompt exige respostaObtida");
                break;
            case 'fechamento':
                if (!nonEmpty(s.conclusao || s.subtitulo)) errors.push("fechamento exige conclusao ou subtitulo");
                break;
            default:
                break;
        }

        const np = s.notasProfessora;
        if (!np || typeof np !== 'object') {
            warnings.push("notasProfessora ausente");
        } else {
            const missingAxes = [];
            if (!np.conceito || !nonEmpty(np.conceito.titulo) || !nonEmpty(np.conceito.definicao)) {
                missingAxes.push("conceito");
            }
            if (!nonEmpty(np.mecanica)) missingAxes.push("mecanica");
            if (!nonEmpty(np.armadilhaComum)) missingAxes.push("armadilhaComum");
            if (!Array.isArray(np.faqAlunos) || np.faqAlunos.length === 0) missingAxes.push("faqAlunos");
            if (missingAxes.length > 0) {
                warnings.push(`notasProfessora incompleta (faltam: ${missingAxes.join(', ')})`);
            }
        }

        return { errors, warnings };
    }

    for (let idx = 0; idx < slides.length; idx++) {
        const s = slides[idx];
        const schema = checkSchema(s);
        const errors = [...schema.errors];
        const warnings = [...schema.warnings];

        engine.renderSlide(idx);

        const card = document.getElementById('slide-container');
        if (!card) {
            errors.push("#slide-container nao encontrado no DOM");
            results.push({ numero: idx + 1, tipo: s.tipo || '', titulo: s.titulo || '', errors, warnings });
            continue;
        }

        const imgs = Array.from(card.querySelectorAll('img'));
        const brokenImgs = imgs
            .filter((img) => !img.complete || img.naturalWidth === 0)
            .map((img) => img.getAttribute('src') || '(sem src)');
        if (brokenImgs.length > 0) {
            errors.push(`Imagem quebrada: ${brokenImgs.join(', ')}`);
        }

        const textContent = card.innerText || '';
        if (/\bundefined\b/.test(textContent)) {
            errors.push("Texto renderizado contem literal 'undefined'");
        }
        if (textContent.includes('[object Object]')) {
            errors.push("Texto renderizado contem '[object Object]'");
        }

        const cardOverflowY = Math.round(card.scrollHeight - card.clientHeight);
        const cardOverflowX = Math.round(card.scrollWidth - card.clientWidth);
        if (cardOverflowY > 2) {
            errors.push(`overflowY em #slide-container (+${cardOverflowY}px)`);
        }
        if (cardOverflowX > 2) {
            errors.push(`overflowX em #slide-container (+${cardOverflowX}px)`);
        }

        const bodyEl = card.querySelector('.slide-body');
        if (bodyEl) {
            const bodyOverflowY = Math.round(bodyEl.scrollHeight - bodyEl.clientHeight);
            const bodyOverflowX = Math.round(bodyEl.scrollWidth - bodyEl.clientWidth);
            if (bodyOverflowY > 2 && cardOverflowY <= 2) {
                errors.push(`overflowY em .slide-body (+${bodyOverflowY}px)`);
            }
            if (bodyOverflowX > 2 && cardOverflowX <= 2) {
                errors.push(`overflowX em .slide-body (+${bodyOverflowX}px)`);
            }
        }

        const cardRect = card.getBoundingClientRect();
        let maxBottomDelta = 0;
        let maxRightDelta = 0;
        for (const el of card.querySelectorAll('*')) {
            const st = window.getComputedStyle(el);
            if (st.display === 'none' || st.visibility === 'hidden' || st.opacity === '0') continue;
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 && rect.height === 0) continue;
            const bottomDelta = rect.bottom - cardRect.bottom;
            const rightDelta = rect.right - cardRect.right;
            if (bottomDelta > maxBottomDelta) maxBottomDelta = bottomDelta;
            if (rightDelta > maxRightDelta) maxRightDelta = rightDelta;
        }
        if (maxBottomDelta > 2 && cardOverflowY <= 2) {
            errors.push(`Elemento excede borda inferior do palco (+${Math.round(maxBottomDelta)}px)`);
        }
        if (maxRightDelta > 2 && cardOverflowX <= 2) {
            errors.push(`Elemento excede borda direita do palco (+${Math.round(maxRightDelta)}px)`);
        }

        if (errors.length > 0 || warnings.length > 0) {
            results.push({
                numero: idx + 1,
                tipo: s.tipo || '',
                titulo: s.titulo || '',
                errors,
                warnings
            });
        }
    }

    return { totalSlides: slides.length, issues: results };
}
"""


def find_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        return sock.getsockname()[1]


def is_port_listening(host: str, port: int) -> bool:
    try:
        with socket.create_connection((host, port), timeout=0.2):
            return True
    except OSError:
        return False


def ensure_server_running(port: Optional[int] = None) -> int:
    if port is None and is_port_listening("127.0.0.1", 5000):
        return 5000

    import flask.cli
    from app import app

    flask.cli.show_server_banner = lambda *args, **kwargs: None
    logging.getLogger("werkzeug").setLevel(logging.ERROR)

    server_port = port or find_free_port()
    server_thread = threading.Thread(
        target=lambda: app.run(host="127.0.0.1", port=server_port, debug=False, use_reloader=False),
        daemon=True,
    )
    server_thread.start()

    deadline = time.time() + 6.0
    while time.time() < deadline:
        if is_port_listening("127.0.0.1", server_port):
            return server_port
        time.sleep(0.15)

    return server_port


def validate_meeting(meeting_id: int, base_url: Optional[str] = None) -> Dict[str, Any]:
    if not base_url:
        port = ensure_server_running()
        base_url = f"http://127.0.0.1:{port}"

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page = context.new_page()

        page_errors: List[str] = []
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        page.goto(f"{base_url}/login")
        page.fill('input[name="username"]', "lucio")
        page.fill('input[name="password"]', "coord@lucio2026")
        page.click('button[type="submit"]')
        page.wait_for_url(f"{base_url}/")

        page.goto(f"{base_url}/slides/{meeting_id}?slide=1")
        page.wait_for_selector("#deck-stage", timeout=10000)
        page.wait_for_function("() => typeof window.__projectorEngine !== 'undefined'", timeout=10000)

        page.emulate_media(media="screen")
        page.add_style_tag(content=STAGE_CSS)
        page.evaluate("() => document.fonts ? document.fonts.ready : Promise.resolve()")
        page.wait_for_timeout(150)

        # Garante carregamento completo de todas as imagens locais antes da leitura de dimensoes
        raw = page.evaluate(
            """async (knownTypes) => {
                const data = window.CURSO_IA_CURRENT_DATA || {};
                const slides = Array.isArray(data.slidesComNotas) ? data.slidesComNotas : [];
                const engine = window.__projectorEngine;
                for (let idx = 0; idx < slides.length; idx++) {
                    engine.renderSlide(idx);
                    const imgs = Array.from(document.querySelectorAll('#slide-container img'));
                    await Promise.all(imgs.map((img) => {
                        if (img.complete) return Promise.resolve();
                        return new Promise((res) => {
                            const done = () => res();
                            img.addEventListener('load', done, { once: true });
                            img.addEventListener('error', done, { once: true });
                            setTimeout(done, 2000);
                        });
                    }));
                }
                return true;
            }""",
            sorted(KNOWN_SLIDE_TYPES),
        )
        _ = raw
        report = page.evaluate(JS_VALIDATE_SLIDES, sorted(KNOWN_SLIDE_TYPES))
        browser.close()

    issues = report.get("issues", [])
    error_count = sum(len(item.get("errors", [])) for item in issues)
    warning_count = sum(len(item.get("warnings", [])) for item in issues)

    return {
        "meeting": meeting_id,
        "totalSlides": report.get("totalSlides", 0),
        "errorCount": error_count,
        "warningCount": warning_count,
        "pageErrors": page_errors,
        "issues": issues,
    }


def print_compact_report(result: Dict[str, Any]) -> None:
    meeting = result["meeting"]
    total = result["totalSlides"]
    err_cnt = result["errorCount"]
    warn_cnt = result["warningCount"]

    print(f"[VALIDATE] Encontro {meeting} | {total} slides | {err_cnt} erro(s) | {warn_cnt} aviso(s)")

    for pe in result.get("pageErrors", []):
        print(f"  [PAGEERROR] {pe}")

    for item in result.get("issues", []):
        num = item["numero"]
        tipo = item["tipo"] or "sem-tipo"
        titulo = (item["titulo"] or "")[:52]
        print(f"\n  Slide {num} ({tipo}) — {titulo}")
        for err in item.get("errors", []):
            print(f"    [ERRO]  {err}")
        for warn in item.get("warnings", []):
            print(f"    [AVISO] {warn}")

    if err_cnt == 0 and warn_cnt == 0 and not result.get("pageErrors"):
        print("  [OK] Zero overflow, zero imagens quebradas e schema 100% valido.")


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Valida schema, imagens e overflow 1920x1080 dos slides de um encontro."
    )
    parser.add_argument("encontro", type=int, help="Numero do encontro (ex: 5, 6)")
    parser.add_argument("--json", action="store_true", help="Imprime o relatorio em formato JSON")
    parser.add_argument("--strict", action="store_true", help="Retorna codigo 1 tambem se houver avisos")
    parser.add_argument("--base-url", help="URL base de um servidor ja em execucao (ex: http://127.0.0.1:5000)")
    args = parser.parse_args()

    result = validate_meeting(args.encontro, base_url=args.base_url)

    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        print_compact_report(result)

    has_fail = result["errorCount"] > 0 or bool(result["pageErrors"]) or (args.strict and result["warningCount"] > 0)
    sys.exit(1 if has_fail else 0)


if __name__ == "__main__":
    main()
