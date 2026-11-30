# 🎸 Afinador de Violão

Afinador de violão web com **detecção de frequência em tempo real (algoritmo YIN)** via microfone e **diagrama interativo do violão** indicando visualmente a corda, a nota e a tarraxa correspondente.

## Recursos

- **Visualização interativa do violão (SVG):**
  - Mostra todas as 6 cordas e as 6 tarraxas (3+3) na mão do violão.
  - Destaca e anima a corda sendo afinada, acende a tarraxa correspondente e exibe um indicador visual com a nota (`E2`, `A2`, `D3`, `G3`, `B3`, `E4`) e a direção do ajuste (`↑ Aperte`, `↓ Afrouxe` ou `✓ Afinada`).
  - Clicar em qualquer corda ou tarraxa no violão seleciona a corda e toca a nota de referência sintetizada.
- **Modos Automático e Manual:**
  - **Auto:** identifica automaticamente qual corda está sendo tocada.
  - **Manual:** fixa uma corda específica para afinação precisa.
- **Afinações incluídas:** Padrão (`E A D G B E`), Drop D, Meio Tom Abaixo, Open G e DADGAD.
- **Medidor semicircular de precisão:** exibe nota detectada, frequência em Hz e desvio em cents (`±5 cents` = afinada).

## Executar localmente

Como o acesso ao microfone (`getUserMedia`) exige `localhost` ou `HTTPS`, sirva a pasta com um servidor HTTP local:

```bash
npx serve .
# ou
python -m http.server 8080
```
