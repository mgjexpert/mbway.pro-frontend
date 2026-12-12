# Inventário — marcas de pagamento

Os dez recursos foram importados do ZIP `Asset_MeiosDePagamento.zip` fornecido pelo utilizador na continuação da missão DESIGN-002. A missão declara autorização para utilizar os logótipos fornecidos. Nenhum recurso foi obtido de terceiros, redesenhado, recomprimido, recortado, filtrado ou recolorido.

Os bytes originais foram preservados. Apenas os nomes de PIX e USDT foram normalizados para caminhos descritivos. `manifest.json` regista nome original, caminho, dimensões, tamanho e SHA-256. A soma dos ficheiros é 43 775 bytes; não há transformação Vercel Image Optimization.

| Marca | Ficheiro original | Caminho local | Dimensões |
| --- | --- | --- | --- |
| MB WAY | mb-way.webp | mb-way.webp | 128 × 62 |
| Multibanco | multibanco.webp | multibanco.webp | 96 × 113 |
| Bizum | bizum.webp | bizum.webp | 256 × 76 |
| BLIK | blik.webp | blik.webp | 96 × 50 |
| PIX | 500px-Pix_(Brazil)_logo.svg.png | pix.png | 500 × 178 |
| USDT | images.png | usdt.png | 447 × 447 |
| American Express | amex.webp | amex.webp | 96 × 96 |
| Bancontact | bancontact.webp | bancontact.webp | 96 × 72 |
| Mastercard | mastercard.webp | mastercard.webp | 96 × 62 |
| Visa | visa.webp | visa.webp | 248 × 89 |

## Apresentação e disponibilidade

`components/payment-brand-rail.tsx` usa imagens estáticas com dimensões intrínsecas e `object-fit: contain`. A ordem preserva MB WAY antes de Multibanco. As dez marcas ficam numa linha desktop e numa grelha de cinco colunas em tablet/mobile. O símbolo USDT fornecido é acompanhado de um rótulo textual da moeda, separado da imagem.

Autorização visual não estabelece homologação comercial. A faixa não afirma que todas as marcas estão disponíveis: distingue aquisição de licenças pelo checkout de processamento de clientes ainda indisponível e indica homologação pendente. Os meios efetivamente disponíveis continuam determinados pelo backend. Não foram alterados os handlers ou o motor financeiro.

A maquete `ChatGPT Image Dec 11, 2026, 08_31_34 PM-1.png` não está incluída neste ZIP. Continua pendente o ficheiro original para comparação automatizada de fidelidade.
