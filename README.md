# C&S Soluções — Site Institucional (TUI)

Página institucional da **C&S Soluções** com estética de terminal Unix / TUI (`Ubuntu Mono`, paleta `#0d1117` / `#e6edf3` / `#3fb950` e banner ASCII `Univers` colorido):

1. **C&S Soluções** (`man cs-solucoes`) — foco principal da página
2. **Cases** (`cat ./cases/*.txt`) — Case 01 (`homelab.txt` em ASCII puro) + Case 02 (`producao.txt`)
3. **Clara Anna Miranda — Co-founder** (`whoami --clara` + `git log` completo)
4. **Stella Lourenço Lage — Co-founder** (`whoami --stella` + `git log` completo)
5. **Open-source & Labs** (`ls -la ~/labs`) — 4 repositórios públicos + bloco discreto do **Estúdios Zinho** (`status: tbd`)
6. **Stack** (`cat /etc/stack.conf`) — stack combinada da consultoria
7. **Contato** (`cat ~/.contact`) — canais institucionais

Construído em **HTML, CSS e JavaScript puro** — sem frameworks, sem build e pronto para **GitHub Pages**, com localização em **PT-BR** (padrão), **EN** e **FR**.

## Antes de publicar

- Todos os links (`contato@cssolucoes.net`, `clara@cssolucoes.net`, `stella@cssolucoes.net`, `linkedinClara`, `linkedinStella` e `github`) já estão configurados em `data/content.js` — não há placeholders pendentes.

## Comandos do terminal (`cs@solucoes:~$`)

`help` · `cs` / `home` · `cases` / `case` / `homelab` · `clara` · `stella` · `labs` / `projects` / `ls -la` / `tree` · `open <repo>` · `zinho` · `stack` · `cat cv` · `contact` · `lang [pt|en|fr]` · `clear`

Atalhos fora do input: `1–7` (seções), `j`/`k` (navegação vertical), `/` (focar prompt), `?` (ajuda), `Tab` (autocomplete), `↑`/`↓` (histórico) e `Esc` (sair/fechar).

## Deploy no GitHub Pages (agora)

```bash
git init
git add .
git commit -m "feat: site institucional C&S Soluções (cssolucoes.net)"
git branch -M main
git remote add origin https://github.com/lennontsky/cssolucoes.net.git
git push -u origin main
```

Habilite **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**.

## Como conectar seu domínio pago (ex.: `cssolucoes.net`) depois

1. Crie um arquivo chamado `CNAME` na raiz do repositório contendo apenas o domínio (ex.: `cssolucoes.net`).
2. No painel DNS do seu registrador:
   - Crie 4 registros **`A`** para `@` apontando para os IPs do GitHub Pages:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - Crie um registro **`CNAME`** para `www` apontando para `lennontsky.github.io`.
3. Em **Settings → Pages → Custom domain**, informe o domínio e ative **Enforce HTTPS**.
