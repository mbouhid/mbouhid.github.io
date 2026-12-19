# mbouhid.github.io

Portfólio pessoal de Marcio Bouhid (Data & AI Engineer), publicado com GitHub Pages em
**https://mbouhid.github.io/**.

Página estática e bilingue (português europeu e inglês), sem passo de build.

## Estrutura

```text
index.html    conteúdo da página, com o texto nas duas línguas (atributos lang="pt" / lang="en")
styles.css    estilo "vidro fumado quente" (mesma linguagem visual do Alfredo)
main.js       botão PT/EN; guarda a escolha em localStorage
favicon.svg   ícone
```

### Como funciona a língua

- O script no `<head>` escolhe a língua antes de pintar a página: primeiro `?lang=pt|en` no endereço,
  depois a escolha guardada e, por fim, a língua do browser.
- O CSS esconde os elementos da língua que não está ativa.
- Para acrescentar texto, escreve sempre as duas versões: `<span lang="pt">…</span><span lang="en">…</span>`.

## Ver localmente

```bash
python -m http.server 8000
```

e abrir http://localhost:8000 (ou `?lang=en`).

## Publicar

Cada push para `main` é publicado automaticamente pelo GitHub Pages.

## Regras de conteúdo

- Os projetos da Águas e Energia do Porto são descritos de forma genérica: sem nomes internos,
  servidores, domínios, dados, pessoas nem pormenores de segurança.
- Os projetos pessoais têm código privado: não há links para os repositórios.
- O conteúdo deve ficar alinhado com o perfil do LinkedIn.
