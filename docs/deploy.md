# Deploy (GitHub Actions + OCI + Nginx)

Destino: `https://marcelolima.dev` (raiz), site estático servido pelo Nginx nativo da VM Ubuntu na
OCI, atrás do proxy da Cloudflare. Mesmo modelo do `sauti-studio` (preview). Sem Docker e sem
Node.js no servidor.

## Branches

```text
dev  --PR-->  main  --PR-->  prod
```

- `dev`: desenvolvimento. CI (tipos + build) em push e PR.
- `main`: código revisado. CI em push e PR. É daqui que o botão de deploy é usado.
- `prod`: o que pode ir ao ar. Cada push/merge gera o build de publicação (artifact), **sem publicar**.

## Fluxo

```text
merge/push em prod
  -> Build Prod (.github/workflows/build.yml): npm ci, vue-tsc + vite build
  -> artifact "site-dist" (30 dias)
  -> nada é publicado

Actions > Deploy Prod > Run workflow, com a branch main selecionada
(.github/workflows/deploy.yml)
  -> lê o HEAD atual de prod
  -> exige um Build Prod "success" desse mesmo SHA (falha caso contrário)
  -> baixa o artifact desse build
  -> registra a release ativa (current) antes de mudar qualquer coisa
  -> rsync por SSH (host key validada) para releases/<sha>-<run_id>-<attempt>
  -> troca atômica do symlink current
  -> confere, na VM, que o Nginx serve o index.html do artifact
  -> se a conferência falhar: rollback automático para a release anterior
```

O job só roda com a branch `main` selecionada no botão; em outra branch aparece como *skipped*.
O código publicado vem sempre da `prod`. Detalhes do rollback automático: iguais aos do
`sauti-studio` (`docs/deploy-preview.md` daquele repositório).

Estrutura na VM:

```text
/var/www/portfolio/
├── current -> /var/www/portfolio/releases/<sha>-<run_id>-<attempt>
└── releases/
    └── <sha>-<run_id>-<attempt>/    (index.html, assets/, ...)
```

## 1. Preparação da VM (uma única vez)

> Mudança em produção do domínio principal. Seguir os passos na ordem; cada um tem verificação
> e volta atrás.

Situação de partida (dez/2026): `/var/www/marcelolima.dev` tem só um `index.html` provisório
("marcelolima.dev funcionando!"). Não há site a preservar, então o Nginx da raiz passa a apontar
direto para a pasta do portfólio. A pasta antiga **não é apagada** (serve de volta atrás).

### 1.1 Pasta do portfólio

Exemplo com usuário `ubuntu` (o mesmo do preview); adaptar se usar usuário dedicado. O usuário
de deploy precisa ser dono da pasta para criar `current` e `current.next`.

```bash
sudo install -d -o ubuntu -g www-data -m 755 /var/www/portfolio
sudo install -d -o ubuntu -g www-data -m 755 /var/www/portfolio/releases
```

### 1.2 Apontar o Nginx da raiz para a pasta nova

Fazer **logo antes do primeiro deploy** (passo 5): entre este passo e o fim do deploy, a raiz
fica sem site (erro 404 ou 500), porque `current` ainda não existe. O workflow confere que o Nginx serve o
`index.html` publicado, por isso a troca precisa vir antes do deploy.

```bash
# Backup da config atual (é o rollback deste passo)
sudo cp -a /etc/nginx/sites-available/marcelolima.dev \
  /etc/nginx/sites-available/marcelolima.dev.bak-$(date +%F)

# Conferir o que existe hoje
grep -n 'server_name\|root\|listen\|location\|try_files' /etc/nginx/sites-available/marcelolima.dev

# No bloco "listen 443" de marcelolima.dev, trocar SOMENTE a linha root:
#   root /var/www/portfolio/current;
# e garantir, no mesmo bloco:
#   index index.html;
#   location / { try_files $uri $uri/ /index.html; }
sudo nano /etc/nginx/sites-available/marcelolima.dev

sudo nginx -t && sudo systemctl reload nginx
```

Verificação: o `nginx -t` passou e, até o primeiro deploy, a resposta abaixo é 404 ou 500
(com `try_files ... /index.html` e a pasta vazia o Nginx acusa ciclo de redirecionamento; normal):

```bash
curl -s -o /dev/null -w '%{http_code}\n' -k --resolve marcelolima.dev:443:127.0.0.1 https://marcelolima.dev/
```

Volta atrás: restaurar o `.bak-<data>` sobre `sites-available/marcelolima.dev` e rodar
`sudo nginx -t && sudo systemctl reload nginx`; a raiz volta a servir `/var/www/marcelolima.dev`.

## 2. Cloudflare

Nada novo: o domínio raiz já está configurado (proxied, SSL/TLS **Full (strict)**, certificado
Origin CA que cobre `marcelolima.dev` e `*.marcelolima.dev`).

## 3. Chave SSH do GitHub Actions

Pode-se gerar uma chave exclusiva para este repositório (recomendado) ou reutilizar a do preview.
Passo a passo de geração e de `known_hosts` verificado: mesmo do `sauti-studio`
(`docs/deploy-preview.md`, seção 3). Não desabilitar `StrictHostKeyChecking`.

## 4. GitHub

1. Settings > Environments > **New environment** `production`.
2. **Restringir à branch `main`**: *Deployment branches and tags* > **Selected branches and tags**
   > regra do tipo **Branch** com padrão `main`. Não adicionar `prod`, `dev` nem curingas.
3. Secrets do environment `production`:

| Secret | Conteúdo |
|---|---|
| `OCI_HOST` | IP público ou hostname da VM (sem protocolo, sem porta) |
| `OCI_USER` | `ubuntu` ou usuário dedicado |
| `OCI_SSH_PRIVATE_KEY` | Chave privada exclusiva do Actions |
| `OCI_SSH_KNOWN_HOSTS` | Linha de `known_hosts` já verificada |

4. Os workflows precisam existir na `main` (para o botão aparecer) e na `prod` (para o build rodar).
5. Recomendado: proteger `main` e `prod` exigindo PR, já que `main` controla quem publica e
   `prod` controla o que é publicado.

Limitação de plano: environments com secrets e regra de branch em repositório **privado** exigem
GitHub Pro/Team/Enterprise (ver doc do `sauti-studio`).

## 5. Operação

1. PR `dev → main`, depois PR `main → prod`, e merge.
   No **primeiro** deploy, fazer antes o passo 1.2 (troca do Nginx).
2. **Actions > Build Prod** deve terminar com sucesso (artifact `site-dist`).
3. **Actions > Deploy Prod > Run workflow**, mantendo *Branch: main*.
4. Conferir o resumo da execução e `https://marcelolima.dev`.

No primeiro deploy não há release anterior: se a conferência falhar, o rollback automático
remove `current` (a raiz volta a responder 404/500). Nesse caso, corrigir e rodar o deploy de novo,
ou usar a volta atrás do passo 1.2 para restaurar a página provisória.

## Manutenção

Rollback manual na VM (sempre caminho absoluto):

```bash
ls -1t /var/www/portfolio/releases
ln -sfn /var/www/portfolio/releases/<RELEASE> /var/www/portfolio/current.next
mv -Tf /var/www/portfolio/current.next /var/www/portfolio/current
```

Limpeza: apagar releases antigas em `releases/`, nunca a de `readlink /var/www/portfolio/current`.
Depois que o portfólio estiver estável, `/var/www/marcelolima.dev` (página provisória) e o
`.bak-<data>` do Nginx podem ser removidos.

## Validação local

```bash
npm ci
npm run build && npm run preview   # medir Lighthouse aqui, não no dev
```

Não colocar segredos em variáveis `VITE_*`: elas são embutidas no JavaScript público.
