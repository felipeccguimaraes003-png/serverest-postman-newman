# Passa no caixa? · Jornada de compra da ServeRest com Postman e Newman

**▶ Página do projeto: https://felipeccguimaraes003-png.github.io/serverest-postman-newman/**

Uma coleção do Postman que faz uma compra inteira na loja de estudos [ServeRest](https://serverest.dev): abre a loja, atende o cliente, passa no caixa, se arrepende e faz a faxina. São 26 requisições em ordem, cada uma passando token, ID e estoque para a próxima por variáveis de coleção, com 75 checagens (`pm.test`) por rodada: 49 escritas nas requisições e 1 de tempo de resposta no nível da coleção, que roda em cada uma das 26 (49 + 26 = 75).

O Newman roda a mesma coleção no GitHub Actions contra a ServeRest em Docker. A página (pasta `site/`) reproduz a última execução real num visual de video game: cada requisição aparece com método, rota, status, tempo e as checagens, e se alguma quebrar é GAME OVER com o ID do caso.

## O que a coleção cobre

| Pasta | Casos | O que confere |
|---|---|---|
| 1 · Abrindo a loja | PN-LOJA-001 a 004 | Cadastro e login do admin; produto cadastrado e conferido pelo ID |
| 2 · Chega o cliente | PN-CLI-001 a 005 | Cadastro e login; senha errada (401); cliente cadastrando produto (403); carrinho sem token (401) |
| 3 · Carrinho e caixa | PN-COMP-001 a 007 | Estoque antes e depois; conta do carrinho (3 × R$ 120 = R$ 360); um carrinho por vez; concluir mantém a baixa |
| 4 · Arrependimento | PN-VOLTA-001 a 005 | Cancelar devolve o estoque inteiro; pedido acima do estoque é recusado |
| 5 · Contrato e faxina | PN-FIM-001 a 005 | JSON Schema da lista de produtos; exclusão de produto e usuários; nada sobra no banco |

Em todas as requisições, um script no nível da coleção confere se a resposta veio abaixo de `limiteMs` (1 s no ambiente local).

## Rodar na sua máquina

Precisa de Docker Desktop aberto e Git. O Newman roda pelo Docker, então não precisa instalar Node.

```powershell
docker run -d --name serverest -p 3000:3000 paulogoncalvesbh/serverest:3.5.0
git clone https://github.com/felipeccguimaraes003-png/serverest-postman-newman.git
cd serverest-postman-newman
docker run --rm -v "${PWD}:/etc/newman" dannydainton/htmlextra run postman/serverest.postman_collection.json -e postman/local.postman_environment.json --env-var baseUrl=http://host.docker.internal:3000 -r cli,json,htmlextra --reporter-json-export saida/newman.json --reporter-htmlextra-export saida/relatorio.html
```

Para ver a página com a sua rodada:

```powershell
python tools/newman_para_resultado.py saida/newman.json site/resultado.json
python -m http.server 8000 --directory site
```

No Postman: **Import** nos dois arquivos da pasta `postman/` e **Run collection** com o ambiente "ServeRest local (Docker)".

## Estrutura

```
postman/
  serverest.postman_collection.json   a coleção (26 requisições em 5 pastas)
  local.postman_environment.json      baseUrl e limiteMs
tools/
  newman_para_resultado.py            relatório JSON do Newman -> site/resultado.json
site/                                 a página (HTML, CSS e JS puros, sem build)
.github/workflows/newman.yml          CI: ServeRest em Docker, Newman, publicação no Pages
```

## CI

A cada push na `main` (e a cada 3 dias), o GitHub Actions sobe a ServeRest como serviço, roda a coleção com o Newman, gera o `resultado.json` e o relatório htmlextra e publica a pasta `site/` no GitHub Pages. O site sai mesmo quando alguma checagem falha: aí a página mostra o GAME OVER, e o job fica vermelho.

O `resultado.json` só leva o que a página precisa: ID, nome, status, método, rota, status HTTP, tempo e o nome de cada checagem. Nada de corpo de requisição, token ou senha. O relatório htmlextra omite o header `Authorization`.

## A página

Mesmo visual do projeto irmão [O saldo fecha?](https://github.com/felipeccguimaraes003-png/serverest-testes-api-pytest) (pytest), adaptado para o Newman. `?demo=falhas-multiplas`, `?demo=api-fora` e os outros estados de exemplo mostram como a página reage a cada situação sem precisar quebrar a API.

## Como este projeto foi feito

A ideia, o escopo e as decisões são meus: o problema a resolver, o que entra e o que fica de fora, o visual e os critérios de qualidade. O código, os testes e a documentação foram escritos com o Claude, uma IA da Anthropic, a partir das minhas instruções; por isso os commits trazem "Co-Authored-By: Claude". Revisei todo o código e os documentos antes de publicar, pedi correções e apontei defeitos.

## Projetos irmãos

- [O saldo fecha?](https://github.com/felipeccguimaraes003-png/serverest-testes-api-pytest): 30 testes de API em pytest.
- [Pode liberar?](https://github.com/felipeccguimaraes003-png/serverest-documentacao-qa): plano de teste, casos, matriz de rastreabilidade e bug reports. Cada requisição daqui está ligada a um caso de lá, e a [página](https://felipeccguimaraes003-png.github.io/serverest-documentacao-qa/) usa a última rodada deste projeto para dizer se pode liberar.
