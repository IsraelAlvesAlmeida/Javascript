# Página de Login com Transição de Deslizamento (Sliding Panel)

Para criar esse efeito de troca de lados com uma transição criativa, a técnica mais moderna e performática é o "Moving Overlay". Em vez de apenas esconder e mostrar divs, criamos uma camada visual que desliza sobre o conteúdo, dando uma sensação de continuidade e profundidade.

## Destaques deste modelo:

Animação de "Inversão": Quando você clica em "Criar Conta", o gradiente colorido desliza para a esquerda enquanto os formulários deslizam para a direita. Isso cria um efeito de "troca de lugar" fluido que é muito comum em Dashboards de alto nível.

Otimização de Espaço: Você pediu um lado livre para adicionar algo; nesta estrutura, o painel overlay (o colorido) é onde você coloca suas mensagens de boas-vindas, logos ou ilustrações, mantendo o design limpo.

Glassmorphism Suave: O uso de backdrop-filter: blur(15px) e bordas semi-transparentes dá um toque moderno e futurista.

UX Impecável: Em vez de mudar de página, o usuário permanece no mesmo contexto, o que aumenta a taxa de conversão no login/cadastro.

Acessibilidade: Os ícones dentro dos inputs (Font Awesome) ajudam na identificação rápida dos campos.