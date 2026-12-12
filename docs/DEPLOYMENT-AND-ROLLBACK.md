# Deployment e rollback

O merge em `main` aciona o Vercel por integração Git. Confirma o SHA no PR, o check de CI e o deployment associado ao mesmo SHA. O workflow [Public release smoke](../.github/workflows/release-smoke.yml) valida o site e a API em jobs distintos. O site segue apenas o redirecionamento conhecido de `mbway.pro` para `app.mbway.pro`.

1. Confirma build, typecheck, auditoria de dependências e a suíte Playwright.
2. Verifica o Preview no Vercel. Quando a proteção do Preview intervier, usa o acesso autorizado do projeto. O smoke público não utiliza credenciais.
3. Após merge, confirma landing, login e registo, catálogo e 401 sem sessão. O workflow espera que o login DESIGN-003 esteja servido pelo domínio.
4. Para alterações no backend, exige também `/health/live` e `/health/ready` saudáveis, catálogo, e validação autenticada com contas de staging.
5. Se houver regressão, promove o último deployment conhecido e saudável no Vercel. Caso seja necessário reverter pelo Git, cria um revert do PR em vez de reescrever `main`. Repete o smoke. O frontend anterior à Release 001 era `e0cb56a` e usa dependências com alertas conhecidos, por isso prefere uma correção pontual ou um rollback para um build corrigido mais recente quando disponível.

Migrations são uma operação de dados separada. Antes de aplicar, compara o histórico remoto, valida backups com uma restauração isolada e reproduz a cadeia e os estados existentes. Não reverte o schema só por mudar um deployment. Recuar o motor financeiro exige desligar a feature flag, preservar encomendas em curso e confirmar compatibilidade com as versões anteriores.
