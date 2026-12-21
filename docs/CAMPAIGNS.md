# Links de divulgação — GC Tech

Use os links de campaigns.csv na bio/post/status ou ação correspondente. Eles
estão preparados, mas nenhum perfil, anúncio ou mensagem foi alterado/enviado.

- utm_source: plataforma em minúsculas (`instagram`, `facebook`, `whatsapp`, `google`, `google_business_profile`, `meta`, `youtube`, `tiktok`, `material_impresso`).
- utm_medium: `social` (orgânico social), `paid_social` (anúncios Meta/sociais), `cpc` (pesquisa paga), `video` (YouTube/TikTok), `referral` (indicação/WhatsApp), `organic` (busca/perfil), `offline` (impresso).
- utm_campaign: `gc_tech_AAAAMM`, `gc_tech_(ads|local|search|meta|yt|short)_<nome>`, `perfil_empresa` ou `local_profile` (não usar nome de pessoa).
- utm_content: posição/página (`bio`, `post_servicos`, `status`, `indicacao`, `site`, `cartao`, `cftv`, `sites`, `local_profile`, `almirante_tamandare`, `colombo`, `itaperucu`, `rio_branco_do_sul`, `dispositivos`, `consoles`, `computadores`) ou criativo controlado (`hook_*`, `var_*`, `ad_*`, `criativo_*`).
- Google Business Profile: `google / organic / perfil_empresa` ou `google_business_profile / organic / local_profile`.
- Link de material impresso: `material_impresso / offline / gc_tech_202610`.

Não adicionar UTMs aos links internos do site: isso confundiria a origem externa.
Cada serviço pode divulgar sua própria URL; revisar ação/mês antes de reutilizar.
O script aceita somente as origens/mídias/posições e padrões deste catálogo; UTMs não reconhecidas são removidas de page_location para evitar vazamento de PII. Para uma nova origem/posição, atualizar o catálogo em analytics.js, este documento e os testes antes de divulgar. Para Google Ads, a codificação automática já está ativa: gclid, gbraid ou wbraid válidos são preservados na page_location enviada ao GA4 somente depois do aceite de Estatísticas. Os sinais de armazenamento e dados de publicidade permanecem negados; essa medição não habilita personalização nem otimização de lances.
Não inserir nome, telefone ou e-mail. As UTMs são públicas e sensíveis a maiúsculas.
GA4 usa esses parâmetros para aquisição; não precisa de um gerador de links novo.

Fontes: https://support.google.com/analytics/answer/10917952?hl=pt-BR
