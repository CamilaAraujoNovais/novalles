# Novalles Technology V12

## Executar no Windows / VS Code
1. Extraia o ZIP. Abra a pasta novalles no VS Code.
2. Instale PHP 8.2 ou superior e habilite `extension=pdo_sqlite` no php.ini. Confirme com `php -v` e `php -m`.
3. No terminal PowerShell, dentro da pasta novalles, execute:

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\novalles-private"
$env:NOVALLES_DATA_DIR = "$env:USERPROFILE\novalles-private"
php -S 127.0.0.1:8000 -t .
```

4. Abra http://127.0.0.1:8000. Teste Contact com dados fictícios. O banco enquiries.sqlite será criado na pasta privada após a primeira solicitação válida. Use DB Browser for SQLite para consultar os registros localmente. Não publique o banco.

Bootstrap 5.3.3 é carregado por CDN; a interface precisa de internet para obter o CSS do Bootstrap. Live Server sozinho não executa PHP. O terminal do About é simulado. As páginas usam navegação por hash em index.html.

## IIS / Hostinger
Configure PHP via FastCGI no IIS ou use hospedagem PHP compatível (não Website Builder). Habilite PDO SQLite e configure NOVALLES_DATA_DIR para uma pasta privada fora da raiz pública, com acesso restrito à identidade do processo PHP. Use HTTPS. Não exponha o servidor de desenvolvimento à internet.

Antes da publicação: definir política de privacidade, retenção e exclusão de dados, verificar serviços anunciados, adicionar rate limiting e proteção antispam, backups e monitoramento. Não há envio de e-mail nem painel administrativo nesta versão. O formulário grava solicitações no banco. Testar visualmente em dispositivos e validar gravação SQLite no ambiente final.
