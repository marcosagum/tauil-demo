FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html painel.html retirada.html parceiros.html fechamento.html equipe.html relatorio.html celular-retirada.html celular-app.html extrato-parceiro.html eventos.html cardapio.html celular-fechar.html app.css ui.js graficos.js demo.js noite.js robots.txt /usr/share/nginx/html/
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 CMD wget -q --spider http://127.0.0.1/ || exit 1
