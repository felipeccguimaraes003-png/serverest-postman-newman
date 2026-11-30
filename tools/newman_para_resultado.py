"""Converte o relatório JSON do Newman no resultado.json que a página lê.

Uso: python tools/newman_para_resultado.py saida/newman.json site/resultado.json

Cada requisição da coleção é um caso de teste (o ID vem no começo do nome,
"PN-LOJA-001 · ..."). Cada pm.test vira uma checagem visível no replay.
Nada de corpo de requisição, token ou senha vai para o resultado.json.
"""
import json
import os
import sys
from datetime import datetime, timezone

# pasta da coleção -> categoria mostrada na página
CATEGORIAS = {
    '1': 'loja',
    '2': 'cliente',
    '3': 'compra',
    '4': 'cancelamento',
    '5': 'faxina',
}


def mapear_itens(colecao):
    """Devolve {id do item: (categoria, explicação)} percorrendo as pastas."""
    mapa = {}

    def andar(itens, categoria):
        for it in itens:
            if 'item' in it:  # pasta
                andar(it['item'], CATEGORIAS.get(it['name'].split(' ')[0], categoria))
            else:
                desc = it.get('request', {}).get('description')
                texto = desc.get('content') if isinstance(desc, dict) else desc
                mapa[it['id']] = (categoria, (texto or '').strip())

    andar(colecao.get('item', []), 'outros')
    return mapa


def rota(url):
    caminho = '/' + '/'.join(url.get('path') or [])
    query = '&'.join(f"{q['key']}={q.get('value', '')}" for q in url.get('query') or [] if not q.get('disabled'))
    return caminho + (f'?{query}' if query else '')


def converter(relatorio):
    run = relatorio['run']
    mapa = mapear_itens(relatorio['collection'])
    testes = []
    for ex in run['executions']:
        nome_item = ex['item']['name']
        id_caso, _, nome = nome_item.partition(' · ')
        categoria, explicacao = mapa.get(ex['item']['id'], ('outros', ''))
        resposta = ex.get('response')
        erro_req = ex.get('requestError')
        chamada = {
            'metodo': ex['request']['method'],
            'rota': rota(ex['request']['url']),
            'status': resposta['code'] if resposta else 0,
            'ms': resposta['responseTime'] if resposta else 0,
            'fase': 'teste',
        }
        checagens, falhas = [], []
        for a in ex.get('assertions') or []:
            if a.get('skipped'):
                checagens.append(f"– {a['assertion']}")
            elif a.get('error'):
                checagens.append(f"✕ {a['assertion']}")
                falhas.append(f"{a['assertion']}: {a['error'].get('message', '')}")
            else:
                checagens.append(f"✔ {a['assertion']}")

        if erro_req:
            status, categoria = 'falha', 'indisponibilidade'
            mensagem = f"A API não respondeu em {chamada['metodo']} {chamada['rota']}: {erro_req.get('message', '')}"
        elif falhas:
            status, mensagem = 'falha', '; '.join(falhas)
        elif not checagens:
            status, mensagem = 'ignorado', 'requisição sem nenhuma checagem'
        else:
            status, mensagem = 'aprovado', None

        testes.append({
            'id': id_caso.strip(),
            'nome': (nome or nome_item).strip(),
            'status': status,
            'categoria': categoria,
            'mensagem': mensagem,
            'duracaoMs': chamada['ms'],
            'chamadas': [chamada],
            'notas': checagens,
            'explicacao': explicacao,
        })

    t = run['timings']
    contar = lambda s: sum(1 for x in testes if x['status'] == s)
    repo = os.environ.get('GITHUB_REPOSITORY')
    run_id = os.environ.get('GITHUB_RUN_ID')
    servidor = os.environ.get('GITHUB_SERVER_URL', 'https://github.com')
    return {
        'schema': 1,
        'projeto': 'postman',
        'executadoEm': datetime.fromtimestamp(t['started'] / 1000, timezone.utc).isoformat(),
        'duracaoSegundos': round((t['completed'] - t['started']) / 1000, 2),
        'commit': (os.environ.get('GITHUB_SHA') or 'local')[:7],
        'relatorioUrl': 'relatorio.html',
        **({'execucaoUrl': f'{servidor}/{repo}/actions/runs/{run_id}'} if repo and run_id else {}),
        'ambiente': {
            'api': os.environ.get('SERVEREST_VERSAO', 'ServeRest (Docker local)'),
            'baseUrl': next((v['value'] for v in relatorio.get('environment', {}).get('values', []) if v['key'] == 'baseUrl'), None),
            'ferramenta': os.environ.get('NEWMAN_VERSAO', 'newman'),
        },
        'checagens': {
            'total': run['stats']['assertions']['total'],
            'falhas': run['stats']['assertions']['failed'],
        },
        'totais': {'aprovados': contar('aprovado'), 'falhas': contar('falha'), 'ignorados': contar('ignorado')},
        'testes': testes,
    }


if __name__ == '__main__':
    origem, destino = sys.argv[1], sys.argv[2]
    with open(origem, encoding='utf-8') as f:
        resultado = converter(json.load(f))
    with open(destino, 'w', encoding='utf-8') as f:
        json.dump(resultado, f, ensure_ascii=False, indent=2)
    tot = resultado['totais']
    print(f"{destino}: {tot['aprovados']} aprovados, {tot['falhas']} falhas, {tot['ignorados']} pulados "
          f"({resultado['checagens']['total']} checagens)")
