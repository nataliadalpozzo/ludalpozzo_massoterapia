# Site da Luciana Dal Pozzo · Massoterapia

Site estático (catálogo de serviços + agendamento pelo WhatsApp). Não precisa de servidor, banco de dados nem mensalidade: o GitHub Pages hospeda de graça.

## O que tem na pasta

| Arquivo | Para que serve |
|---|---|
| `index.html` | A página |
| `css/style.css` | Visual (cores, fontes, animações) |
| `js/config.js` | **Os dados que você edita**: WhatsApp, Instagram, endereço, duração, preços |
| `js/main.js` | Funcionamento (botões do WhatsApp, filtro, formulário) |
| `img/` | Fotos e ícone da aba |
| `fonts/` | Fonte Instrument Serif (a mesma do folder e do cartão) |
| `.nojekyll` | Arquivo vazio que o GitHub Pages usa. Não apague |

## Editar endereço, duração e preços

Abra `js/config.js` (dá para editar direto no site do GitHub, no ícone de lápis) e preencha entre as aspas:

```js
endereco: "Rua Exemplo, 123 · Centro · Medianeira-PR",
duracao: "50 min",
precoPacote5: "R$ 900",
precoTopDupla: "R$ 350",
```

Cada massagem do catálogo tem o seu preço (`precoEnergetica`, `precoTopRelax`, `precoTopRedux`, `precoMioTop`, `precoPosOperatoria`, `precoTopDupla`). Se ficar vazio, aparece "Consulte".

Campo vazio (`""`) some do site sozinho. Por isso, enquanto não houver endereço, o site mostra "Medianeira-PR · hora marcada", e a duração não aparece.

## Publicar no GitHub Pages (uns 10 minutos, uma vez só)

1. Crie uma conta grátis em **github.com** (se ainda não tiver).
2. Clique no **+** no canto de cima, depois em **New repository**.
3. Em *Repository name*, escreva por exemplo `ludalpozzo`. Deixe **Public** marcado e clique em **Create repository**.
4. Na página que abrir, clique no link **uploading an existing file**.
5. Descompacte o zip no computador. Abra a pasta `site-luciana` e **arraste tudo o que está dentro dela** (index.html e as pastas css, js, img, fonts) para a área de upload. O `index.html` precisa ficar na raiz, não dentro de outra pasta.
   - O `.nojekyll` é um arquivo oculto. Se ele não for junto, tudo bem: o site funciona sem ele.
6. Clique em **Commit changes**.
7. Vá em **Settings** (engrenagem do repositório) → **Pages** no menu da esquerda.
8. Em *Build and deployment* → *Source*, escolha **Deploy from a branch**. Em *Branch*, escolha **main** e a pasta **/ (root)**. Clique em **Save**.
9. Espere 1 a 2 minutos e recarregue a página. Vai aparecer: *Your site is live at* `https://SEU-USUARIO.github.io/ludalpozzo/`.

Pronto. Esse link vai na bio do Instagram, no status do WhatsApp e pode virar QR code no cartão.

## Atualizar depois

- Para mudar um texto ou dado: abra o arquivo no GitHub, clique no lápis, edite e clique em **Commit changes**. Em 1 minuto o site atualiza.
- Para trocar uma foto: envie a nova com **o mesmo nome** (por exemplo `img/hero.jpg`) usando *Add file → Upload files*.

## Domínio próprio (opcional)

Se um dia quiser `ludalpozzo.com.br`: registre no registro.br (cerca de R$ 40 por ano), depois em **Settings → Pages → Custom domain** coloque o domínio e siga as instruções de DNS que o GitHub mostra.

## No ar

O site está publicado em https://nataliadalpozzo.github.io/ludalpozzo_massoterapia/ (repositório `ludalpozzo_massoterapia`). Toda mudança enviada para a branch `main` vai para o ar em cerca de 1 minuto.

## Fotos

As fotos foram geradas por IA para ilustrar os serviços. Quando tiver fotos reais da Luciana e do espaço, troque mantendo os mesmos nomes de arquivo: foto real passa mais confiança.
