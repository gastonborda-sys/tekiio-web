-- Traducciones EN/PT-BR (parte 2 de 2). Idempotente: se puede correr más de una vez.
begin;
update solution_block_items t set heading = t.heading || v.j from (values
  ('63b6666f-b5ad-5841-a2b5-b0f3329a36cd', '{"en":"Electronic invoicing","pt":"Faturamento eletrônico"}'::jsonb),
  ('a753bf47-98f3-54cb-aa0c-33033891893c', '{"en":"Withholdings and perceptions","pt":"Retenções e percepções"}'::jsonb),
  ('737a2769-ef94-55ce-adbd-8bfdec9d6e97', '{"en":"Reports and local operations","pt":"Relatórios e operação local"}'::jsonb),
  ('a077911e-374f-5dbf-a903-8ec49eb5327d', '{"en":"Electronic documents","pt":"Documentos eletrônicos"}'::jsonb),
  ('84bd91b1-6423-5e98-a9fb-2493a9a2808f', '{"en":"Withholdings and reports","pt":"Retenções e relatórios"}'::jsonb),
  ('3794b73e-8c72-5342-af68-c0c1c4d7419a', '{"en":"Exchange rate","pt":"Taxa de câmbio"}'::jsonb),
  ('33d42c62-1e91-57ee-a9d0-54c9e3e6461a', '{"en":"Electronic invoicing","pt":"Faturamento eletrônico"}'::jsonb),
  ('cf4d0118-2e34-5400-a36d-85c0d8037fb8', '{"en":"Purchase withholdings","pt":"Retenções em compras"}'::jsonb),
  ('b147b61e-bcd2-5180-a53d-c234dc651faf', '{"en":"Tax reports","pt":"Relatórios fiscais"}'::jsonb),
  ('2212cf53-57de-5e11-ad01-99262828014c', '{"en":"Taxes on purchases and sales","pt":"Impostos em compras e vendas"}'::jsonb),
  ('7fe628eb-9342-5fc7-aa1c-b26eaaa427d9', '{"en":"Electronic invoicing and tax records","pt":"Faturamento eletrônico e registro fiscal"}'::jsonb),
  ('b381d53d-dfe7-50b0-a2cf-368c127b0cf2', '{"en":"Ledgers and reports","pt":"Livros e relatórios"}'::jsonb),
  ('af8f2291-9ba5-55f7-aa65-f356b96b7d12', '{"en":"Electronic invoicing","pt":"Faturamento eletrônico"}'::jsonb),
  ('90c00c79-dc19-5634-a2cc-04ff0dc8eacb', '{"en":"ITBMS","pt":"ITBMS"}'::jsonb),
  ('0b09781d-00ff-5b31-a814-b3a00735379c', '{"en":"Tax annexes","pt":"Anexos fiscais"}'::jsonb),
  ('ba4e5184-21c1-5e71-ad85-258933c01b30', '{"en":"Sales documents","pt":"Documentos de venda"}'::jsonb),
  ('74d0a911-76d0-5361-a815-6f72f8234db4', '{"en":"Purchase withholdings","pt":"Retenções em compras"}'::jsonb),
  ('4f262515-98cb-55d3-a1cd-c1c36861171b', '{"en":"Ledgers and reports","pt":"Livros e relatórios"}'::jsonb),
  ('5895c68c-0348-5d03-a9e6-8f7d7ef55095', '{"en":"Electronic documents","pt":"Documentos eletrônicos"}'::jsonb),
  ('fee256af-2ddc-5086-a799-aa431749c4de', '{"en":"Withholdings and reports","pt":"Retenções e relatórios"}'::jsonb),
  ('cd65ca8e-b9a0-5507-a677-66461dbcba96', '{"en":"Exchange rate","pt":"Taxa de câmbio"}'::jsonb),
  ('01c11ffb-4c32-5561-a9be-f0a9750126a9', '{"en":"Finance","pt":"Finanças"}'::jsonb),
  ('77a966af-3193-561b-a491-e3cf7753b37e', '{"en":"Purchasing","pt":"Compras"}'::jsonb),
  ('d189894c-fdf1-5676-ab1a-6f43c4a3bc09', '{"en":"Inventory","pt":"Estoques"}'::jsonb),
  ('06b7ff04-5d51-5720-a7f0-d966780dc321', '{"en":"Orders","pt":"Pedidos"}'::jsonb),
  ('41478afa-cc85-5746-a129-f0f5f967f351', '{"en":"General ledger","pt":"Razão geral"}'::jsonb),
  ('38e6b36e-ec93-5d00-a960-077508464bc4', '{"en":"Accounts receivable and payable","pt":"Contas a receber e a pagar"}'::jsonb),
  ('0f411fe8-7564-52b9-a233-3b9a64e656db', '{"en":"Treasury and reconciliations","pt":"Tesouraria e conciliações"}'::jsonb),
  ('06c9411b-7517-5fbe-ad56-a429a1bc575b', '{"en":"Close and assets","pt":"Fechamento e ativos"}'::jsonb),
  ('f77dbb15-e6d9-5ea9-aa51-1d7107a398f0', '{"en":"Multiple entities","pt":"Múltiplas entidades"}'::jsonb),
  ('5d088214-13cc-5eb4-aa3a-bb07113b9471', '{"en":"Multiple currencies","pt":"Múltiplas moedas"}'::jsonb),
  ('2a9a987c-dec2-520b-ad64-c1872c084421', '{"en":"Consolidation","pt":"Consolidação"}'::jsonb),
  ('db79fe24-4cc0-5746-a1ff-dba4ea915b0e', '{"en":"Customers","pt":"Clientes"}'::jsonb),
  ('52ee645a-4e8b-5480-a0d9-869e822b68a6', '{"en":"Opportunities","pt":"Oportunidades"}'::jsonb),
  ('0ac9d0c1-1027-57cd-a262-fa407d5cbd38', '{"en":"Sales","pt":"Vendas"}'::jsonb),
  ('8113ee46-ac23-563a-a218-9f4cc835ae34', '{"en":"Service","pt":"Atendimento"}'::jsonb),
  ('913f0ff9-1402-5277-a157-88a508306d46', '{"en":"People management","pt":"Gestão de pessoas"}'::jsonb),
  ('bd92d6d7-cb6c-5fce-aa90-5b3feb8132d0', '{"en":"Tailored scope","pt":"Escopo sob medida"}'::jsonb),
  ('a9f257eb-c719-5c34-ada7-ea2faa851d44', '{"en":"Projects","pt":"Projetos"}'::jsonb),
  ('8c04cbb1-42df-579c-a660-1d87b1e937f0', '{"en":"Resources","pt":"Recursos"}'::jsonb),
  ('32d31e7f-4b60-551a-a030-7079375961c4', '{"en":"Time and expenses","pt":"Horas e despesas"}'::jsonb),
  ('d176df76-3821-51a5-adbb-78290f1c9b0e', '{"en":"Invoicing","pt":"Faturamento"}'::jsonb),
  ('2cca3da3-db1d-5a36-aba8-a818d387230f', '{"en":"Banking and payments","pt":"Bancos e pagamentos"}'::jsonb),
  ('4e2a302f-86b1-5163-a110-4d8409f63de9', '{"en":"CRM","pt":"CRM"}'::jsonb),
  ('9b40ebc5-4558-55fd-a58c-44fcdd8c6ba7', '{"en":"Enterprise applications","pt":"Aplicações empresariais"}'::jsonb),
  ('2f3d122b-c9c9-55c7-a706-fb09754f349b', '{"en":"WMS","pt":"WMS"}'::jsonb),
  ('7b187eaf-d318-5d77-a3a5-e8ba74294ad7', '{"en":"E-commerce and marketplaces","pt":"E-commerce e marketplaces"}'::jsonb),
  ('2d44d3e4-189e-5d59-a17a-495c23b3c954', '{"en":"Tax","pt":"Fiscal"}'::jsonb),
  ('a0fce7b8-5630-5cb8-ac08-8b5e13884f60', '{"en":"Logistics","pt":"Logística"}'::jsonb),
  ('b659483c-e6c1-5c56-acc1-3a5dcb87e93d', '{"en":"Sales channels","pt":"Canais comerciais"}'::jsonb),
  ('00c1b092-b5b3-57d8-a478-405edba3d2b1', '{"en":"Orders","pt":"Pedidos"}'::jsonb),
  ('c1fb2ac8-7984-5c2d-aef2-42cf5168f925', '{"en":"Customers","pt":"Clientes"}'::jsonb),
  ('fedac793-53bd-5777-acd4-a1a0059da293', '{"en":"Inventory","pt":"Estoque"}'::jsonb),
  ('470e5ab8-5dcb-5e73-addd-1275fe4cd1ff', '{"en":"Reports","pt":"Relatórios"}'::jsonb),
  ('938e74a4-39f5-5b4e-a018-93930aebbf57', '{"en":"Dashboards","pt":"Painéis"}'::jsonb),
  ('14bb4f56-626a-5ffa-a8e1-a04cc7a7f40b', '{"en":"Indicators (KPIs)","pt":"Indicadores (KPIs)"}'::jsonb),
  ('d323a56e-935a-5e71-ad6d-2f6792d0c888', '{"en":"Searches and analysis","pt":"Buscas e análises"}'::jsonb),
  ('7ebfaa41-6fbb-5c72-a257-4d1cc1a42b27', '{"en":"Cloud","pt":"Cloud"}'::jsonb),
  ('1ef608a4-f83f-513a-a604-2fd6b85d2c1d', '{"en":"Security","pt":"Segurança"}'::jsonb),
  ('fb750e2d-21e2-5678-a2e9-1bfc5e7888b5', '{"en":"Availability","pt":"Disponibilidade"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update solution_block_items t set heading = t.heading || v.j from (values
  ('6b660633-b1be-5f53-a443-1f51bfaf0822', '{"en":"Data","pt":"Dados"}'::jsonb),
  ('aa572715-6b84-5744-a494-09028864cb5e', '{"en":"Customize","pt":"Personalizar"}'::jsonb),
  ('85e44931-1d5f-569a-a2ce-465de01c16a1', '{"en":"Extend","pt":"Estender"}'::jsonb),
  ('6f0c93ff-8342-54e3-adaa-dd6f4c15ffe2', '{"en":"Integrate","pt":"Integrar"}'::jsonb),
  ('1a3d34c2-4ff3-5bfd-af64-e6c24f1da081', '{"en":"Vendor capabilities","pt":"Capacidades do fabricante"}'::jsonb),
  ('1ff67f93-2702-5bb1-aa47-4e4910e3a7da', '{"en":"Scope assessment","pt":"Avaliação de escopo"}'::jsonb),
  ('473d47b0-4f66-58a7-a752-7669be5fdd32', '{"en":"Oracle Opera","pt":"Oracle Opera"}'::jsonb),
  ('a61f90e7-48a5-5246-acbc-9e5711110815', '{"en":"Micros / Simphony","pt":"Micros / Simphony"}'::jsonb),
  ('dbbdd798-3503-5cbe-a6b2-d69618965f04', '{"en":"Micros Inventory","pt":"Micros Inventory"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update process_steps t set title = t.title || v.j from (values
  ('9c0371dc-b423-5fa2-a8b7-7ce35756c0a7', '{"en":"Assessment","pt":"Diagnóstico"}'::jsonb),
  ('012faf49-8548-5179-aa71-9fa0532cd2f7', '{"en":"Implementation","pt":"Implementação"}'::jsonb),
  ('c09c5474-5cab-55b2-ae18-584906b5f6c8', '{"en":"Integration","pt":"Integração"}'::jsonb),
  ('93cf8c13-2108-5216-a779-7ef9e68cb9ff', '{"en":"Support and evolution","pt":"Suporte e evolução"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update process_steps t set body = t.body || v.j from (values
  ('9c0371dc-b423-5fa2-a8b7-7ce35756c0a7', '{"en":"We survey your operation and define the scope.","pt":"Levantamos a sua operação e definimos o escopo."}'::jsonb),
  ('012faf49-8548-5179-aa71-9fa0532cd2f7', '{"en":"We configure Oracle NetSuite according to your processes.","pt":"Configuramos o Oracle NetSuite conforme os seus processos."}'::jsonb),
  ('c09c5474-5cab-55b2-ae18-584906b5f6c8', '{"en":"We connect NetSuite with the systems you already use.","pt":"Conectamos o NetSuite aos sistemas que você já usa."}'::jsonb),
  ('93cf8c13-2108-5216-a779-7ef9e68cb9ff', '{"en":"We stay by your side after go-live.","pt":"Acompanhamos você depois do go-live."}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update pnp_items t set title = t.title || v.j from (values
  ('7cb4a645-c901-520f-a209-47ce65094d05', '{"en":"Fast implementation","pt":"Implementação rápida"}'::jsonb),
  ('e97279a3-e1c3-5779-a690-5989cee05549', '{"en":"Less reliance on IT","pt":"Menor dependência de TI"}'::jsonb),
  ('3fb5ee61-59f9-54d0-aa76-7de33c1d2e2b', '{"en":"Eliminating data silos","pt":"Eliminação de silos de dados"}'::jsonb),
  ('7147c0f1-f7a9-5624-a8dd-4d04982b42c7', '{"en":"Maintenance and updates","pt":"Manutenção e atualizações"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update pnp_items t set body = t.body || v.j from (values
  ('7cb4a645-c901-520f-a209-47ce65094d05', '{"en":"Speed up the launch with connections and features that are already built.","pt":"Acelere a entrada em operação com conexões e funcionalidades já desenvolvidas."}'::jsonb),
  ('e97279a3-e1c3-5779-a690-5989cee05549', '{"en":"Reduce the need for custom programming to configure and maintain everyday workflows.","pt":"Reduza a necessidade de programação sob medida para configurar e manter os fluxos habituais."}'::jsonb),
  ('3fb5ee61-59f9-54d0-aa76-7de33c1d2e2b', '{"en":"Connect systems that run separately and automate the exchange of orders, inventory, invoices and customer data.","pt":"Conecte sistemas que operam separadamente e automatize a troca de pedidos, estoque, faturas e dados de clientes."}'::jsonb),
  ('7147c0f1-f7a9-5624-a8dd-4d04982b42c7', '{"en":"Take advantage of the vendor''s improvements and updates and reduce the burden of maintaining custom-built integrations.","pt":"Aproveite as melhorias e atualizações do fornecedor e reduza o esforço de manter integrações desenvolvidas sob medida."}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update industries t set label = t.label || v.j from (values
  ('0911ea02-0f72-588d-ae99-594ef85ceeb2', '{"en":"Logistics and distribution","pt":"Logística e distribuição"}'::jsonb),
  ('ce33bca4-338e-57a5-aa95-46adeea1e2a2', '{"en":"Manufacturing","pt":"Manufatura"}'::jsonb),
  ('d9fd81d9-8bdd-53cd-a17e-dcb57340c212', '{"en":"Retail and commerce","pt":"Varejo e comércio"}'::jsonb),
  ('a8286351-68b7-5119-af44-d1057abd98dd', '{"en":"Food and beverage","pt":"Alimentos e bebidas"}'::jsonb),
  ('de017a96-4b57-514d-add1-bdb8e188a848', '{"en":"Financial services and fintech","pt":"Serviços financeiros e fintech"}'::jsonb),
  ('82163a1c-efe1-5191-a34e-340e96f8e3b6', '{"en":"Technology, software and startups","pt":"Tecnologia, software e startups"}'::jsonb),
  ('8891c92a-7151-5fab-a275-86ad4548d5da', '{"en":"Restaurants and hospitality","pt":"Restaurantes e hospitalidade"}'::jsonb),
  ('0bc45f6f-a09c-5a9e-afd9-fa14b7114e94', '{"en":"Healthcare","pt":"Saúde"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update industries t set sub = t.sub || v.j from (values
  ('0911ea02-0f72-588d-ae99-594ef85ceeb2', '{"en":"End-to-end visibility and coordination across distribution.","pt":"Visibilidade e coordenação ponta a ponta na distribuição."}'::jsonb),
  ('ce33bca4-338e-57a5-aa95-46adeea1e2a2', '{"en":"Planning, sourcing and costs under control.","pt":"Planejamento, abastecimento e custos sob controle."}'::jsonb),
  ('d9fd81d9-8bdd-53cd-a17e-dcb57340c212', '{"en":"A multichannel operation with connected inventory and finance.","pt":"Uma operação multicanal com estoque e finanças conectados."}'::jsonb),
  ('a8286351-68b7-5119-af44-d1057abd98dd', '{"en":"Traceability, sourcing and production in a single view.","pt":"Rastreabilidade, abastecimento e produção em uma mesma visão."}'::jsonb),
  ('de017a96-4b57-514d-add1-bdb8e188a848', '{"en":"Financial visibility and global operations on a single platform.","pt":"Visibilidade financeira e operação global em uma única plataforma."}'::jsonb),
  ('82163a1c-efe1-5191-a34e-340e96f8e3b6', '{"en":"An operation ready to grow and be accountable.","pt":"Uma operação preparada para crescer e prestar contas."}'::jsonb),
  ('8891c92a-7151-5fab-a275-86ad4548d5da', '{"en":"Multiple locations and franchises with integrated information.","pt":"Múltiplas unidades e franquias com informações integradas."}'::jsonb),
  ('0bc45f6f-a09c-5a9e-afd9-fa14b7114e94', '{"en":"Role-based information, finance and traceability for your organization.","pt":"Informações por função, finanças e rastreabilidade para a sua organização."}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update industries t set need = t.need || v.j from (values
  ('0911ea02-0f72-588d-ae99-594ef85ceeb2', '{"en":"Visibility of inventory and operations, orders, purchasing, customers, finance and distribution coordination.","pt":"Visibilidade de estoque e operação, pedidos, compras, clientes, finanças e coordenação da distribuição."}'::jsonb),
  ('ce33bca4-338e-57a5-aa95-46adeea1e2a2', '{"en":"Product data, orders, planning, sourcing, materials, cost control and production orders.","pt":"Dados de produto, pedidos, planejamento, abastecimento, materiais, controle de custos e ordens de produção."}'::jsonb),
  ('d9fd81d9-8bdd-53cd-a17e-dcb57340c212', '{"en":"Multichannel operations, POS, ecommerce, orders, finance, customers and inventory.","pt":"Operação multicanal, POS, e-commerce, pedidos, finanças, clientes e estoque."}'::jsonb),
  ('a8286351-68b7-5119-af44-d1057abd98dd', '{"en":"Products and recipes, demand and sourcing, inventory, lot traceability, recalls and production.","pt":"Produtos e receitas, demanda e abastecimento, estoque, rastreabilidade de lotes, recalls e produção."}'::jsonb),
  ('de017a96-4b57-514d-add1-bdb8e188a848', '{"en":"Accounting, financial visibility, budgeting and forecasting, revenue, purchasing, reporting and global operations.","pt":"Contabilidade, visibilidade financeira, orçamentos e previsões, receitas, compras, relatórios e operação global."}'::jsonb),
  ('82163a1c-efe1-5191-a34e-340e96f8e3b6', '{"en":"Growth, investor visibility, integrated information and a scalable operation.","pt":"Crescimento, visibilidade para investidores, informações integradas e operação escalável."}'::jsonb),
  ('8891c92a-7151-5fab-a275-86ad4548d5da', '{"en":"Multiple locations, finance, purchasing, recipes and inventory, customers, assets and franchises.","pt":"Múltiplas unidades, finanças, compras, receitas e estoque, clientes, ativos e franquias."}'::jsonb),
  ('0bc45f6f-a09c-5a9e-afd9-fa14b7114e94', '{"en":"Role-based information, finance, budgeting, entities and locations, traceability and inventory depending on the organization.","pt":"Informações por função, finanças, orçamentos, entidades e unidades, rastreabilidade e estoque conforme a organização."}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update industry_items t set text = t.text || v.j from (values
  ('365f83eb-021c-5212-ac19-94773aae59fc', '{"en":"Inventory and operations without a single view","pt":"Estoque e operação sem uma visão única"}'::jsonb),
  ('bcef9440-8af3-5ad6-a0a6-413848cd65ce', '{"en":"Orders, purchasing and customers in separate systems","pt":"Pedidos, compras e clientes em sistemas separados"}'::jsonb),
  ('6e0eb662-54c1-5452-a368-34a4a06cce51', '{"en":"Finance disconnected from distribution","pt":"Finanças desconectadas da distribuição"}'::jsonb),
  ('68b7b06b-da12-500e-a3d9-5ac245e053ed', '{"en":"ERP for orders, purchasing, inventory and finance","pt":"ERP para pedidos, compras, estoque e finanças"}'::jsonb),
  ('9af55113-ab3a-5f59-af73-c7b3eaae9c25', '{"en":"Integrations with operational systems","pt":"Integrações com os sistemas da operação"}'::jsonb),
  ('badbde84-5a62-541f-a9e9-c5efd7885938', '{"en":"Implementation and ongoing support","pt":"Implementação e suporte contínuo"}'::jsonb),
  ('29f99842-aa15-518f-a56b-6c8bbcf1597b', '{"en":"Scattered product and order data","pt":"Dados de produto e pedidos dispersos"}'::jsonb),
  ('66e54c65-7109-5067-aea8-8ff199825a9f', '{"en":"Material planning and sourcing without control","pt":"Planejamento e abastecimento de materiais sem controle"}'::jsonb),
  ('b40e076d-41f2-5d5d-a87f-1d1905e4bf39', '{"en":"Costs and production orders that are hard to follow","pt":"Custos e ordens de produção difíceis de acompanhar"}'::jsonb),
  ('59ee9972-16f7-5e39-a05f-4f69ef76b4db', '{"en":"Configuration of production processes in the ERP","pt":"Configuração de processos de produção no ERP"}'::jsonb),
  ('b962ca2f-36d0-5ec3-a10e-36202c977ae0', '{"en":"Cost and sourcing control","pt":"Controle de custos e abastecimento"}'::jsonb),
  ('cfe4a636-866a-5148-a112-9080c148ce68', '{"en":"Custom development and integration","pt":"Desenvolvimento e integração sob medida"}'::jsonb),
  ('b02724b2-1f2f-5a5a-a5f3-b23447a2d915', '{"en":"Disconnected sales channels","pt":"Canais de venda desconectados"}'::jsonb),
  ('cf3a67bc-1d70-5b5c-a219-80e1d3a89898', '{"en":"Inventory and orders without shared information","pt":"Estoque e pedidos sem informações compartilhadas"}'::jsonb),
  ('09599fec-0dfd-5682-abb4-7da55b717666', '{"en":"Customers and finance in different systems","pt":"Clientes e finanças em sistemas distintos"}'::jsonb),
  ('4d01b00d-bad2-57d1-a00c-8eb81b06981f', '{"en":"Commercial platform integrated with financial management","pt":"Plataforma comercial integrada à gestão financeira"}'::jsonb),
  ('c20c62f2-37ad-5352-a2ed-8e45b129ec60', '{"en":"POS and ecommerce integration","pt":"Integração de POS e e-commerce"}'::jsonb),
  ('e6809c84-cd20-57b0-ac0a-75c0c1a3395b', '{"en":"Operational support","pt":"Acompanhamento operacional"}'::jsonb),
  ('a6c11cf0-3f32-5bb2-a182-fb2128d407a4', '{"en":"Products and recipes managed separately","pt":"Produtos e receitas gerenciados separadamente"}'::jsonb),
  ('912a8f16-5556-5e1c-a9c5-c757480a66ef', '{"en":"Lot traceability and complex recalls","pt":"Rastreabilidade de lotes e recalls complexos"}'::jsonb),
  ('eb991268-6279-590d-a4b8-29c74d504809', '{"en":"Demand and sourcing that are hard to coordinate","pt":"Demanda e abastecimento difíceis de coordenar"}'::jsonb),
  ('7e966cc4-6b1c-52ea-a664-76b72efae9a0', '{"en":"ERP capabilities relevant to the sector","pt":"Capacidades de ERP pertinentes ao setor"}'::jsonb),
  ('024dd76a-780d-5d23-a5ae-bb7ad29bc394', '{"en":"Adaptation of production and inventory processes","pt":"Adaptação de processos de produção e estoque"}'::jsonb),
  ('fb98695e-f2d8-58fa-a530-0e349d7e5490', '{"en":"Reports to monitor the operation","pt":"Relatórios para acompanhar a operação"}'::jsonb),
  ('89d86dff-15b9-52d2-a488-ff36449cac5f', '{"en":"Fragmented financial visibility","pt":"Visibilidade financeira fragmentada"}'::jsonb),
  ('3a40dd7a-dd8e-5149-a95c-17eee047a194', '{"en":"Slow budgeting and forecasting","pt":"Orçamentos e previsões pouco ágeis"}'::jsonb),
  ('764adfd7-d29a-5a33-a070-9d5208526349', '{"en":"Operations across several countries and currencies","pt":"Operação em vários países e moedas"}'::jsonb),
  ('46c7dc6d-8a6e-58e0-ab5f-64ca762c82f5', '{"en":"Financial ERP and analytics","pt":"ERP financeiro e analítica"}'::jsonb),
  ('831c613c-3989-57cd-a7ef-74af2f90b34d', '{"en":"Localizations and integrations","pt":"Localizações e integrações"}'::jsonb),
  ('ea2bb053-b11d-5318-aaa5-ade109e7b60d', '{"en":"Continuous support and evolution","pt":"Suporte e evolução contínuos"}'::jsonb),
  ('fefd68fd-7c54-5784-af8e-c76949a4fc0d', '{"en":"Growth faster than the systems","pt":"Crescimento mais rápido que os sistemas"}'::jsonb),
  ('bfa35885-adcb-5a51-a9ea-11354d52543e', '{"en":"Scattered information for decision-making and reporting","pt":"Informações dispersas para decidir e reportar"}'::jsonb),
  ('a20ce8fd-2fa3-5ad5-adfb-da790e0274be', '{"en":"Operation hard to scale to new markets","pt":"Operação difícil de escalar para novos mercados"}'::jsonb),
  ('a2a6597e-97ff-5bb9-a375-9575dc12f9d4', '{"en":"Implementation on a cloud platform","pt":"Implementação em plataforma cloud"}'::jsonb),
  ('34c7c7a6-dd6e-5f0e-acda-334080d29ff0', '{"en":"Adaptation to your business model","pt":"Adaptação ao seu modelo de negócio"}'::jsonb),
  ('6af2a847-7146-500a-a48c-2787b1c2f25e', '{"en":"Support during expansion","pt":"Acompanhamento na expansão"}'::jsonb),
  ('4bf8a49b-0c64-5365-ae74-f0ec4911fd0d', '{"en":"Several locations with separate information","pt":"Várias unidades com informações separadas"}'::jsonb),
  ('54d5b6c9-d24a-53d7-a028-f9ae8884d39a', '{"en":"Purchasing, recipes and inventory not consolidated","pt":"Compras, receitas e estoque sem consolidação"}'::jsonb),
  ('a7b0ba59-8bb4-5ee9-a28a-a2885cf2f051', '{"en":"Finance and franchises that are hard to follow","pt":"Finanças e franquias difíceis de acompanhar"}'::jsonb),
  ('89c7d42a-6694-5201-a3dd-66526b8d9427', '{"en":"ERP and Hospitality integration in the confirmed flows","pt":"ERP e integração Hospitality nos fluxos confirmados"}'::jsonb),
  ('179cb0d1-07dd-5b02-a7ce-b2815d8c4725', '{"en":"Management of purchasing, recipes and inventory","pt":"Gestão de compras, receitas e estoque"}'::jsonb),
  ('b624a3c7-1a86-5f44-a464-b2f470872791', '{"en":"Operational support","pt":"Acompanhamento operacional"}'::jsonb),
  ('27fdc8e6-0be4-5f43-a0b3-71be78c013c1', '{"en":"Information that doesn''t reach each role","pt":"Informações que não chegam a cada função"}'::jsonb),
  ('66b175c9-6bf3-5d0d-ace7-fe2e4f937a6b', '{"en":"Finance and budgets by entity and location","pt":"Finanças e orçamentos por entidade e unidade"}'::jsonb),
  ('d7fa0536-b17e-53e0-a48b-e3f48a511209', '{"en":"Inventory and traceability not consolidated","pt":"Estoque e rastreabilidade sem consolidação"}'::jsonb),
  ('9abd6c98-c362-579f-a1e4-dcfa029f4671', '{"en":"ERP and adaptation of administrative processes","pt":"ERP e adaptação de processos administrativos"}'::jsonb),
  ('856d5249-c0d0-53aa-a1a2-64e019e17039', '{"en":"Reports by entity and location","pt":"Relatórios por entidade e unidade"}'::jsonb),
  ('f4cdb570-9931-5725-a535-142ca173a6cf', '{"en":"Support and evolution","pt":"Suporte e evolução"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update why_items t set title = t.title || v.j from (values
  ('5b6f1b73-366f-53d9-aa1c-ed51657083ce', '{"en":"Business and technology","pt":"Negócio e tecnologia"}'::jsonb),
  ('419a8ec5-14e7-56d0-a54f-fa16ea357946', '{"en":"Regional capability","pt":"Capacidade regional"}'::jsonb),
  ('58701212-7583-53a6-a607-6ffc789dd2aa', '{"en":"End to end","pt":"Ponta a ponta"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update why_items t set body = t.body || v.j from (values
  ('5b6f1b73-366f-53d9-aa1c-ed51657083ce', '{"en":"Functional and technical knowledge combined with an understanding of your operation.","pt":"Conhecimento funcional e técnico combinado com o entendimento da sua operação."}'::jsonb),
  ('419a8ec5-14e7-56d0-a54f-fa16ea357946', '{"en":"We support multi-country operations with a single point of contact and local tax knowledge.","pt":"Acompanhamos operações multipaís com um único interlocutor e conhecimento fiscal local."}'::jsonb),
  ('58701212-7583-53a6-a607-6ffc789dd2aa', '{"en":"We implement, integrate, develop and keep supporting you after go-live.","pt":"Implementamos, integramos, desenvolvemos e continuamos acompanhando depois do go-live."}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update differentiators t set title = t.title || v.j from (values
  ('5179e3c4-2910-57ad-a151-9b0a4d68115d', '{"en":"Plug and Play","pt":"Plug and Play"}'::jsonb),
  ('ffee8f6d-b752-5f67-a8cc-9ec3ca46d8cb', '{"en":"Business and technology","pt":"Negócio e tecnologia"}'::jsonb),
  ('04004371-2223-5964-a332-eaaa1a107b5e', '{"en":"Multi-country operations","pt":"Operação multipaís"}'::jsonb),
  ('9181d66f-15d8-53f9-ad77-f83c6834ee89', '{"en":"Localizations","pt":"Localizações"}'::jsonb),
  ('5c0b325b-8305-5b10-a0ce-0468ae8cc6a0', '{"en":"End-to-end service","pt":"Serviço ponta a ponta"}'::jsonb),
  ('f3059680-9029-58f8-a2f4-b8e69f7fb6c5', '{"en":"Complementary products and integrations","pt":"Produtos e integrações complementares"}'::jsonb),
  ('d20709a0-23c2-5e3b-ac90-72f2b60261fe', '{"en":"Multicultural teams","pt":"Equipes multiculturais"}'::jsonb),
  ('f7b4f9cb-2058-5763-a48c-3c3fd1fb01cc', '{"en":"NetSuite track record","pt":"Trajetória NetSuite"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update differentiators t set body = t.body || v.j from (values
  ('5179e3c4-2910-57ad-a151-9b0a4d68115d', '{"en":"Preconfigured applications and features integrated with NetSuite.","pt":"Aplicações e funcionalidades pré-configuradas integradas ao NetSuite."}'::jsonb),
  ('ffee8f6d-b752-5f67-a8cc-9ec3ca46d8cb', '{"en":"Functional and technical knowledge combined with business understanding.","pt":"Conhecimento funcional e técnico combinado com entendimento de negócio."}'::jsonb),
  ('04004371-2223-5964-a332-eaaa1a107b5e', '{"en":"Support for companies operating in different markets with a single point of contact.","pt":"Acompanhamento a empresas que operam em diferentes mercados com um único interlocutor."}'::jsonb),
  ('9181d66f-15d8-53f9-ad77-f83c6834ee89', '{"en":"Adapting NetSuite to the tax reality of each market.","pt":"Adaptação do NetSuite à realidade fiscal de cada mercado."}'::jsonb),
  ('5c0b325b-8305-5b10-a0ce-0468ae8cc6a0', '{"en":"Continuous support, also after implementation.","pt":"Acompanhamento contínuo, também depois da implementação."}'::jsonb),
  ('f3059680-9029-58f8-a2f4-b8e69f7fb6c5', '{"en":"Our own products and integrations that complement NetSuite''s core management.","pt":"Produtos próprios e integrações que complementam a gestão básica do NetSuite."}'::jsonb),
  ('d20709a0-23c2-5e3b-ac90-72f2b60261fe', '{"en":"Multicultural teams with multilingual support.","pt":"Equipes multiculturais com suporte multilíngue."}'::jsonb),
  ('f7b4f9cb-2058-5763-a48c-3c3fd1fb01cc', '{"en":"More than 20 years of experience within the NetSuite ecosystem.","pt":"Mais de 20 anos de experiência dentro do ecossistema NetSuite."}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update cases t set industry_label = t.industry_label || v.j from (values
  ('eb99539d-14f7-5bd0-a2fa-43eb0c622b49', '{"en":"Financial services","pt":"Serviços financeiros"}'::jsonb),
  ('f2d58e37-95fb-55ac-a8ae-a216a1d4acaa', '{"en":"Financial services","pt":"Serviços financeiros"}'::jsonb),
  ('f299b2b2-5e1f-5895-aa39-269841d4a613', '{"en":"Technology","pt":"Tecnologia"}'::jsonb),
  ('fcdcad72-bea4-5c13-a59e-1fc96ef2fb91', '{"en":"Startups","pt":"Startups"}'::jsonb),
  ('f891c1c2-1990-54d5-ac26-45af2d9a804f', '{"en":"Transportation and logistics","pt":"Transporte e logística"}'::jsonb),
  ('e9423e74-20d4-5096-ab72-921e783355e2', '{"en":"Nonprofit","pt":"Sem fins lucrativos"}'::jsonb),
  ('ce7251bd-83f7-5d90-ad0d-c5317f70f430', '{"en":"Financial services","pt":"Serviços financeiros"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update cases t set region_label = t.region_label || v.j from (values
  ('eb99539d-14f7-5bd0-a2fa-43eb0c622b49', '{"en":"Brazil","pt":"Brasil"}'::jsonb),
  ('f299b2b2-5e1f-5895-aa39-269841d4a613', '{"en":"Argentina","pt":"Argentina"}'::jsonb),
  ('fcdcad72-bea4-5c13-a59e-1fc96ef2fb91', '{"en":"Argentina","pt":"Argentina"}'::jsonb),
  ('f891c1c2-1990-54d5-ac26-45af2d9a804f', '{"en":"Argentina","pt":"Argentina"}'::jsonb),
  ('e9423e74-20d4-5096-ab72-921e783355e2', '{"en":"Chile","pt":"Chile"}'::jsonb),
  ('ce7251bd-83f7-5d90-ad0d-c5317f70f430', '{"en":"Latin America","pt":"América Latina"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update cases t set solution_summary = t.solution_summary || v.j from (values
  ('eb99539d-14f7-5bd0-a2fa-43eb0c622b49', '{"en":"Oracle NetSuite + TelcomNFe integration","pt":"Oracle NetSuite + integração TelcomNFe"}'::jsonb),
  ('f2d58e37-95fb-55ac-a8ae-a216a1d4acaa', '{"en":"Supplier invoice automation in NetSuite","pt":"Automação de faturas de fornecedores no NetSuite"}'::jsonb),
  ('f299b2b2-5e1f-5895-aa39-269841d4a613', '{"en":"Accounts payable automation with Xtract in NetSuite","pt":"Automação de contas a pagar com Xtract no NetSuite"}'::jsonb),
  ('fcdcad72-bea4-5c13-a59e-1fc96ef2fb91', '{"en":"Oracle NetSuite implementation + Argentina localization","pt":"Implementação de Oracle NetSuite + localização Argentina"}'::jsonb),
  ('f891c1c2-1990-54d5-ac26-45af2d9a804f', '{"en":"NetSuite Financials Mid-Market + OneWorld + advanced modules","pt":"NetSuite Financials Mid-Market + OneWorld + módulos avançados"}'::jsonb),
  ('e9423e74-20d4-5096-ab72-921e783355e2', '{"en":"Oracle NetSuite + Chile localization","pt":"Oracle NetSuite + localização Chile"}'::jsonb),
  ('ce7251bd-83f7-5d90-ad0d-c5317f70f430', '{"en":"Oracle NetSuite + compliance and localization for expansion across 6 LATAM countries","pt":"Oracle NetSuite + conformidade e localização para a expansão em 6 países da LATAM"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update cases t set intro = t.intro || v.j from (values
  ('eb99539d-14f7-5bd0-a2fa-43eb0c622b49', '{"en":"Telecommunications in Brazil face a complex tax environment, where the NFCom electronic invoice (model 62) is mandatory. Tekiio developed the TelcomNFe integration to automate compliant invoicing.","pt":"As telecomunicações no Brasil enfrentam um ambiente tributário complexo, no qual a nota fiscal eletrônica NFCom (modelo 62) é obrigatória. A Tekiio desenvolveu a integração TelcomNFe para automatizar um faturamento em conformidade."}'::jsonb),
  ('f2d58e37-95fb-55ac-a8ae-a216a1d4acaa', '{"en":"Xtract is a Tekiio solution, integrated with Oracle NetSuite, that automates supplier invoice management.","pt":"O Xtract é uma solução da Tekiio, integrada ao Oracle NetSuite, que automatiza a gestão de faturas de fornecedores."}'::jsonb),
  ('f299b2b2-5e1f-5895-aa39-269841d4a613', '{"en":"Tecno Acción S.A. provides comprehensive IT services and is a technology partner to its clients. It is one of the DAGMA Argentina group companies that implemented Xtract to automate supplier invoice processing in NetSuite. The project was carried out together with the Administration and Finance team.","pt":"A Tecno Acción S.A. oferece serviços integrais de TI e é parceira tecnológica de seus clientes. É uma das empresas do grupo DAGMA Argentina que implementou o Xtract para automatizar o processamento de faturas de fornecedores no NetSuite. O projeto foi realizado junto com a equipe de Administração e Finanças."}'::jsonb),
  ('fcdcad72-bea4-5c13-a59e-1fc96ef2fb91', '{"en":"Tekiio and Xtract supported BetWarrior, a leading iGaming and casino company, with Oracle NetSuite solutions to drive its growth, innovation and regional expansion.","pt":"A Tekiio e a Xtract apoiaram a BetWarrior, empresa líder em iGaming e cassino, com soluções Oracle NetSuite para impulsionar seu crescimento, sua inovação e sua expansão regional."}'::jsonb),
  ('f891c1c2-1990-54d5-ac26-45af2d9a804f', '{"en":"In 2018, Flybondi migrated with Tekiio and Xtract to NetSuite Financials Mid-Market, including advanced modules and OneWorld.","pt":"Em 2018, a Flybondi migrou com a Tekiio e a Xtract para o NetSuite Financials Mid-Market, incluindo módulos avançados e OneWorld."}'::jsonb),
  ('e9423e74-20d4-5096-ab72-921e783355e2', '{"en":"Tekiio implemented Oracle NetSuite Social Impact with Advanced Project and Procurement Management, together with the Chile localization, as a tailored solution.","pt":"A Tekiio implementou o Oracle NetSuite Social Impact com Gestão Avançada de Projetos e Compras, junto com a localização para o Chile, como uma solução sob medida."}'::jsonb),
  ('ce7251bd-83f7-5d90-ad0d-c5317f70f430', '{"en":"In collaboration with Tekiio, PayJoy accelerated its expansion across six LATAM countries, implementing Oracle NetSuite along with compliance and localization solutions to operate efficiently in complex markets.","pt":"Em colaboração com a Tekiio, a PayJoy acelerou sua expansão por seis países da LATAM, implementando o Oracle NetSuite junto com soluções de conformidade e localização para operar com eficiência em mercados complexos."}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update cases t set result = t.result || v.j from (values
  ('eb99539d-14f7-5bd0-a2fa-43eb0c622b49', '{"en":"Turning tax challenges into opportunities: Tekiio identifies sector needs, connects specialized solutions within NetSuite and delivers compliance and efficiency.","pt":"Transformando desafios fiscais em oportunidades: a Tekiio identifica necessidades setoriais, conecta soluções especializadas dentro do NetSuite e entrega conformidade e eficiência."}'::jsonb),
  ('f2d58e37-95fb-55ac-a8ae-a216a1d4acaa', '{"en":"Automate the reading and entry of purchase invoices in NetSuite, without changing your current way of working.","pt":"Automatize a leitura e o lançamento de faturas de compra no NetSuite, sem mudar a operação atual."}'::jsonb),
  ('f299b2b2-5e1f-5895-aa39-269841d4a613', '{"en":"An accounts payable automation designed to reduce operational load and free up time for higher-value tasks.","pt":"Uma automação de contas a pagar pensada para reduzir a carga operacional e liberar tempo para tarefas de maior valor."}'::jsonb),
  ('fcdcad72-bea4-5c13-a59e-1fc96ef2fb91', '{"en":"The solution stands out for its agility and scalability to support growth and regional expansion.","pt":"A solução se destaca por sua agilidade e escalabilidade para acompanhar o crescimento e a expansão regional."}'::jsonb),
  ('f891c1c2-1990-54d5-ac26-45af2d9a804f', '{"en":"Confirmed migration, with scalability and post-launch support.","pt":"Migração confirmada, com escalabilidade e suporte posterior à entrada em operação."}'::jsonb),
  ('e9423e74-20d4-5096-ab72-921e783355e2', '{"en":"Fundación Chile centralized its operations, improved the traceability of critical processes and reduced manual errors.","pt":"A Fundación Chile centralizou a operação, melhorou a rastreabilidade dos processos críticos e reduziu os erros manuais."}'::jsonb),
  ('ce7251bd-83f7-5d90-ad0d-c5317f70f430', '{"en":"According to Tekiio, the project made PayJoy''s expansion across six Latin American countries possible.","pt":"Segundo a Tekiio, o projeto viabilizou a expansão da PayJoy em seis países da América Latina."}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update cases t set cta_title = t.cta_title || v.j from (values
  ('eb99539d-14f7-5bd0-a2fa-43eb0c622b49', '{"en":"Does your company need to optimize tax invoicing in Brazil?","pt":"Sua empresa precisa otimizar o faturamento fiscal no Brasil?"}'::jsonb),
  ('f2d58e37-95fb-55ac-a8ae-a216a1d4acaa', '{"en":"Want to automate your accounts payable? Request a demo.","pt":"Quer automatizar suas contas a pagar? Solicite uma demo."}'::jsonb),
  ('f299b2b2-5e1f-5895-aa39-269841d4a613', '{"en":"Want to automate your accounts payable?","pt":"Quer automatizar suas contas a pagar?"}'::jsonb),
  ('fcdcad72-bea4-5c13-a59e-1fc96ef2fb91', '{"en":"Ready to grow?","pt":"Pronto para crescer?"}'::jsonb),
  ('f891c1c2-1990-54d5-ac26-45af2d9a804f', '{"en":"Ready to grow?","pt":"Pronto para crescer?"}'::jsonb),
  ('e9423e74-20d4-5096-ab72-921e783355e2', '{"en":"Ready to grow?","pt":"Pronto para crescer?"}'::jsonb),
  ('ce7251bd-83f7-5d90-ad0d-c5317f70f430', '{"en":"Are you in finance, technology or regulated markets and looking to expand without losing control?","pt":"Você atua em finanças, tecnologia ou mercados regulados e quer se expandir sem perder o controle?"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update cases t set home_tagline = t.home_tagline || v.j from (values
  ('f299b2b2-5e1f-5895-aa39-269841d4a613', '{"en":"Invoice automation with Xtract.","pt":"Automação de faturas com Xtract."}'::jsonb),
  ('fcdcad72-bea4-5c13-a59e-1fc96ef2fb91', '{"en":"Scalability and control for a global business.","pt":"Escalabilidade e controle para um negócio global."}'::jsonb),
  ('ce7251bd-83f7-5d90-ad0d-c5317f70f430', '{"en":"Operational efficiency and regional growth.","pt":"Eficiência operacional e crescimento regional."}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update case_blocks t set heading = t.heading || v.j from (values
  ('acfd7fde-8b61-5a3f-ad4e-0ee190c5e4b5', '{"en":"The challenge","pt":"O desafio"}'::jsonb),
  ('fd27accb-c41e-5c7c-a27b-7977a55a1d5a', '{"en":"The solution","pt":"A solução"}'::jsonb),
  ('a55f577a-607f-5a9a-a3f1-4341a36355fb', '{"en":"Who is it for?","pt":"A quem se destina?"}'::jsonb),
  ('3b29f327-8ac9-5d3f-ad9a-f745a1e29230', '{"en":"The challenge","pt":"O desafio"}'::jsonb),
  ('3c44f45e-e8f1-5955-a547-5c01884b6c62', '{"en":"How it works","pt":"Como funciona"}'::jsonb),
  ('d842005c-5979-5a1b-a5c6-efdf61672fa6', '{"en":"Results reported by the companies","pt":"Resultados declarados pelas empresas"}'::jsonb),
  ('5fd83ea4-06e8-50e1-a060-479c1902b900', '{"en":"The challenge","pt":"O desafio"}'::jsonb),
  ('e613a89f-9584-5ddf-a120-5139d49eb506', '{"en":"The solution with Xtract","pt":"A solução com Xtract"}'::jsonb),
  ('4df7e5eb-dcda-53b4-a9cf-c046a738ccc6', '{"en":"The challenge","pt":"O desafio"}'::jsonb),
  ('cf878ed0-6f83-5838-aab6-241043e9a92c', '{"en":"How it works","pt":"Como funciona"}'::jsonb),
  ('e7517ad4-ca67-5033-ae7a-3cfeb1aa0a22', '{"en":"What makes this project stand out","pt":"O que faz este projeto se destacar"}'::jsonb),
  ('9c452dde-463c-540d-a157-e2b91617af03', '{"en":"The challenge","pt":"O desafio"}'::jsonb),
  ('ad03e888-352a-5d0c-a2bd-43e1d6f052d1', '{"en":"How it works","pt":"Como funciona"}'::jsonb),
  ('fff50a3b-4f11-5280-ab5d-dfe532e43c7f', '{"en":"The challenge","pt":"O desafio"}'::jsonb),
  ('92de935c-898f-5b06-abd9-ee88d4f60d04', '{"en":"How it works","pt":"Como funciona"}'::jsonb),
  ('1b124256-ebd6-5909-a269-f90da79af6dd', '{"en":"What makes this project stand out","pt":"O que faz este projeto se destacar"}'::jsonb),
  ('5e8d16ad-466c-5b08-acf8-ae7d9effbd68', '{"en":"The challenge","pt":"O desafio"}'::jsonb),
  ('d2b4577f-fea3-53c3-aa7f-4a2b8850d828', '{"en":"How it works","pt":"Como funciona"}'::jsonb),
  ('b52e465f-5a86-5f84-a681-a753531e6d0d', '{"en":"What did we achieve together?","pt":"O que alcançamos juntos?"}'::jsonb),
  ('b19f45d8-e84d-5cb1-a3a5-c937cc81554a', '{"en":"What makes this project stand out","pt":"O que faz este projeto se destacar"}'::jsonb),
  ('e8b36302-42f5-5bd0-a7fe-81214c49cf5e', '{"en":"Who is it for?","pt":"A quem se destina?"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update case_blocks t set text = t.text || v.j from (values
  ('fd27accb-c41e-5c7c-a27b-7977a55a1d5a', '{"en":"With the TelcomNFe integration, companies issue sector-specific tax invoices directly from NetSuite.","pt":"Com a integração TelcomNFe, as empresas emitem notas fiscais específicas do setor diretamente do NetSuite."}'::jsonb),
  ('3c44f45e-e8f1-5955-a547-5c01884b6c62', '{"en":"The team steps in only when there are real exceptions.","pt":"A equipe intervém somente quando há exceções reais."}'::jsonb),
  ('e613a89f-9584-5ddf-a120-5139d49eb506', '{"en":"Xtract acts as the accounts payable control center.","pt":"O Xtract atua como centro de controle de contas a pagar."}'::jsonb),
  ('cf878ed0-6f83-5838-aab6-241043e9a92c', '{"en":"The Argentina localization adapts the ERP to the country''s tax and accounting requirements.","pt":"A localização para a Argentina adapta o ERP aos requisitos fiscais e contábeis do país."}'::jsonb),
  ('b19f45d8-e84d-5cb1-a3a5-c937cc81554a', '{"en":"Business solutions used: Localizations and CRM.","pt":"Soluções de negócio utilizadas: Localizações e CRM."}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update case_block_items t set text = t.text || v.j from (values
  ('de872ef9-e419-5443-afaa-49468021338d', '{"en":"Manual processes that consume time and resources","pt":"Processos manuais que consomem tempo e recursos"}'::jsonb),
  ('f60430f0-02aa-5e13-a3a7-fbe2e7ffeb5f', '{"en":"Risk of errors and tax non-compliance","pt":"Risco de erros e descumprimento fiscal"}'::jsonb),
  ('057f6725-c3aa-573c-a8ef-1e9a843ae699', '{"en":"Difficulty scaling without administrative overload","pt":"Dificuldade para escalar sem sobrecarga administrativa"}'::jsonb),
  ('c8e67023-632a-5c72-aa17-a03b8c34966d', '{"en":"Automated NFCom issuance","pt":"Emissão automatizada de NFCom"}'::jsonb),
  ('6aad9d77-dd56-569a-a0ca-5cc75a50f341', '{"en":"Greater operational efficiency","pt":"Maior eficiência operacional"}'::jsonb),
  ('28cfe8cb-b8e2-59a1-a47a-9f7a592d6820', '{"en":"Regulatory compliance","pt":"Conformidade regulatória"}'::jsonb),
  ('740589b6-e5c9-5eb2-a206-102dbd1b6434', '{"en":"Telecommunications companies and connectivity providers","pt":"Empresas de telecomunicações e provedores de conectividade"}'::jsonb),
  ('6f2d202d-d314-5793-a78e-244c1d2711f7', '{"en":"Regional operators and data service companies","pt":"Operadores regionais e empresas de serviços de dados"}'::jsonb),
  ('09def119-a407-5c5d-a1cc-855cbacc6fc6', '{"en":"Organizations that resell or intermediate communication services","pt":"Organizações que revendem ou intermediam serviços de comunicação"}'::jsonb),
  ('ed22ea33-1c37-59ed-a301-c46cd09f055c', '{"en":"Manual entry of invoices into the ERP","pt":"Lançamento manual de faturas no ERP"}'::jsonb),
  ('bce9cd7b-14e5-50bf-a70e-9fdcf66e9b94', '{"en":"Approval delays","pt":"Atrasos nas aprovações"}'::jsonb),
  ('bf7cdbea-c294-559c-a9a2-0cb0c5b48358', '{"en":"Lack of visibility into the status of each invoice","pt":"Falta de visibilidade sobre o status de cada fatura"}'::jsonb),
  ('09ab4c32-468f-581c-af79-e1634c6dab74', '{"en":"Reliance on supplier portals, which create friction","pt":"Dependência de portais de fornecedores, que geram atrito"}'::jsonb),
  ('52d7ed99-a387-5c4d-a0e5-35e29d483929', '{"en":"Typing errors and duplicate documents","pt":"Erros de digitação e documentos duplicados"}'::jsonb),
  ('bd6ba528-9031-5a52-a1c6-2ba44cd7c1f3', '{"en":"Receives invoices from the mailboxes the company already uses","pt":"Recebe as faturas das caixas de e-mail que a empresa já usa"}'::jsonb),
  ('9358d4aa-8d63-58a7-a0c8-13a03c860501', '{"en":"Reads documents with artificial intelligence","pt":"Lê os documentos com inteligência artificial"}'::jsonb),
  ('d7a4e050-dd49-53c5-a79c-9686200346d5', '{"en":"Classifies and validates documents","pt":"Classifica e valida os documentos"}'::jsonb),
  ('b7fd41ac-96f0-5c3a-ad2a-a06c6977f759', '{"en":"Applies accounting parameters according to business rules","pt":"Aplica a parametrização contábil conforme as regras de negócio"}'::jsonb),
  ('cab3e598-5b6c-5357-adfe-60b1d8be88a7', '{"en":"Records invoices automatically in NetSuite","pt":"Registra as faturas automaticamente no NetSuite"}'::jsonb),
  ('e5c56887-03ca-5c25-ad3c-a060eb8eb68e', '{"en":"Up to 80% reduction in accounts payable operating time","pt":"Redução de até 80% do tempo operacional em contas a pagar"}'::jsonb),
  ('3aed0d75-ec81-55a8-a3e6-6963b19464ee', '{"en":"Fewer human errors in data entry","pt":"Menos erros humanos no lançamento"}'::jsonb),
  ('6e74a497-5ab3-5089-a61b-43302a9799f1', '{"en":"Full process traceability","pt":"Rastreabilidade completa do processo"}'::jsonb),
  ('ef3529f9-5f96-5b5c-ad0b-a30855427c54', '{"en":"Volume scalability without increasing the team","pt":"Escalabilidade de volume sem aumentar a equipe"}'::jsonb),
  ('3fd63573-5942-5630-a8f5-fe7099c94584', '{"en":"Better order in approvals and accounting criteria","pt":"Melhor ordem nas aprovações e nos critérios contábeis"}'::jsonb),
  ('5d1b3908-8fff-5f0c-ac70-a48ef7667e61', '{"en":"Heavy operational load in receiving and recording supplier invoices","pt":"Alta carga operacional no recebimento e no registro de faturas de fornecedores"}'::jsonb),
  ('ee5d81ad-0293-5626-a746-25d57e8698c9', '{"en":"Reduce repetitive tasks to free up time for analysis, control and decision-making","pt":"Reduzir tarefas repetitivas para liberar tempo de análise, controle e decisão"}'::jsonb),
  ('bf9d6c1b-deff-5771-a7e7-fdfbe6a06aed', '{"en":"Maintain compliance, traceability and structured processes within the ERP","pt":"Manter conformidade, rastreabilidade e processos estruturados dentro do ERP"}'::jsonb),
  ('f1846a5a-e229-5e33-ae2f-15779fefc494', '{"en":"Centralizes the receipt of PDF and XML invoices","pt":"Centraliza o recebimento de faturas em PDF e XML"}'::jsonb),
  ('2c31b154-61e7-5d82-adb8-4c21a0a07475', '{"en":"Automatically extracts the key information","pt":"Extrai automaticamente as informações-chave"}'::jsonb),
  ('009b289a-906b-54f7-afd5-1deb24241ee2', '{"en":"Validates data against business rules","pt":"Valida os dados contra regras de negócio"}'::jsonb),
  ('e81b492e-ab59-5f59-ae84-ffdefc98395d', '{"en":"Publishes the information to an endpoint so NetSuite can generate the invoices","pt":"Publica as informações em um endpoint para que o NetSuite gere as faturas"}'::jsonb),
  ('0e0dd8a1-f54f-581f-ac33-d42c41f66b9b', '{"en":"Ensures traceability between the original document and the accounting record, with control, tracking and approval","pt":"Garante rastreabilidade entre o documento original e o registro contábil, com controle, acompanhamento e aprovação"}'::jsonb),
  ('2b1469b7-9131-5e4b-aa97-9c23170715d9', '{"en":"Support the growth of an iGaming and casino operation in Argentina","pt":"Acompanhar o crescimento de uma operação de iGaming e cassino na Argentina"}'::jsonb),
  ('40357bd2-5d45-59fd-a657-58b829faaddb', '{"en":"Operate within a strict regulatory framework","pt":"Operar dentro de um marco regulatório estrito"}'::jsonb),
  ('1cca3158-97c4-552e-a1f0-09a2dd7ec43f', '{"en":"Regional expansion prospects","pt":"Perspectivas de expansão regional"}'::jsonb),
  ('b5271a2e-ef19-5b09-a788-904a3820b1e6', '{"en":"Oracle NetSuite implementation","pt":"Implementação do Oracle NetSuite"}'::jsonb),
  ('3b85d111-d121-5c60-aa38-6419f3a65773', '{"en":"Argentina localization","pt":"Localização para a Argentina"}'::jsonb),
  ('e670590e-4341-5184-a2c7-a9fb5e59642d', '{"en":"Post-launch support","pt":"Suporte posterior à entrada em operação"}'::jsonb),
  ('a5ec011b-f966-5b69-ace4-71975c009492', '{"en":"Nationwide coverage","pt":"Cobertura nacional"}'::jsonb),
  ('83e3ec86-519e-5db6-a786-9947f46f5fef', '{"en":"High technological sophistication","pt":"Alta sofisticação tecnológica"}'::jsonb),
  ('2f142f9b-98c0-5d49-a26a-eb731499360e', '{"en":"Strong brand impact","pt":"Forte impacto de marca"}'::jsonb),
  ('640d8594-1419-5fcf-a88d-34e31c56b763', '{"en":"Strict regulatory framework","pt":"Marco regulatório estrito"}'::jsonb),
  ('9cddd735-7cfe-55b9-a18d-97aed9be0dae', '{"en":"Agility and scalability","pt":"Agilidade e escalabilidade"}'::jsonb),
  ('8308543b-97b5-5346-ac4e-a20d5b049984', '{"en":"Post go-live support","pt":"Suporte pós go-live"}'::jsonb),
  ('cd035862-102c-53f0-a342-82e26b384e35', '{"en":"Have a financial management platform for a nationwide airline operation","pt":"Contar com uma plataforma de gestão financeira para uma operação aérea de alcance nacional"}'::jsonb),
  ('ec16a2c2-2e84-5685-a316-79983080e8a0', '{"en":"Operate in a regulated sector","pt":"Operar em um setor regulado"}'::jsonb),
  ('e2603abe-3b3a-5d46-a88c-fcc080eabe25', '{"en":"Migration to Oracle NetSuite Financials Mid-Market (2018)","pt":"Migração para o Oracle NetSuite Financials Mid-Market (2018)"}'::jsonb),
  ('571c787d-5358-5451-abe7-9ec2ef1b3922', '{"en":"Advanced modules","pt":"Módulos avançados"}'::jsonb),
  ('5a6fd2ea-f930-5766-a7da-46dd263c3dff', '{"en":"NetSuite OneWorld","pt":"NetSuite OneWorld"}'::jsonb),
  ('b9958839-6f6d-5a7d-a17b-26b5692abbcc', '{"en":"Centralize a project-based operation","pt":"Centralizar uma operação organizada por projetos"}'::jsonb),
  ('18c5d2df-6897-569d-ae60-7d878e108ccb', '{"en":"Adapt approval workflows","pt":"Adaptar os circuitos de aprovação"}'::jsonb),
  ('b74c124e-483c-5e22-af76-b24e557dcef9', '{"en":"Integrate the tools the organization used","pt":"Integrar as ferramentas que a organização utilizava"}'::jsonb),
  ('07cb9973-cf46-57ec-aa5d-fa689c04cc08', '{"en":"Oracle NetSuite with the Chile localization","pt":"Oracle NetSuite com a localização para o Chile"}'::jsonb),
  ('f91ab003-1532-5e60-aa0a-0be1e69e5850', '{"en":"Approval automation","pt":"Automação de aprovações"}'::jsonb),
  ('9e9c24ba-54a2-5ec4-a81e-abe0197d372a', '{"en":"Adaptation of critical processes","pt":"Adaptação de processos críticos"}'::jsonb),
  ('1168c4ae-1874-581b-a800-8aacc709cc6f', '{"en":"Integration with Power BI, Facele and SMS","pt":"Integração com Power BI, Facele e SMS"}'::jsonb),
  ('819032d4-0a28-584b-a582-9698831e7cc8', '{"en":"Smooth transition to the cloud","pt":"Transição para a nuvem sem contratempos"}'::jsonb),
  ('19404a91-f9d8-5a73-ac80-fdb3dbd29415', '{"en":"Project-centered operations","pt":"Operações centradas em projetos"}'::jsonb),
  ('1c0d84ec-dbdb-56de-a77c-52d97db630be', '{"en":"Intelligent automation, with automated approvals","pt":"Automação inteligente, com aprovações automatizadas"}'::jsonb),
  ('e72c02e4-8f75-53e9-aa75-fe9fe3dd66a9', '{"en":"Ecosystem integrated with Power BI, Facele and SMS","pt":"Ecossistema integrado com Power BI, Facele e SMS"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update case_block_items t set text = t.text || v.j from (values
  ('663112b2-7b3f-5925-a7ff-1b1af6002152', '{"en":"Tailored processes, with intelligent validations","pt":"Processos sob medida, com validações inteligentes"}'::jsonb),
  ('47769f34-4d2d-5915-ae08-f7c20141dba0', '{"en":"Sustainable impact","pt":"Impacto sustentável"}'::jsonb),
  ('36a28994-1f77-5913-aee7-355d36e2f4a9', '{"en":"Support the expansion of its financial services in Latin America","pt":"Acompanhar a expansão de seus serviços financeiros na América Latina"}'::jsonb),
  ('2d314166-1052-5bb2-afb1-62a7d5222424', '{"en":"Meet the tax requirements of each market","pt":"Cumprir os requisitos fiscais de cada mercado"}'::jsonb),
  ('74c7001a-5469-5c12-a5c3-4779c4551062', '{"en":"Migration to Oracle NetSuite","pt":"Migração para o Oracle NetSuite"}'::jsonb),
  ('8a74eec3-7f5e-52c3-ac9a-bd7737665a3e', '{"en":"Local tax coverage built into the management platform","pt":"Cobertura fiscal local incorporada à plataforma de gestão"}'::jsonb),
  ('f4bb42a1-b7f7-58d9-a19f-3ee0bd4ced3c', '{"en":"Regional growth managed with a single ERP","pt":"Crescimento regional gerenciado com um único ERP"}'::jsonb),
  ('10ef04a1-de5d-54f3-a22d-8ba18eae1295', '{"en":"Scale operations across multiple countries with local control","pt":"Escalar operações em vários países com controle local"}'::jsonb),
  ('641ee870-250c-5392-a61c-289fb263973b', '{"en":"Integrate technology, compliance and global processes","pt":"Integrar tecnologia, conformidade e processos globais"}'::jsonb),
  ('dec7d15a-3b4e-549a-a54c-17b5dc2fc425', '{"en":"Prepare a platform ready for exponential growth","pt":"Preparar uma plataforma pronta para o crescimento exponencial"}'::jsonb),
  ('149ba8c6-c8c1-5df8-a830-920445cf00eb', '{"en":"Frictionless migration","pt":"Migração sem atritos"}'::jsonb),
  ('07196bfd-6dc2-59b6-a10a-31f9b2a9181d', '{"en":"Structured growth","pt":"Crescimento estruturado"}'::jsonb),
  ('f304648a-0988-56e6-a4aa-61b3b25618f4', '{"en":"Tax and fiscal coverage","pt":"Cobertura fiscal e tributária"}'::jsonb),
  ('62f29c2e-96ef-5ec2-a939-1c3fdc8f5874', '{"en":"Continuous enablement","pt":"Habilitação contínua"}'::jsonb),
  ('33ca76c3-a7f0-5de0-aaa1-f04fa6034787', '{"en":"Scalability prepared for the future","pt":"Escalabilidade preparada para o futuro"}'::jsonb),
  ('d8de379f-256c-5cfd-a2d1-27bd369f80a5', '{"en":"Focus on customer success","pt":"Foco no sucesso do cliente"}'::jsonb),
  ('e5185169-57e2-5e02-a19b-fcdef7a3be99', '{"en":"Finance and technology companies","pt":"Empresas de finanças e tecnologia"}'::jsonb),
  ('34f89568-8209-5048-a0a0-7f3cac3ccf4b', '{"en":"Organizations in regulated markets looking to expand without losing control","pt":"Organizações em mercados regulados que buscam se expandir sem perder o controle"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update tags t set name = t.name || v.j from (values
  ('c2dbbf92-3e09-5e29-a3c6-70503db63110', '{"en":"NetSuite","pt":"NetSuite"}'::jsonb),
  ('7de6c01b-b266-514e-a768-f8c87c08bf1c', '{"en":"localization","pt":"localização"}'::jsonb),
  ('70e3d4cb-d63f-5628-a033-3f13068c55ff', '{"en":"integration","pt":"integração"}'::jsonb),
  ('03b8a9c0-ddba-5a53-a206-c7dae0c2fa40', '{"en":"accounts payable","pt":"contas a pagar"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update legal_docs t set title = t.title || v.j from (values
  ('1f633173-9cfa-5484-a450-a0093bb10634', '{"en":"Privacy Policy","pt":"Política de Privacidade"}'::jsonb),
  ('de029cd4-b1cb-5a52-a017-1e04df1562f4', '{"en":"Cookie Policy","pt":"Política de Cookies"}'::jsonb),
  ('3c45f544-4acf-509b-a865-8460197012ee', '{"en":"Accessibility Statement","pt":"Declaração de Acessibilidade"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update legal_docs t set updated_label = t.updated_label || v.j from (values
  ('1f633173-9cfa-5484-a450-a0093bb10634', '{"en":"Last updated: November 2026","pt":"Última atualização: novembro de 2026"}'::jsonb),
  ('de029cd4-b1cb-5a52-a017-1e04df1562f4', '{"en":"Last updated: November 2026","pt":"Última atualização: novembro de 2026"}'::jsonb),
  ('3c45f544-4acf-509b-a865-8460197012ee', '{"en":"Last updated: November 2026","pt":"Última atualização: novembro de 2026"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update legal_articles t set heading = t.heading || v.j from (values
  ('97127176-2949-575d-a5c3-2f9058eb4ef5', '{"en":"1. Who we are and scope","pt":"1. Quem somos e escopo"}'::jsonb),
  ('5c6a9cb0-699e-5b8c-ad5e-6326a9aa4e30', '{"en":"2. Data we collect","pt":"2. Dados que coletamos"}'::jsonb),
  ('45b7f12b-4dae-5847-a694-3c9b78d3ad23', '{"en":"3. What we use your data for","pt":"3. Para que usamos seus dados"}'::jsonb),
  ('cecd37bc-6676-586c-a64e-4e4f30dd6cb3', '{"en":"4. Who we share your data with","pt":"4. Com quem compartilhamos seus dados"}'::jsonb),
  ('875fe7e8-9944-5cbb-aedb-582fa0671789', '{"en":"5. International transfers","pt":"5. Transferências internacionais"}'::jsonb),
  ('3aebcd50-d710-5fb9-a51e-fc8b34c2fe22', '{"en":"6. Retention","pt":"6. Conservação"}'::jsonb),
  ('13490b75-1a6a-5aaa-a90b-dfb77587d67f', '{"en":"7. Your rights","pt":"7. Seus direitos"}'::jsonb),
  ('51e13010-e01c-505b-a98c-2d6e3077254c', '{"en":"8. Security","pt":"8. Segurança"}'::jsonb),
  ('d3309540-1ef8-5414-a8cd-72cf8a2937fd', '{"en":"9. Minors","pt":"9. Menores de idade"}'::jsonb),
  ('b5a927f0-c7a7-5bd1-a377-9e852476e3da', '{"en":"10. Links to third-party sites","pt":"10. Links para sites de terceiros"}'::jsonb),
  ('3a36cf84-c0b9-5d88-a2b7-1250e42a4cb2', '{"en":"11. Changes to this policy","pt":"11. Alterações nesta política"}'::jsonb),
  ('8cd6b0a1-6c31-5a97-a531-c0e4b6873c26', '{"en":"12. Contact","pt":"12. Contato"}'::jsonb),
  ('e75eac35-1889-5555-ac8a-1dc8f1c6230d', '{"en":"1. What cookies are","pt":"1. O que são cookies"}'::jsonb),
  ('11d62891-75a7-589d-a043-7ff814ad1ceb', '{"en":"2. Which cookies we use","pt":"2. Quais cookies utilizamos"}'::jsonb),
  ('f5d74672-6beb-5df2-a7ce-985d70d6251b', '{"en":"3. How to manage your preferences","pt":"3. Como gerenciar suas preferências"}'::jsonb),
  ('5f5df781-9e10-5f8a-a675-1d26471e6479', '{"en":"4. More information","pt":"4. Mais informações"}'::jsonb),
  ('d59e55f3-2b08-5e23-a692-962c13004dd8', '{"en":"1. Our commitment","pt":"1. Nosso compromisso"}'::jsonb),
  ('be34fef4-48a2-5375-a969-ee553fd85a13', '{"en":"2. Measures adopted","pt":"2. Medidas adotadas"}'::jsonb),
  ('2e2beca8-2520-5e28-a377-0b7cfe5b7021', '{"en":"3. Compatibility","pt":"3. Compatibilidade"}'::jsonb),
  ('a6a028e9-f8ab-5e41-afad-c390204755b5', '{"en":"4. Known limitations","pt":"4. Limitações conhecidas"}'::jsonb),
  ('1a5c74b0-3b30-5bf2-a758-0797330a730a', '{"en":"5. Feedback and contact","pt":"5. Comentários e contato"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update legal_articles t set body = t.body || v.j from (values
  ('97127176-2949-575d-a5c3-2f9058eb4ef5', '{"en":"<p>Tekiio (hereinafter, “Tekiio”, “we”) is an enterprise technology company that implements and supports Oracle NetSuite solutions and related services in Latin America, Spain and the United States. This Privacy Policy explains how we process the personal data of people who visit this website, contact us through its forms or interact with our content.</p><p>Tekiio is responsible for the processing of the personal data described in this document. For any question about the processing of your data you can write to us at <a href=\"mailto:marketing@tekiio.com\">marketing@tekiio.com</a>.</p>","pt":"<p>A Tekiio (doravante, “Tekiio”, “nós”) é uma empresa de tecnologia empresarial que implementa e dá suporte a soluções Oracle NetSuite e serviços associados na América Latina, Espanha e Estados Unidos. Esta Política de Privacidade explica como tratamos os dados pessoais das pessoas que visitam este site, entram em contato conosco por meio de seus formulários ou interagem com nossos conteúdos.</p><p>A Tekiio é responsável pelo tratamento dos dados pessoais descritos neste documento. Para qualquer dúvida sobre o tratamento dos seus dados, você pode escrever para <a href=\"mailto:marketing@tekiio.com\">marketing@tekiio.com</a>.</p>"}'::jsonb),
  ('5c6a9cb0-699e-5b8c-ad5e-6326a9aa4e30', '{"en":"<p>We collect only the data necessary for the purposes described in this policy:</p><ul><li><b>Data you provide to us</b>: first name, last name, company, country, email address, phone number, reason for contact and the content of the message you choose to send us through the contact form.</li><li><b>Browsing data</b>: IP address, device and browser type, language, pages visited, date and time of access and approximate country of access, obtained through cookies and similar technologies according to your preferences.</li><li><b>Communication data</b>: a record of the communications we maintain with you following your inquiry.</li></ul>","pt":"<p>Coletamos apenas os dados necessários para as finalidades descritas nesta política:</p><ul><li><b>Dados que você nos fornece</b>: nome, sobrenome, empresa, país, e-mail, telefone, motivo do contato e o conteúdo da mensagem que você decidir nos enviar pelo formulário de contato.</li><li><b>Dados de navegação</b>: endereço IP, tipo de dispositivo e navegador, idioma, páginas visitadas, data e hora de acesso e país aproximado de acesso, obtidos por meio de cookies e tecnologias semelhantes conforme as suas preferências.</li><li><b>Dados de comunicação</b>: registro das comunicações que mantemos com você a partir da sua consulta.</li></ul>"}'::jsonb),
  ('45b7f12b-4dae-5847-a694-3c9b78d3ad23', '{"en":"<p>We process personal data for the following purposes and on the legal bases indicated:</p><ul><li>Responding to inquiries and requests for commercial information, and forwarding them to the relevant team in your country (basis: your consent and the handling of your request).</li><li>Contacting you to assess your needs and present our solutions, services and success stories (basis: legitimate interest and pre-contractual measures).</li><li>Sending you news, training invitations and Tekiio content, when you have agreed to receive them; you may withdraw your consent at any time (basis: consent).</li><li>Measuring and improving the operation, security and content of the site (basis: legitimate interest or consent, depending on the type of cookie).</li><li>Complying with legal obligations and responding to requests from competent authorities (basis: legal obligation).</li></ul>","pt":"<p>Tratamos os dados pessoais para as seguintes finalidades e com as bases legais indicadas:</p><ul><li>Responder consultas e solicitações de informações comerciais e encaminhá-las à equipe correspondente do seu país (base: seu consentimento e a gestão da sua solicitação).</li><li>Entrar em contato com você para avaliar suas necessidades e apresentar nossas soluções, serviços e casos de sucesso (base: legítimo interesse e medidas pré-contratuais).</li><li>Enviar novidades, convites para capacitações e conteúdos da Tekiio, quando você tiver aceitado recebê-los; você pode retirar seu consentimento a qualquer momento (base: consentimento).</li><li>Medir e melhorar o funcionamento, a segurança e o conteúdo do site (base: legítimo interesse ou consentimento, conforme o tipo de cookie).</li><li>Cumprir obrigações legais e atender solicitações de autoridades competentes (base: obrigação legal).</li></ul>"}'::jsonb),
  ('cecd37bc-6676-586c-a64e-4e4f30dd6cb3', '{"en":"<p>We do not sell personal data. We may share it with:</p><ul><li>Tekiio group companies and the sales and marketing teams in the countries where we operate, in order to handle your inquiry.</li><li>Providers that deliver services to us (site hosting, email tools, customer relationship management and analytics), which act on our instructions and under confidentiality and security obligations.</li><li>Public authorities, when an applicable rule or ruling so requires.</li></ul>","pt":"<p>Não vendemos dados pessoais. Podemos compartilhá-los com:</p><ul><li>As sociedades do grupo Tekiio e as equipes comerciais e de marketing dos países onde atuamos, para atender à sua consulta.</li><li>Fornecedores que nos prestam serviços (hospedagem do site, ferramentas de e-mail, gestão de relacionamento com clientes e análise de dados), que atuam seguindo nossas instruções e sob obrigações de confidencialidade e segurança.</li><li>Autoridades públicas, quando uma norma aplicável ou uma decisão assim exigir.</li></ul>"}'::jsonb),
  ('875fe7e8-9944-5cbb-aedb-582fa0671789', '{"en":"<p>Due to the regional nature of our operation, your data may be processed in countries other than your own. In those cases we take reasonable measures so that it receives an adequate level of protection, in accordance with applicable data protection regulations.</p>","pt":"<p>Pela natureza regional da nossa operação, seus dados podem ser tratados em países diferentes do seu. Nesses casos, adotamos medidas razoáveis para que recebam um nível de proteção adequado, conforme a legislação de proteção de dados aplicável.</p>"}'::jsonb),
  ('3aebcd50-d710-5fb9-a51e-fc8b34c2fe22', '{"en":"<p>We keep data for as long as it is necessary for the stated purposes and for the periods required by law. Commercial inquiries are kept for as long as the relationship or commercial interest lasts; when they are no longer needed, they are deleted or anonymized.</p>","pt":"<p>Conservamos os dados enquanto forem necessários para as finalidades indicadas e pelos prazos exigidos por lei. As consultas comerciais são conservadas enquanto durar a relação ou o interesse comercial; quando deixarem de ser necessárias, são eliminadas ou anonimizadas.</p>"}'::jsonb),
  ('13490b75-1a6a-5aaa-a90b-dfb77587d67f', '{"en":"<p>You may exercise, under the terms of the regulations applicable in your country, the rights of access, rectification, updating, erasure, objection, restriction of processing, portability and withdrawal of consent.</p><p>To exercise them, write to us at <a href=\"mailto:marketing@tekiio.com\">marketing@tekiio.com</a> stating your name, country and the right you wish to exercise. You may also lodge a complaint with the data protection authority of your country.</p>","pt":"<p>Você pode exercer, nos termos da legislação aplicável no seu país, os direitos de acesso, retificação, atualização, eliminação, oposição, limitação do tratamento, portabilidade e revogação do consentimento.</p><p>Para exercê-los, escreva para <a href=\"mailto:marketing@tekiio.com\">marketing@tekiio.com</a> indicando seu nome, país e o direito que deseja exercer. Você também pode apresentar uma reclamação à autoridade de proteção de dados do seu país.</p>"}'::jsonb),
  ('51e13010-e01c-505b-a98c-2d6e3077254c', '{"en":"<p>We apply reasonable technical and organizational measures to protect personal data against unauthorized access, loss, alteration or disclosure, including encrypted connections and access controls. No system is completely infallible, so we recommend that you do not include sensitive information in your messages.</p>","pt":"<p>Aplicamos medidas técnicas e organizacionais razoáveis para proteger os dados pessoais contra acesso não autorizado, perda, alteração ou divulgação, incluindo conexões criptografadas e controles de acesso. Nenhum sistema é completamente infalível, por isso recomendamos que você não inclua informações sensíveis em suas mensagens.</p>"}'::jsonb),
  ('d3309540-1ef8-5414-a8cd-72cf8a2937fd', '{"en":"<p>This site is aimed at professionals and companies. We do not intentionally collect data from minors.</p>","pt":"<p>Este site é destinado a profissionais e empresas. Não coletamos intencionalmente dados de menores de idade.</p>"}'::jsonb),
  ('b5a927f0-c7a7-5bd1-a377-9e852476e3da', '{"en":"<p>The site may include links to social networks and other external sites. Tekiio does not control their privacy practices; we recommend that you review the policies of each one.</p>","pt":"<p>O site pode incluir links para redes sociais e outros sites externos. A Tekiio não controla suas práticas de privacidade; recomendamos que você consulte as políticas de cada um.</p>"}'::jsonb),
  ('3a36cf84-c0b9-5d88-a2b7-1250e42a4cb2', '{"en":"<p>We may update this policy to reflect changes in our services or in regulations. We will publish the current version on this page, indicating the date of the last update.</p>","pt":"<p>Podemos atualizar esta política para refletir mudanças em nossos serviços ou na legislação. Publicaremos a versão vigente nesta página, indicando a data da última atualização.</p>"}'::jsonb),
  ('8cd6b0a1-6c31-5a97-a531-c0e4b6873c26', '{"en":"<p>If you have questions about this policy or about the processing of your personal data, write to us at <a href=\"mailto:marketing@tekiio.com\">marketing@tekiio.com</a>.</p>","pt":"<p>Se você tiver dúvidas sobre esta política ou sobre o tratamento dos seus dados pessoais, escreva para <a href=\"mailto:marketing@tekiio.com\">marketing@tekiio.com</a>.</p>"}'::jsonb),
  ('e75eac35-1889-5555-ac8a-1dc8f1c6230d', '{"en":"<p>Cookies are small files stored on your device when you visit a website. They allow the site to work properly, remember your preferences and help us understand how it is used. In addition to cookies, we may use similar technologies such as local storage and tracking tags; in this policy we refer to them generically as “cookies”.</p>","pt":"<p>Cookies são pequenos arquivos armazenados no seu dispositivo quando você visita um site. Eles permitem que o site funcione corretamente, lembre suas preferências e nos ajude a entender como é utilizado. Além de cookies, podemos usar tecnologias semelhantes, como armazenamento local e tags de rastreamento; nesta política, chamamos todas genericamente de “cookies”.</p>"}'::jsonb),
  ('11d62891-75a7-589d-a043-7ff814ad1ceb', '{"en":"<div class=\"lg-ck\"><div><span class=\"tag\">Always active</span><h4>Essential</h4><p>Necessary for the site to work: navigation, security, language and the record of your cookie preferences. They cannot be disabled.</p></div><div><span class=\"tag\">Optional</span><h4>Analytics</h4><p>They help us understand how the site is used (pages visited, time spent, traffic source) to improve its content and performance. Data is analyzed in aggregate form.</p></div><div><span class=\"tag\">Optional</span><h4>Marketing</h4><p>They allow us to measure the effectiveness of our campaigns and show you more relevant Tekiio content on other sites and platforms.</p></div></div>","pt":"<div class=\"lg-ck\"><div><span class=\"tag\">Sempre ativos</span><h4>Essenciais</h4><p>Necessários para o funcionamento do site: navegação, segurança, idioma e o registro das suas preferências de cookies. Não podem ser desativados.</p></div><div><span class=\"tag\">Opcionais</span><h4>Analíticos</h4><p>Ajudam-nos a conhecer como o site é usado (páginas visitadas, tempo de permanência, origem do tráfego) para melhorar seu conteúdo e desempenho. Os dados são analisados de forma agregada.</p></div><div><span class=\"tag\">Opcionais</span><h4>Marketing</h4><p>Permitem medir a eficácia das nossas campanhas e mostrar a você conteúdos da Tekiio mais relevantes em outros sites e plataformas.</p></div></div>"}'::jsonb),
  ('f5d74672-6beb-5df2-a7ce-985d70d6251b', '{"en":"<p>When you first visit, we ask you to accept, reject or configure optional cookies. You can change your decision at any time from the “Cookie settings” link in the footer or with the button below.</p><p><button type=\"button\" class=\"lg-link\">Cookie settings</button></p><p>You can also block or delete cookies from your browser settings; please note that disabling essential cookies may affect how the site works.</p>","pt":"<p>Ao acessar pela primeira vez, pedimos que você aceite, rejeite ou configure os cookies opcionais. Você pode mudar sua decisão a qualquer momento pelo link “Configurar cookies” no rodapé ou com o botão abaixo.</p><p><button type=\"button\" class=\"lg-link\">Configurar cookies</button></p><p>Você também pode bloquear ou excluir cookies nas configurações do seu navegador; lembre-se de que desativar os cookies essenciais pode afetar o funcionamento do site.</p>"}'::jsonb),
  ('5f5df781-9e10-5f8a-a675-1d26471e6479', '{"en":"<p>The processing of personal data obtained through cookies is governed by our Privacy Policy. For questions about this policy, write to us at <a href=\"mailto:marketing@tekiio.com\">marketing@tekiio.com</a>.</p>","pt":"<p>O tratamento dos dados pessoais obtidos por meio de cookies é regido pela nossa Política de Privacidade. Para dúvidas sobre esta política, escreva para <a href=\"mailto:marketing@tekiio.com\">marketing@tekiio.com</a>.</p>"}'::jsonb),
  ('d59e55f3-2b08-5e23-a692-962c13004dd8', '{"en":"<p>Tekiio works to make its website usable by as many people as possible, including people with disabilities, and takes the Web Content Accessibility Guidelines (WCAG) 2.2, level AA, as its reference.</p>","pt":"<p>A Tekiio trabalha para que seu site possa ser utilizado pelo maior número possível de pessoas, incluindo pessoas com deficiência, e toma como referência as Diretrizes de Acessibilidade para Conteúdo Web (WCAG) 2.2, nível AA.</p>"}'::jsonb),
  ('be34fef4-48a2-5375-a969-ee553fd85a13', '{"en":"<p>Semantic structure of headings and regions, full keyboard navigation with visible focus, alternative text on informative images, sufficient color contrast, forms with labels and clear error messages, and animations that are reduced or disabled when the device has the reduced-motion preference enabled.</p>","pt":"<p>Estrutura semântica de títulos e regiões, navegação completa por teclado com foco visível, textos alternativos em imagens informativas, contraste de cor suficiente, formulários com rótulos e mensagens de erro claras, e animações que são reduzidas ou desativadas quando o dispositivo tem a preferência de movimento reduzido ativada.</p>"}'::jsonb),
  ('2e2beca8-2520-5e28-a377-0b7cfe5b7021', '{"en":"<p>The site is designed to work on current versions of the most widely used browsers, on computers, tablets and phones, and with common assistive technologies such as screen readers and magnifiers.</p>","pt":"<p>O site foi projetado para funcionar nas versões atuais dos navegadores mais usados, em computadores, tablets e celulares, e com tecnologias assistivas habituais, como leitores de tela e ampliadores.</p>"}'::jsonb),
  ('a6a028e9-f8ab-5e41-afad-c390204755b5', '{"en":"<p>Some third-party content, such as embedded videos or maps, may not meet all accessibility criteria. We continue to improve the site on an ongoing basis.</p>","pt":"<p>Alguns conteúdos de terceiros, como vídeos ou mapas incorporados, podem não atender a todos os critérios de acessibilidade. Continuamos melhorando o site de forma contínua.</p>"}'::jsonb),
  ('1a5c74b0-3b30-5bf2-a758-0797330a730a', '{"en":"<p>If you find an accessibility barrier or need to access content in another format, write to us at marketing@tekiio.com stating the page and the problem you found. We will reply as soon as possible.</p>","pt":"<p>Se você encontrar uma barreira de acessibilidade ou precisar acessar um conteúdo em outro formato, escreva para marketing@tekiio.com indicando a página e o problema encontrado. Responderemos o mais breve possível.</p>"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update cookie_categories t set title = t.title || v.j from (values
  ('essential', '{"en":"Essential","pt":"Essenciais"}'::jsonb),
  ('analytics', '{"en":"Analytics","pt":"Analíticos"}'::jsonb),
  ('marketing', '{"en":"Marketing","pt":"Marketing"}'::jsonb)
) as v(id, j) where t.key::text = v.id;

update cookie_categories t set banner_desc = t.banner_desc || v.j from (values
  ('essential', '{"en":"Necessary for the site to work. Always active.","pt":"Necessários para o funcionamento do site. Sempre ativos."}'::jsonb),
  ('analytics', '{"en":"They help us understand how the site is used and improve it.","pt":"Ajudam-nos a entender como o site é usado e a melhorá-lo."}'::jsonb),
  ('marketing', '{"en":"They measure campaigns and personalize Tekiio content.","pt":"Medem campanhas e personalizam conteúdos da Tekiio."}'::jsonb)
) as v(id, j) where t.key::text = v.id;

update cookie_categories t set policy_desc = t.policy_desc || v.j from (values
  ('essential', '{"en":"Necessary for the site to work: navigation, security, language and the record of your cookie preferences. They cannot be disabled.","pt":"Necessários para o funcionamento do site: navegação, segurança, idioma e o registro das suas preferências de cookies. Não podem ser desativados."}'::jsonb),
  ('analytics', '{"en":"They help us understand how the site is used (pages visited, time spent, traffic source) to improve its content and performance. Data is analyzed in aggregate form.","pt":"Ajudam-nos a conhecer como o site é usado (páginas visitadas, tempo de permanência, origem do tráfego) para melhorar seu conteúdo e desempenho. Os dados são analisados de forma agregada."}'::jsonb),
  ('marketing', '{"en":"They allow us to measure the effectiveness of our campaigns and show you more relevant Tekiio content on other sites and platforms.","pt":"Permitem medir a eficácia das nossas campanhas e mostrar a você conteúdos da Tekiio mais relevantes em outros sites e plataformas."}'::jsonb)
) as v(id, j) where t.key::text = v.id;

update form_reasons t set label = t.label || v.j from (values
  ('e0526487-364f-5104-aab0-65c60c884a6d', '{"en":"ERP","pt":"ERP"}'::jsonb),
  ('4b151bd7-cd7b-5e84-adc6-dc4dfd6a0e89', '{"en":"Localizations","pt":"Localizações"}'::jsonb),
  ('e50617d8-ae06-5714-aa35-3254e1b9bd50', '{"en":"Support","pt":"Suporte"}'::jsonb),
  ('87e71e93-4610-5556-a0b6-484eb0834ccf', '{"en":"Development","pt":"Desenvolvimento"}'::jsonb),
  ('1ac825f9-1e35-522a-a587-e3ae12415b3e', '{"en":"Services / Consulting","pt":"Serviços / Consultoria"}'::jsonb),
  ('fad75a84-bb24-5b01-afea-45dc2ec975f0', '{"en":"Other","pt":"Outros"}'::jsonb)
) as v(id, j) where t.id::text = v.id;

update solution_block_items t set chips = t.chips || v.j from (values
  ('473d47b0-4f66-58a7-a752-7669be5fdd32', '{"en":["Customers","Revenue recognition","Invoicing and credit notes","Accounts receivable (City Ledger)","Agency commissions"],"pt":["Clientes","Reconhecimento de receita","Faturamento e notas de crédito","Contas a receber (City Ledger)","Comissões de agências"]}'::jsonb),
  ('a61f90e7-48a5-5246-acbc-9e5711110815', '{"en":["Invoicing and credit notes","Collections","Multiple payment methods","Sales by revenue center","Discounts and surcharges"],"pt":["Faturamento e notas de crédito","Cobranças","Múltiplos meios de pagamento","Vendas por centro de receita","Descontos e acréscimos"]}'::jsonb),
  ('dbbdd798-3503-5cbe-a6b2-d69618965f04', '{"en":["Master data","Items and suppliers","Purchasing","Transfers and adjustments"],"pt":["Dados mestres","Itens e fornecedores","Compras","Transferências e ajustes"]}'::jsonb)
) as v(id, j) where t.id::text = v.id;

commit;
