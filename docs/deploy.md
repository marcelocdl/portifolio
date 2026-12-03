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
    ├── legacy-site/                 (cópia do site antigo da raiz, ver passo 1.2)
    └── <sha>-<run_id>-<attempt>/    (index.html, assets/, ...)
```

## 1. Preparação da VM (uma única vez)

> Mudança em produção do domínio principal. Fazer com janela própria, seguindo os passos na ordem.
> Cada passo tem verificação e volta atrás.

### 1.1 Pasta do portfólio

Exemplo com usuário `ubuntu` (o mesmo do preview); adaptar se usar usuário dedicado.

```bash
sudo install -d -o ubuntu -g www-data -m 755 /var/www/portfolio
sudo install -d -o ubuntu -g www-data -m 755 /var/www/portfolio/releases
```

### 1.2 Release "legacy" com o site atual (evita a raiz ficar fora do ar)

O workflow confere que o Nginx serve o novo `index.html`. Por isso o Nginx da raiz precisa
apontar para `/var/www/portfolio/current` **antes** do primeiro deploy. Para não ficar sem site
nesse intervalo, `current` começa apontando para uma cópia do site atual:

```bash
# Descobrir a pasta servida hoje pela raiz (anotar o valor de "root"):
grep -n 'root\|server_name' /etc/nginx/sites-available/marcelolima.dev

ROOT_ATUAL=/caminho/anotado/acima          # ex.: /var/www/marcelolima.dev
cp -a "$ROOT_ATUAL"/. /var/www/portfolio/releases/legacy-site/
test -f /var/www/portfolio/releases/legacy-site/index.html && echo OK

ln -sfn /var/www/portfolio/releases/legacy-site /var/www/portfolio/current
readlink /var/www/portfolio/current       # deve mostrar o caminho absoluto acima
```

Se o site atual não for estático (proxy para uma aplicação, por exemplo), **parar aqui** e
revisar o plano: este fluxo assume arquivos estáticos.

### 1.3 Apontar o Nginx da raiz para a pasta nova

```bash
# Backup da config atual (é o rollback deste passo)
sudo cp -a /etc/nginx/sites-available/marcelolima.dev /etc/nginx/sites-available/marcelolima.dev.bak-$(date +%F)

# Editar SOMENTE a linha "root" do bloco 443 de marcelolima.dev:
#   root /var/www/portfolio/current;
# e garantir, no mesmo bloco:
#   index index.html;
#   location / { try_files $uri $uri/ /index.html; }
sudo nano /etc/nginx/sites-available/marcelolima.dev

sudo nginx -t && sudo systemctl reload nginx
```

Verificação: `https://marcelolima.dev` continua mostrando o site antigo (agora servido de
`releases/legacy-site`).

```bash
curl -fsS -k --resolve marcelolima.dev:443:127.0.0.1 https://marcelolima.dev/ | sha256sum
sha256sum < /var/www/portfolio/releases/legacy-site/index.html   # devem ser iguais
```

Rollback do passo: restaurar o `.bak-<data>`, `sudo nginx -t && sudo systemctl reload nginx`.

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
2. **Actions > Build Prod** deve terminar com sucesso (artifact `site-dist`).
3. **Actions > Deploy Prod > Run workflow**, mantendo *Branch: main*.
4. Conferir o resumo da execução e `https://marcelolima.dev`.

O primeiro deploy registra `legacy-site` como release anterior: se a conferência falhar, o
rollback automático volta para o site antigo.

## Manutenção

Rollback manual na VM (sempre caminho absoluto):

```bash
ls -1t /var/www/portfolio/releases
ln -sfn /var/www/portfolio/releases/<RELEASE> /var/www/portfolio/current.next
mv -Tf /var/www/portfolio/current.next /var/www/portfolio/current
```

Limpeza: apagar releases antigas em `releases/`, nunca a de `readlink /var/www/portfolio/current`.
Manter `legacy-site` até ter certeza de que não será mais necessária.

## Validação local

```bash
npm ci
npm run build && npm run preview   # medir Lighthouse aqui, não no dev
```

Não colocar segredos em variáveis `VITE_*`: elas são embutidas no JavaScript público.
