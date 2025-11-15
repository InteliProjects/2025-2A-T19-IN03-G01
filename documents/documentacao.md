# Documentação Modelo Preditivo - Inteli


## Atvisa

### Grupo Ativados 

#### Nathália Pires de Figueredo, Caroline Moraes Paz, Pedro Henrique de Lima Castro, Kaian Santos Moura, Gabriel Brand Goldsztajn, Lucas Picinato Rogero, Miguel Ferreira de Siqueira Almeida

## Sumário

[1. Introdução](#c1)

[2. Objetivos e Justificativa](#c2)

[3. Metodologia](#c3)

[4. Desenvolvimento e Resultados](#c4)

[5. Conclusões e Recomendações](#c5)

[6. Referências](#c6)

[Anexos](#attachments)

## <a name="c1"></a>1. Introdução

A ATVOS é uma companhia produtora de biocombustível, uma das maiores do setor sucroenergético no Brasil. Foi fundada em 2007 com a missão de produzir biocombustível e produtos a partir da cana-de-açúcar e sua biomassa para todo o país, sempre comprometida com o meio ambiente. Essa produção ocorre, atualmente, em 4 estados diferentes, o que acaba gerando uma alta demanda por transportes de insumos e matéria-prima por vias rodoviárias, ferroviárias, aéreas e dutoviárias[1].

Levando em consideração o fato que os valores de transporte variam de forma diretamente proporcional a diversos fatores sazonais, internos e externos, esses custos acabam por ser altamente momentâneos em boa parte dos casos afetando o custo final da empresa. Tal problemática afeta diretamente toda a sua cadeia de produção e também os valores finais dos seus produtos. A proposta central do projeto gira em torno dessa problemática, que deverá trazer uma base de apoio para decisões mais assertivas, lucrativas e estratégicas para a companhia, a fim de trazer uma melhoria nos resultados.

## <a name="c2"></a>2. Objetivos e Justificativa

### 2.1 Objetivos

**Objetivo Geral**:

O objetivo principal da Atvos é aprimorar sua capacidade de tomar decisões estratégicas na contratação de fretes inbound, a fim de otimizar estoques e alcançar uma efetiva redução de custos operacionais. Para atingir esse objetivo, a empresa utilizará um modelo preditivo, desenvolvido com machine learning, como uma ferramenta de análise para superar o desafio das grandes variações de preços de transporte que impactam seu resultado final. Ao analisar variáveis como sazonalidade, demanda, volume e tipos de produtos, o modelo fornecerá as previsões necessárias para que a Atvos possa realizar contratações de frete de forma mais assertiva, transformando dados em inteligência para o negócio.

**Objetivos Específicos**:

Especificamente, o projeto busca desenvolver e validar um modelo preditivo capaz de estimar valores unitários de frete para os próximos 6 a 12 meses, realizar análises sobre a sazonalidade e a variação dos custos de transporte, e fornecer previsões que subsidiem contratações mais vantajosas. Além disso, pretende-se aplicar os resultados obtidos para otimizar os níveis de estoque nas unidades operacionais e reduzir os gastos logísticos, permitindo que a Atvos antecipe oscilações de mercado e adote estratégias mais competitivas durante períodos de alta demanda.

### 2.2 Proposta de solução

Nossa proposta consiste no desenvolvimento de um modelo preditivo baseado em algoritmos de machine learning, especificamente XGBoost, para prever valores de frete inbound de insumos agrícolas (calcário e gesso) com antecedência de 6 a 12 meses. O modelo utiliza como features principais o volume de granéis sólidos transportados, variáveis temporais (mês/ano) para capturar sazonalidade, distância entre origem e destino, tipo de insumo e características das rotas específicas.

A solução opera através da análise de dados históricos de transporte (CTe) das safras 22/23 e 23/24, identificando padrões de precificação, correlações entre variáveis e impactos sazonais. O modelo foi estruturado para fornecer dois tipos de insights: (1) previsão de valores de frete e (2) identificação de períodos de maior volatilidade nos custos. Adicionalmente, implementamos técnicas de clusterização não supervisionada para categorizar faixas de preços e identificar oportunidades de otimização, como aproveitamento de fretes de retorno a partir de portos de exportação.

### 2.3 Justificativa

A solução proposta se diferencia por combinar alta precisão preditiva com interpretabilidade prática através de análises SHAP, permitindo que gestores compreendam quais fatores direcionam os custos. Diferentemente de modelos estatísticos tradicionais, nossa abordagem captura relações não-lineares complexas entre variáveis, como a economia de escala no volume transportado e interações entre sazonalidade e disponibilidade de frota.

Os principais benefícios incluem: redução de custos operacionais através de negociações mais assertivas, maior previsibilidade orçamentária com antecipação de picos sazonais, identificação de rotas alternativas e oportunidades de fretes de retorno, e fortalecimento da posição negocial da Atvos frente às transportadoras. A solução também oferece escalabilidade para incorporar novos fornecedores e rotas, além de capacidade de retreinamento automático para adaptação a mudanças de mercado.

O diferencial estratégico está na transformação de dados operacionais em inteligência de negócio acionável, permitindo que a Atvos antecipe movimentos de mercado, otimize seu planejamento logístico e tome decisões baseadas em evidências quantitativas, substituindo percepções subjetivas por análises fundamentadas em padrões históricos e projeções confiáveis.

## <a name="c3"></a>3. Metodologia

O **CRISP-DM (Cross Industry Standard Process for Data Mining)** é uma metodologia que se destaca por fornecer uma estrutura organizada que, ao mesmo tempo, é flexível e adaptável a cada caso. Essa característica permite que diferentes fases sejam atualizadas sempre que necessário, o que é essencial em processos de análise exploratória[12].  

O método é composto por seis fases principais: compreensão do negócio, compreensão dos dados, preparação dos dados, modelagem, avaliação e implantação. Embora descritas em sequência, tais fases não devem ser entendidas como etapas lineares, mas como componentes interdependentes que podem se retroalimentar ao longo do projeto.  

### **Compreensão do Negócio**  

A compreensão do negócio constitui a fase inicial e estratégica do processo. Nela, busca-se traduzir os objetivos organizacionais em problemas analíticos claramente definidos. Para isso, é necessário identificar as metas da instituição, compreender o contexto em que está inserida e reconhecer as limitações que podem influenciar os resultados.  

Essa etapa envolve a definição dos objetivos de negócio e a transformação desses objetivos em questões de mineração de dados. Também são estabelecidos critérios de sucesso que servirão como referência para avaliar os resultados futuros. Tais critérios podem ter natureza quantitativa, como metas de redução de custos ou aumento da precisão de previsões, ou qualitativa, como a clareza e utilidade dos relatórios produzidos.  

Um exemplo pode ser observado em uma instituição financeira que deseja reduzir índices de inadimplência. O objetivo organizacional consiste em minimizar perdas associadas a crédito, enquanto o objetivo analítico se concentra em desenvolver modelos capazes de prever a probabilidade de atraso no pagamento. Esse alinhamento garante que o esforço de análise gere impacto prático, evitando que se produza conhecimento tecnicamente sofisticado, mas sem aplicabilidade real.  

### **Compreensão dos Dados**  

A compreensão dos dados representa o primeiro contato efetivo com as informações que sustentarão o projeto. O objetivo é avaliar a qualidade, a completude e a relevância do material disponível. Essa fase começa pela coleta de dados em diferentes fontes, que podem incluir sistemas corporativos, bancos de dados públicos, registros transacionais ou fluxos em tempo real.  

Após a coleta, procede-se à análise exploratória, utilizando técnicas estatísticas e gráficas para identificar padrões, tendências, valores discrepantes e possíveis relações entre variáveis. Esse exame preliminar permite antecipar limitações e apontar caminhos para o tratamento posterior.  

Outro aspecto central é a avaliação da qualidade dos dados. Muitas vezes são encontradas duplicidades, inconsistências e campos ausentes. Em um cenário de análise de clientes, por exemplo, a ausência de informações sobre histórico de compras pode comprometer a construção de perfis de consumo. Reconhecer esses problemas de forma antecipada evita erros mais adiante e orienta as ações de preparação.  

Essa etapa funciona como um diagnóstico inicial, que não apenas descreve o que está disponível, mas também fornece subsídios para a escolha das técnicas e transformações necessárias na fase seguinte.  

### **Preparação dos Dados**  

A preparação dos dados costuma ser a fase mais extensa do CRISP-DM, responsável por transformar informações brutas em um conjunto estruturado e adequado para a modelagem. Trata-se de uma etapa crítica, pois a qualidade do resultado final depende diretamente da consistência do material utilizado.  

O processo envolve múltiplas tarefas. A limpeza de dados é a primeira delas, incluindo a eliminação de registros duplicados, a correção de inconsistências e o tratamento de valores ausentes. Em seguida, realiza-se a transformação, que pode envolver normalização, padronização, codificação de variáveis categóricas e criação de novos atributos por meio de técnicas de engenharia de variáveis. Essa última prática é especialmente importante, pois enriquece os dados e amplia as possibilidades de análise.

Quando bem executada, a preparação dos dados reduz ruídos, aumenta a confiabilidade das análises e estabelece bases sólidas para a etapa de modelagem.  

### **Modelagem**  

A fase de modelagem corresponde à aplicação de algoritmos e técnicas estatísticas com o objetivo de construir modelos capazes de responder às questões definidas nas etapas iniciais. A escolha da abordagem depende da natureza do problema, que pode envolver previsão, classificação, segmentação ou detecção de padrões.  

Para tarefas de previsão de demanda, métodos de regressão são frequentemente utilizados. Já para problemas de classificação, podem ser aplicadas árvores de decisão, redes neurais, máquinas de vetores de suporte ou regressão logística. Em situações que exigem agrupamento de perfis semelhantes, algoritmos de clusterização, como k-means ou DBSCAN, tornam-se alternativas relevantes.  

Durante a modelagem, também são realizados ajustes de parâmetros e testes de diferentes combinações de variáveis. Essa experimentação controlada permite identificar a configuração mais adequada para cada caso. Paralelamente, técnicas de validação, como divisão em conjuntos de treino e teste ou validação cruzada, garantem que o modelo seja capaz de generalizar para novos dados, evitando problemas de sobreajuste.  

A escolha final leva em consideração tanto indicadores de desempenho técnico quanto aspectos práticos, como interpretabilidade e viabilidade de implantação.  

### **Avaliação**  

A avaliação tem como propósito verificar se os modelos gerados atendem aos requisitos técnicos e também aos critérios de negócio definidos anteriormente. Esse duplo olhar é essencial para assegurar que o resultado seja não apenas estatisticamente consistente, mas também útil e aplicável.  

No âmbito técnico, a análise envolve a aplicação de métricas adequadas a cada tipo de problema. Em tarefas de classificação, destacam-se medidas como acurácia, precisão e recall. Em regressão, indicadores como erro quadrático médio e coeficiente de determinação são amplamente empregados. A seleção da métrica deve refletir a prioridade do contexto. Em detecção de fraudes, por exemplo, a redução de falsos negativos é mais relevante do que a maximização da acurácia global.  

No âmbito do negócio, avalia-se se os resultados são compreensíveis, se podem ser aceitos pelos usuários e se têm impacto real na tomada de decisões. Um modelo altamente preciso, mas de difícil interpretação, pode ter sua adoção comprometida em setores que exigem transparência.  

Sempre que os resultados não atingem o nível esperado, a avaliação indica a necessidade de retornar a etapas anteriores, ajustando variáveis, escolhendo novos algoritmos ou até mesmo revisitando a formulação do problema.  

### **Implantação**  

A implantação consiste em aplicar os resultados obtidos no ambiente real. Essa fase pode assumir diferentes formatos, que vão desde a entrega de relatórios e dashboards até a integração direta de modelos em sistemas corporativos.  

A comunicação clara dos resultados é fundamental. Diferentes públicos demandam abordagens distintas: relatórios técnicos para equipes de ciência de dados, resumos executivos para gestores e visualizações interativas para usuários operacionais. A efetividade da implantação depende da capacidade de traduzir análises complexas em informações acessíveis e relevantes.  

Outro aspecto importante é a integração tecnológica. Muitas vezes, a implantação exige adequações em sistemas existentes ou o desenvolvimento de novas ferramentas que comportem os modelos desenvolvidos. Além disso, essa fase não deve ser vista como encerramento do processo, mas como início de um ciclo contínuo de monitoramento. Modelos preditivos podem perder desempenho ao longo do tempo devido a mudanças no comportamento dos dados, fenômeno conhecido como deriva de conceito. Nesses casos, torna-se necessário revisar e atualizar periodicamente os modelos.  

## <a name="c4"></a>4. Desenvolvimento e Resultados

### 4.1. Compreensão do Problema

#### 4.1.1. Contexto da indústria

A Atvos atua em um mercado altamente competitivo, dominado por grandes empresas com forte presença nacional. Entre seus principais concorrentes estão a Raízen, uma gigante formada pela parceria entre a Cosan e a Shell, referência na produção de etanol, açúcar e na distribuição de combustíveis; a São Martinho, conhecida pela eficiência e tradição no setor; e a BP Bunge Bioenergia, resultado da união das operações de bioenergia da BP e da Bunge, que também figura entre os maiores produtores do país. Todas competem principalmente em escala, eficiência e acesso a mercados estratégicos.

O modelo de negócios da Atvos é integrado e abrangente: a empresa participa de todo o ciclo, do plantio da cana-de-açúcar à produção e comercialização de etanol, açúcar e energia elétrica. Suas usinas estão localizadas em regiões estratégicas, facilitando a logística e o escoamento da produção. Um diferencial importante é o uso do bagaço da cana para gerar energia limpa, que é vendida para o sistema elétrico nacional, reforçando o compromisso com sustentabilidade e inovação.

Nos últimos anos, o setor tem sido impulsionado não apenas pela busca por fontes renováveis e pela pressão para reduzir emissões de carbono, mas também pela transformação digital. Modelos preditivos baseados em inteligência artificial e análise avançada de dados estão ganhando espaço, permitindo prever o volume e a qualidade da safra, otimizar rotas de transporte, antecipar manutenções e estimar a demanda de mercado com mais precisão. Iniciativas como o RenovaBio, somadas ao avanço do etanol de segunda geração e ao uso dessas tecnologias, mostram que as empresas capazes de unir sustentabilidade, eficiência e previsão inteligente terão uma vantagem competitiva decisiva nos próximos anos.

O objetivo das 5 Forças de Porter (figura 1) é analisar esse ambiente competitivo de uma empresa, permitindo compreender os fatores que afetam a rentabilidade e a atratividade de um setor[14].

<div align="center">
 <sub>Figura 1 – Análise das Forças de Porter</sub><br><br>
 <img src="../assets/porter1.png" alt="Porter" border="0"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>


**Ameaça de novos entrantes**

Entrar no setor sucroenergético não é tarefa simples. Além disso, não basta apenas o dinheiro: é preciso também um conhecimento técnico profundo do setor agronômico, industrial e ambiental para operar com eficiência e segurança. Empresas como a Atvos já estão consolidadas, com operações em larga escala e cadeias produtivas integradas, o que gera uma grande vantagem em custos e logística. Além disso, os contratos de longo prazo com fornecedores e distribuidores, que são difíceis de romper, criam uma barreira adicional para quem pensa em entrar nesse mercado.


**Poder de barganha dos fornecedores**

A Atvos consegue driblar boa parte da dependência de fornecedores ao manter sua própria produção de cana-de-açúcar. Isso garante mais controle sobre os custos e a qualidade da matéria-prima. No entanto, há pontos de atenção: o maquinário, os defensivos agrícolas e os fertilizantes ainda vêm de empresas especializadas, com poucas alternativas disponíveis, o que limita o poder de negociação. Além disso, o avanço tecnológico no campo trouxe a necessidade de softwares, sensores e outras soluções digitais, que também estão nas mãos de poucos fornecedores globais. Esse cenário exige da Atvos uma gestão estratégica de suprimentos e constante atualização para manter a competitividade.


**Poder de barganha dos clientes**

No lado da demanda, a Atvos lida com grandes distribuidoras e tradings que sabem exatamente o que querem: preço competitivo e alto volume. Como os principais produtos são commodities, há pouco espaço para diferenciação, o que pressiona ainda mais as margens. Para complicar, os preços do etanol e da energia elétrica muitas vezes seguem índices internacionais, deixando pouca margem para negociação. Diante disso, a Atvos tem buscado novas formas de se destacar, seja através da inovação no relacionamento com os clientes ou da ampliação do seu portfólio, com alternativas como o SAF (combustível sustentável de aviação) e o biometano que oferecem soluções mais sofisticadas e alinhadas com as demandas do futuro.


**Ameaça de produtos substitutos**

Mesmo com o crescimento das fontes renováveis, os combustíveis fósseis ainda ocupam um espaço importante no mercado brasileiro. Quando o preço da gasolina ou do diesel cai, o etanol fica menos competitivo. A bioeletricidade gerada a partir da cana também precisa disputar espaço com a energia vinda de hidrelétricas ou termelétricas. Além disso, outros biocombustíveis, como etanol de milho, biodiesel e SAF [2] de soja ou óleos residuais, também vêm ganhando força. E olhando mais à frente, a popularização dos carros elétricos promete reduzir a demanda por combustíveis líquidos. Ou seja, a Atvos precisa estar sempre um passo à frente, adaptando suas estratégias para continuar relevante.


**Rivalidade entre concorrentes**

A Atvos atua em um setor com forte concorrência. Entre elas, estão gigantes como Raízen, São Martinho, Biosev e BP Bunge, todos com operações integradas e estrutura forte. Em um ambiente onde as margens são estreitas, sair na frente exige eficiência, inovação e responsabilidade. Investir em tecnologia, logística e práticas ESG, ou seja, ambiental, social e governamental, não é mais um diferencial, mas sim, uma necessidade[2]. Além disso, fatores externos como a variação do dólar, o clima e os preços internacionais do açúcar impactam diretamente nos resultados. A disputa é acirrada, e quem consegue se adaptar mais rápido e com mais inteligência tende a liderar o setor.

#### 4.1.2. Análise SWOT

Uma análise SWOT (figura 2) é uma ferramenta de planejamento estratégico feita para entender os pontos fortes e fracos internos de uma empresa, como as oportunidades e ameaças externas[15]. O nome "SWOT" vem das iniciais de palavras em inglês:

- Strengths (Forças): vantagens internas, recursos ou capacidades que dão à organização uma vantagem competitiva.
- Weaknesses (Fraquezas): limitações internas que dificultam o desempenho ou crescimento.
- Opportunities (Oportunidades): fatores externos que podem beneficiar a organização se aproveitados corretamente.
- Threats (Ameaças): fatores externos que podem causar problemas ou prejudicar o desempenho da organização.

<div align="center">
 <sub>Figura 2 - Análise SWOT</sub><br><br>
 <img src="../assets/analise_swot.png" alt="Analise SWOT" border="0"><br>
 <sup>Fonte: elaborado pelos autores (2025)</sup>
</div>



Strengths

- Possui a segunda maior escala de produção de etanol do país e atingiu eficiência industrial recorde de 87,4% na safra 2023/24[2].

- Investimentos robustos e inovação digital, com R$ 4,6 bi destinados à modernização e expansão industrial, com foco em automação e parcerias com hubs AgTech e startups como BemAgro [2].

- Forte cultura organizacional e políticas de inclusão, como o destaque na gestão de pessoas, políticas de diversidade e inclusão, programas de capacitação feminina e equidade de gênero, resultando em alto engajamento interno.

Weakness

- Dependência de capital externo, como a recuperação e expansão viabilizadas com fortes injeções de capital do Mubadala Capital[3].

- Histórico recente de crise financeira, já que enfrentou recuperação judicial até 2023 e ainda carrega pressão financeira de longo prazo, mesmo com alongamento das dívidas até 2042.

- Riscos de execução em larga escala, com operação em diversas regiões e implantação tecnológica requer muita organização. Há desafios de padronização operacional e capacitação em novas frentes.

Opportunities

- Potencial de expansão de exportação de açúcar VHP e de etanol sustentável, junto à crescente demanda global por biocombustíveis para redução de carbono.

- Diversificação do portfólio energético, com projetos em biometano e geração de energia renovável como estratégia de transição energética e circularidade no Mato Grosso do Sul.

- Inovação aberta e ecossistema AgTechb, com colaborações com hubs de startups e investimentos em tecnologias emergentes fomentam novos modelos operacionais e vantagem competitiva tecnológica.

Threats

- A vulnerabilidade ao câmbio e preços de commodities, impactam a rentabilidade e competitividade da exportação.

- Concorrência e regulação ambiental, com a implementação de regulamentações mais rígidas ou concorrência de outras fontes renováveis (biometano, energia solar, etc.) podem reduzir margens.

- Riscos climáticos e agrícolas, com eventos extremos (seca, geadas) afetam a produtividade agrícola e podem comprometer metas de moagem e frota operacional.

Em conclusão, a empresa possui vantagens competitivas sólidas, como a enorme escala de produção, alto índice de eficiência industrial e investimentos consistentes em inovação tecnológica e capital humano. Esses pontos fortes a posicionam de forma estratégica no setor de biocombustíveis, especialmente diante das oportunidades de expansão sustentável e diversificação energética. Entretanto, a dependência de capital externo e o histórico recente de crise financeira, ainda impõem desafios à estabilidade e ao crescimento. Além disso, ameaças externas, como a volatilidade de preços e os riscos climáticos, reforçam a necessidade de estratégias robustas de mitigação e adaptação. Dessa forma, a empresa deve focar em consolidar seus avanços tecnológicos e operacionais, ao mesmo tempo em que fortalece sua saúde financeira e sua resiliência frente a fatores externos.


#### 4.1.3. Planejamento Geral da Solução

Para o desenvolvimento da solução, é fundamental realizar um estudo aprofundado da base de dados de Histórico de Inbound nas safras de 22.23 e 23.24, a fim de compreender sua estrutura e viabilizar sua manipulação. Essa base vem do sistema SAP da empresa Atvos e inclui dados sobre fornecedores, cidades de origem e destino do transporte, o que permite identificar possíveis rotas de deslocamento, além dos produtos transportados e dos valores do CTE (Conhecimento de Transporte Eletrônico). Dessa forma, é um item essencial para a análise da relação dos dados.

Com essas informações, o foco será desenvolver modelos preditivos, utilizando machine learning supervisionado, para estimar valores de frete no transporte de gesso e calcário. Os modelos vão considerar variáveis como oferta e demanda, concorrência com safras agrícolas (milho e soja) e oportunidades de frete de retorno a partir de portos.

Essa solução apoiará a tomada de decisões estratégicas em momentos de negociação de preços de frete em cada mês do ano, reduzindo custos e permitindo o planejamento de alternativas de fornecedores e rotas. A partir disso, poderão ser gerados reports com insights do modelo e estratégias para mitigar a competição por transporte.

Para avaliar o êxito dos modelos preditivos para a Atvos, criamos critérios de sucesso para mapear as metas a serem atingidas para que esse funcione como o esperado em ordem de exigência e importância:
- Identificação das amplitudes de preços: O modelo deve ser capaz de mapear as variações de preços de frete para um mesmo período, identificando faixas de valor, possíveis picos e reduções. Isso permitirá compreender a volatilidade do mercado, antecipar negociações e escolher fornecedores mais competitivos dentro da mesma janela de tempo.
- Identificação de grupos de preços: O modelo deverá identificar agrupamentos de preços semelhantes com base em variáveis como tipo de insumo, distância, sazonalidade e região. Essa categorização permitirá reconhecer padrões de comportamento entre rotas e fornecedores, facilitando a detecção de oportunidades de otimização, como o aproveitamento de fretes de retorno e a priorização de contratos com melhor custo-benefício.
- Adaptabilidade e Escalabilidade: Os modelos devem ser capazes de fornecer percepções para viabilizar a inclusão de novos cenários e sua predição.

Para metrificar tais critérios de sucesso do modelos iremos utilizar as métricas de desempenho de regressão (Mean Squared Error, Mean Absolute Error e Mean Absolute Percentage Error)[6][7][8]. Essas métricas permitem avaliar tanto a precisão das previsões quantitativas, oferecendo uma visão abrangente do seu desempenho.

Adicionalmente, para as análises realizadas com modelos não supervisionados, como clusterização de preços e rotas, será aplicado o Davies–Bouldin Index (DBI), que mede a qualidade da separação e compactação dos clusters [13]. Valores menores de DBI indicam clusters mais bem definidos e agrupamentos mais consistentes, fornecendo uma avaliação objetiva da capacidade do modelo de identificar padrões estratégicos entre fornecedores e faixas de preço.

A aplicação deste modelo preditivo de regressão proporcionará à Atvos uma ferramenta robusta para otimizar decisões logísticas, antecipar oscilações de mercado e explorar oportunidades de frete mais competitivas. Ao integrar dados históricos, variáveis de mercado e análises preditivas, a solução não apenas reduzirá custos operacionais, mas também aumentará a agilidade na negociação com fornecedores e na definição de rotas. Além disso, a utilização de técnicas de aprendizado não supervisionado, como clusterização de preços e rotas, permitirá identificar grupos de fornecedores e padrões de comportamento de frete que não são evidentes em análises individuais, oferecendo insights estratégicos adicionais para negociações e planejamento logístico. Dessa forma, a empresa estará mais preparada para enfrentar a concorrência, aproveitar oportunidades sazonais e ampliar a eficiência de sua cadeia de suprimentos de forma sustentável e escalável.


#### 4.1.4. Value Proposition Canvas

O Canvas de Proposta de Valor (figura 3) é estruturado em duas partes complementares: de um lado, o perfil do cliente, que descreve suas tarefas, ganhos e dores; de outro, o mapa de valor, que apresenta os produtos e serviços oferecidos, os criadores de ganho e os aliviadores de dor. Essa organização permite relacionar de forma direta como cada solução proposta atende a uma necessidade, resolve um problema ou potencializa resultados para o cliente, facilitando a visualização do alinhamento entre a oferta e as expectativas do público-alvo[16].

<div align="center">
 <sub>Figura 3 – Canvas</sub><br><br>
 <img src="../assets/canvas_mod3.png" alt="Canvas" border="0"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>




#### 4.1.5. Matriz de Riscos

A matriz de riscos (figura 4) é uma ferramenta utilizada para mapear eventos que podem afetar positiva ou negativamente o andamento do projeto e definir estratégias para responder cada risco. Eles são classificados a partir de duas variáveis principais: probabilidade e impacto. A partir dessa análise, a ocorrência pode ser classificada como ameaça ou oportunidade, tornando a tomada de decisão do desenvolvimento do projeto mais eficiente e acertiva[17]. Abaixo é possível encontrar a matriz elaborada para o projeto:


<div align="center">
 <sub>Figura 4 – Matriz de Risco</sub><br><br>
 <img src="../assets/matriz_risco.png" alt="Matriz" border="0"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>

**1 - A safra do ano está prevista para bater um novo recorde** 

A safra ter um alto rendimento afeta diretamente a concorrência para a contratação do frete. No que diz respeito ao modelo em si, essa variável externa pode ser aplicada para realizar a previsão sabendo que o valor pode subir de acordo com algum acontecimento parecido anteriormente, mas com um leve aumento proporcional.

**2 - Aumento sazonal do preço dos fretes de forma não previsto pelo modelo em decorrência da alta safra**

Um aumento não antes previsto dos custos de fretamento é algo de certa forma incomum mas não impossível de acontecer. É um risco alto pois mudaria completamente o panorama do resultado apresentado, mas serviria como base de análise para uma possível nova variável externa para o modelo.

**3 - Foram passados dados para o modelo para os quais não estava treinado**

Quando o modelo recebe dados dos quais não estava treinado para receber ele, muito provavelmente, dará respostas pouco confiáveis e precisas. Por isso é considerado um risco muito alto, apesar da baixa probabilidade de ocorrer. Sabendo disso, poderíamos treinar o modelo para ter algum tipo de tratamento específico para casos como esse.
 
**4 - A empresa de frete propor um valor divergente ao que foi apresentado pelo modelo**

Quando o valor foge muito do que foi previsto, há duas possibilidades. A primeira é por conta do próprio cálculo desse fornecedor, e isso foge do controle do modelo preditivo em si. Mas caso tenha sido por erro de previsão e o valor seguiu um padrão, então representa um alto risco por significar um erro do modelo. Com isso, o procedimento seria analisar o modelo para poder identificar e corrigir o que ocasionou esse erro.

**5 - Variáveis externas afetarem o modelo de uma maneira não antes prevista**

Nesse caso, diferente do risco de dados novos, é algo que foge do controle da empresa de acontecer, como um aumento nos combustíveis. Com isso, o risco é considerado alto mas de probabilidade baixa, já que é relativamente incomum. Caso aconteça, não há muito o que fazer em relação ao que foi previsto, mas o ocorrido pode vir a ser um caso de análise para identificar um possível padrão e prever um próximo evento.

**6 - Percentual de confiabilidade não estar igual ou superior a 80%**

Se o resultado do modelo não apresentar uma confiabilidade acima de 80%,é considerado um risco alto pois está fora das expectativas da entrega do projeto ao parceiro. Temos que reconsiderar como estamos treinando o modelo para que ele possa atingir o resultado desejado.

**7 - Não houve um modelo trienado para o frete outbound do açúcar VHP**

Um modelo para previsão do frete outbound não é o foco do parceiro, mas sim um desejo. Logo, apresenta um risco baixo para o projeto ao mesmo tempo que é improvável de acontecer. Com isso, caso aconteça basta replanejar o conteúdo das sprints a fim de incluímos da melhor forma o desenvolvimento desse modelo específico.

**8 - Interface não intuitiva para retroalimentação e apresentação dos dados**

Uma interface pouco intuitiva traz um risco alto ao projeto, visto que ela será a camada principal de contato com os usuários. Porém, é totalmente reversível e pouco improvável de ocorrer. Tendo isso em vista, a melhor estratégia será coletar feedbacks nas reviews para redesenhar e aprimorar a interface a fim de alinhá-la com as preferências do parceiro.

**9 - Modelo treinado para indicar rotas para fretes de retorno**

Essa oportunidade foi um dos desejos extras do parceiro. A possibilidade de utilizar o frete de retorno como uma forma de aproveitar o caminho para um transporte de carga pode ser concretizado a partir de uma análise de um modelo específico para essas rotas.

**10 - Ter dados suficientes para uma previsão de até 12 meses**

A base de dados encaminhada possui 3 anos de informações que podemos utilizar de diversas maneiras diferentes para o treinamento e validação dos modelos. Sabendo disso, será possível utilizar dados suficientes para um treinamento robusto que terá uma confiabilidade alta para uma previsão de 12 meses.

**11 - Informações de rotas do agro estarem disponíveis na internet**

Qualquer rota utilizada por veículos pode ser consultada na internet, o que torna possível a análise de acordo com as informações de transporte nos dados encaminhados. Sabendo disso, há a possibilidade de criar um modelo para prever as melhores rotas de acordo com a sazonalidade para cada usina.



#### 4.1.6. Personas

#### **Persona 1 – João Ribeiro – Gerente de Suprimentos da Atvos**

João, com 12 anos de experiência na Atvos, coordena a compra e o transporte de insumos essenciais para as usinas. Sua rotina envolve negociações frequentes com transportadoras, especialmente em períodos críticos, quando a concorrência com o agronegócio (milho e soja) eleva os custos de frete. Sem dados claros sobre o mercado, João frequentemente toma decisões com base em informações limitadas e percepções subjetivas, o que gera insegurança e o risco de pagar mais do que o necessário.

<div align="center">
 <sub>Figura 5 - Representação da persona: João Ribeiro</sub><br><br>
 <img src="../assets/persona_joao.png" alt="Persona"><br>
 <sup>Fonte: Elaborado pelos autores (2025</sup>
</div>



Atualmente, ele depende de relatórios internos e informações fragmentadas, aumentando o risco de fechar contratos por valores excessivos, especialmente em períodos de alta demanda.

João acredita que uma solução preditiva pode transformar as negociações da Atvos, fortalecendo sua posição frente às transportadoras. No entanto, ele também reconhece que o uso inadequado de dados ou previsões otimistas pode gerar falsas expectativas e comprometer os resultados.




#### **Persona 2 – Carla Menezes – Analista de Custos da Atvos**

Carla é responsável por monitorar os custos operacionais, incluindo o transporte de insumos. Ela consolida informações de diferentes setores e planilhas, o que consome tempo e aumenta o risco de erros. As projeções de frete dependem de cálculos manuais e dados passados, que nem sempre refletem a realidade do mercado, dificultando o planejamento financeiro.

<div align="center">
 <sub>Figura 6 - Representação da persona: Carla Menezes</sub><br><br>
 <img src="../assets/persona_carla.png" alt="Persona"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>



Atualmente, Carla baseia suas decisões em históricos de contratos e informações da equipe de transporte, que nem sempre refletem as rápidas mudanças do mercado. Durante períodos de alta concorrência, a dificuldade de argumentar contra preços inflacionados aumenta.

Carla acredita que a aplicação trará maior embasamento para as negociações, facilitando a defesa de preços justos. No entanto, ela também entende que depender exclusivamente de previsões sem considerar fatores externos pode ser arriscado, exigindo uma análise crítica contínua.



#### **Persona 3 – Roberto Lima – Coordenador de Transportes Terceirizados**

Roberto tem 15 anos de experiência no setor de transporte de cargas e coordena uma transportadora que presta serviços para diversas empresas, incluindo a Atvos. Ele é o elo entre motoristas e clientes, negociando prazos e preços. O cenário atual é favorável para ele em períodos de alta demanda, mas a instabilidade dificulta a manutenção de contratos fixos e gera tensão nas negociações.

<div align="center">
 <sub>Figura 7 - Representação da persona: Roberto Lima</sub><br><br>
 <img src="../assets/persona_roberto.png" alt="Persona"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>



Atualmente, Roberto enfrenta um cenário onde a alta demanda por transporte, especialmente durante a safra, eleva os valores do frete. A competição com a Atvos e produtores de milho e soja aumenta seu poder de barganha, mas a instabilidade dificulta a manutenção de contratos longos e estáveis.

Roberto acredita que mudanças que tragam mais transparência e equilíbrio na disputa por transporte podem afetar sua margem de negociação, reduzindo a flexibilidade que ele utiliza para maximizar ganhos. Ao mesmo tempo, ele reconhece que um mercado mais estável poderia diminuir a incerteza, embora não esteja certo se estaria disposto a abrir mão do cenário atual.

Essas três personas representam diferentes perspectivas sobre o mesmo problema: João e Carla, na Atvos, sentem o impacto da imprevisibilidade do frete nos custos e na operação, enquanto Roberto, como representante da transportadora, se beneficia dessa instabilidade, mas enfrenta desafios na previsibilidade e estabilidade dos contratos. A implementação do modelo preditivo afetará cada um de forma distinta, trazendo controle e previsibilidade para alguns, enquanto diminuirá a flexibilidade e as oportunidades de lucro para outros.veis

#### 4.1.7. Jornadas do Usuário
A jornada do usuário (ou user journey) é o caminho que uma pessoa percorre ao interagir com um produto, serviço ou sistema para alcançar um objetivo específico. Ela descreve as etapas, emoções, dificuldades e pontos de contato que o usuário enfrenta do início ao fim da experiência[18].

A seguir, apresentamos a jornada do usuário antes da implementação do nosso modelo preditivo, mostrando como é o caminho percorrido atualmente.

<div align="center">
 <sub>Figura 8 - Jornada do Usuário 1</sub><br><br>
 <img src="https://res.cloudinary.com/dhlzexsce/image/upload/v1756497571/antesjornada_udlidq.jpg" alt="Jornada do Usuário" border="0"><br>
 <sup>Fonte: Autoral, 2025</sup>
</div>

A imagem a seguir representa a jornada do usuário depois da implementação do nosso modelo preditivo, mostrando como é o caminho percorrido após a implementação das melhorias demandadas.

<div align="center">
 <sub>Figura 9 - Jornada do Usuário 2</sub><br><br>
 <img src="https://res.cloudinary.com/dhlzexsce/image/upload/v1756405841/depois_qpwtv4.jpg" alt="Persona"><br>
 <sup>Fonte: Autoral, 2025</sup>
</div>

Em conclusão, na primeira imagem, foram destacados os problemas e empecilhos que o usuário encontrava pré-desenvolvimento do modelo preditivo. Já na segunda imagem, o pós-solução foi apresentado, destacando como o modelo é eficaz para minimizar as dificuldades que antes existiam.

#### 4.1.8 Política de Privacidade
A Política de Privacidade é um documento essencial para garantir a transparência e a segurança no tratamento de dados. Por meio dela, informamos como coletamos, utilizamos, armazenamos e protegemos as informações de nossos usuários, assegurando que seus dados sejam tratados de forma responsável e em conformidade com as leis de proteção de dados aplicáveis [5].

**Projeto:** Lógica para Predição com Inteligência Artificial Aplicada à Otimização de Custos Logísticos – Parceria ATVOS

##### 1. Informações Gerais
Esta Política de Privacidade informa como o projeto **Lógica para Predição com Inteligência Artificial Aplicada à Otimização de Custos Logísticos**, desenvolvido pelo grupo **Ativados** em parceria com a **ATVOS**, trata os dados pessoais e sensíveis coletados durante o uso e desenvolvimento da solução.  
O tratamento de dados está em conformidade com a Lei nº 13.709/2018 – **Lei Geral de Proteção de Dados Pessoais (LGPD)**.

##### 2. Dados Coletados
**Dados fornecidos diretamente:**  
- Nome e contato de empresas de transporte e prestadores de serviço;  
- Informações contratuais e comerciais necessárias para análise.  

**Dados coletados automaticamente:**  
- Endereço IP, registros de acesso, tipo e versão do navegador (quando aplicável).  

**Dados sensíveis:**  
- Dados comerciais estratégicos, como valores de frete, rotas e negociações.

##### 3. Finalidade do Tratamento
- Treinamento e validação de modelos de inteligência artificial para previsão de custos logísticos;  
- Análises estatísticas e geração de relatórios para apoio à tomada de decisão;  
- Otimização de processos internos visando redução de custos e melhoria de eficiência;  
- Cumprimento de obrigações legais e contratuais da parceria.

##### 4. Armazenamento e Retenção
**Local:** Servidores protegidos em nuvem e/ou dispositivos institucionais controlados pela equipe do projeto.  
**Prazo:** 12 meses, com posterior exclusão segura dos dados.

##### 5. Compartilhamento de Dados
- Equipe técnica do projeto e supervisores acadêmicos;  
- Representantes autorizados da ATVOS;  
- Fornecedores de tecnologia contratados exclusivamente para execução das análises, mediante contrato de confidencialidade.  

**Não haverá comercialização ou divulgação de dados a terceiros não autorizados.**

##### 6. Segurança dos Dados
- Criptografia de dados em trânsito e em repouso;  
- Controle de acesso restrito a pessoas autorizadas;  
- Monitoramento e registro de acessos;  
- Procedimentos de backup e recuperação de dados.

##### 7. Direitos dos Titulares
Os titulares podem solicitar:  
- Acesso aos dados;  
- Correção ou atualização;  
- Exclusão ou anonimização;  
- Revogação do consentimento, quando aplicável.
 
Solicitações devem ser feitas para: **francisco.atendimento@inteli.edu.br**

##### 8. Encarregado de Dados (DPO)
- **Nome:** Francisco de Souza Santana  
- **E-mail:** francisco.atendimento@inteli.edu.br

### 4.2. Compreensão dos Dados

#### 4.2.1. Exploração de dados

**Ações realizadas na exploração**

  Inicialmente foi feita a identificação de colunas numéricas ou categóricas. Para isso, na etapa de identificação de colunas criamos duas variáveis: 
  - "colunas_numer" que seleciona todas as colunas que possuem valores dos seguintes tipos de dados: "int64" (números inteiros) e "float64" (números que possuem casas decimais), ou seja, essa variável seleciona todas as colunas numéricas.

  - "colunas_categ" que seleciona todas as colunas que possuem valores dos seguintes tipos de dados: "object" (texto de qualquer tipo) e "category" (valores repetidos com número limitado e fixos), ou seja, essa variável seleciona todas as colunas que têm strings e categorias de objetos.

 
  Após isso, foi feita a estatística descritiva básica dos dados. Primeiro criamos uma lista (colunas_analise) na qual informamos quais colunas queríamos que fossem analisadas. Em seguida, criamos duas funções:
    
  - "estatisticas_numericas" explorando as colunas numéricas e informando estatísticas como: valores nulos, média, mínimo e desvio-padrão.
    
  - "estatisticas_categoricas" explorando as colunas categóricas e informando estatísticas como: moda, número de entradas, valores nulos e valores únicos.


  Para um melhor entendimento sobre a relação entre as variáveis e interpretação das informações, foram desenvolvidos **gráficos**. Essa visualização facilita a comparação entre diferentes grupos de dados, seus padrões, tendências, anomalias e possibilita a detecção rápida de aspectos como crescimento ou declínio ao longo do tempo. Assim, ao transformar números em representações visuais, os gráficos convertem dados brutos em informações estratégicas, apoiando uma tomada de decisão mais precisa e embasada.

  **_GRÁFICO 1:_**
  Inicialmente decidimos mapear os principais fornecedores de calcário para a UNIDADE UCP que fica em Mirante do Paranapanema - São Paulo e pode possibilitar uma mudança de fornecedor considerando os fretes de retorno do porto de Santos que levam os grãos para a exportação (figura 10).

  <div align="center">
 <sub>Figura 10 - Gráfico 1</sub><br><br>
 <img src="../assets/grafico1.png" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>

  O fornecedor 2000207.0 aparece 1249 vezes, muito mais que o segundo lugar que aparece com 506, mas o frete médio dele (R$ 3.357,17) é menor do que o do segundo fornecedor (R$ 3.704,98). Isso pode significar que a usina prefere contratar o fornecedor 2000207.0 justamente porque ele oferece um frete mais barato, além de estar disponível com mais frequência. Já o fornecedor 2001448.0 é menos contratado, mas cobra um frete médio maior.Esse tipo de análise mostra bem a relação entre custo médio e frequência de contratação. 

  Além disso, acaba sendo um dado interessante para entender qual o valor médio dos fretes cobrados pelos dois maiores fornecedores de calcário para a unidade de UCP, usina próxima de Santos, que compete com os fretes das sagras de grãos, possibilitando assim uma melhor análise de ofertas e fretes de retorno.
    
  **_GRÁFICO 2:_**
  Após o primeiro contato com a base de dados, decidimos que além de mapear os principais fornecedores de calcário de uma das usinas mais estratégicas da ATVOS, também optamos por analisar os materiais transportados e a média dos seus respectivos preços por mês (figura 11). Com essa métrica, poderíamos ter uma noção melhor de quais materiais são mais visados, para posteriormente identificarmos quais rotas são as principais para cada tipo de material e também se há algum tipo de precificação inflacionada em cima de algum componente.

  
  
  <div align="center">
 <sub>Figura 11 - Gráfico 2</sub><br><br>
 <img src="../assets/grafico2.png" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>

  É perceptível que o gesso é o material que possui uma média maior de valor dos transportes. Isso significa que o transporte desse material possui um valor mais alto em relação aos outros, mas não necessariamente que há um volume maior de material transportado.

  Tendo isso em vista, a noção da média desses materiais pode facilitar o direcionamento de análises futuras com relação a identificação de interferências externas como sazonalidades ou até mesmo preços indevidamente inflacionados por parte dos fornecedores, a fim de otimizar ao máximo a cotação de novos serviços.
    
  **_GRÁFICO 3:_**
  Sabendo que os materiais possuem variações consideráveis em suas médias de preço/mês, um outro mapeamento que foi julgado como necessário foi a média do volume transportado por mês separados por materiais (figura 12). Ao identificar essas métricas, podemos calcular a média mensal de volume(em toneladas na planilha) e quanto que cada unidade desse volume está custando por mês para a ATVOS. 
  
  <div align="center">
 <sub>Figura 12 - Gráfico 3</sub><br><br>
 <img src="../assets/grafico3.png" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>

  Ao analisar a distribuição de cada material, podemos concluir que há uma certa estabilidade quando se trata da média por cada tipo de insumo. Isto é, não há uma variação tão significativa quando não é afetado pela sazonalidade diretamente. 


#### 4.2.2. Pré-processamento dos dados

O pré-processamento de dados é uma etapa crucial em qualquer análise ou modelagem, pois garante que os dados estejam limpos, consistentes e estruturados antes de serem utilizados pelo modelo. Nesse contexto, ações como remoção de valores ausentes, seleção de variáveis relevantes e cópia segura do dataset evitam distorções nos resultados e melhoram a robustez e a precisão do modelo de clusterização.  Além disso, o pré-processamento facilita a interpretação dos resultados, permitindo que cada faixa de preço identificada represente de forma confiável padrões reais presentes nos dados.

Primeiramente foi feito o _tratamento de valores ausentes_, essa parte do processo é fundamental pois valores ausentes podem comprometer a qualidade do modelo, gerar viés ou até impedir que algoritmos funcionem corretamente, já que muitos modelos não conseguem lidar com dados nulos. 
Começou criando uma cópia do DataFrame com colunas relevantes:  `['UNIDADE', 'Volume graneis solidos', 'Mês', 'Valor CT-e', 'Fornecedor', 'granel/lotação', 'MODAL AJUSTADO']` e fazendo a remoção dos registros com valores nulos nessas colunas utilizando `dropna(inplace=True)`.

Posteriormente, foi feita a _correção de inconsistências_, como dados incorretos, duplicados ou fora do padrão que também podem comprometer seriamente a precisão e a coerencia de um modelo. Para isso foi feita: 

- Padronização de nomes de colunas, removendo espaços extras; 
- Padronização de strings categóricas, removendo espaços e conversão para minúsculas (exceto `Fornecedor`); 
- Remoção as duplicadas, pelo `drop_duplicates()`; 
- Validação de domínio com a exclusão de registros com valores inválidos em `['granel/lotação', 'MODAL AJUSTADO']` com base na listas de valores permitidos; 
- Correção de tipo numérico convertendo a coluna `Volume graneis solidos` para numérico e removendo registros inválidos ou zerados.
- Remoção de outliers: Utilizou-se o método do **Intervalo Interquartil (IQR)** para detecção de outliers nas colunas:  
    - **Volume graneis solidos**  
    - **Valor CT-e**  
  - Valores fora do intervalo `[Q1 - 1.5*IQR, Q3 + 1.5*IQR]` foram eliminados.

As ações de transformação também são fundamentais no pré-processamento de dados, complementando a remoção de valores nulos e a correção de inconsistências. Transformações envolvem etapas como normalização, padronização, codificação de variáveis categóricas, criação de novas features e ajuste de escalas, que permitem ao modelo interpretar os dados de forma mais eficiente. Muitos algoritmos de machine learning, especialmente de clustering e métodos baseados em distância, são sensíveis à escala das variáveis. Por isso, aplicar técnicas como StandardScaler ou MinMaxScaler evita que atributos com magnitudes maiores dominem o processo de aprendizado. Além disso, transformações garantem que variáveis heterogêneas fiquem em um formato compatível e comparável, aumentando a estabilidade, a performance e a capacidade de generalização do modelo. Assim foi implementada a:

- **Codificação de variáveis categóricas:**  
  - Coluna **Mês** transformada via **One-Hot Encoding** usando `pd.get_dummies()`.  
  - Demais colunas categóricas codificadas com **LabelEncoder**.

- **Normalização das variáveis numéricas:**  
  - Colunas numéricas contínuas foram escaladas para o intervalo `[0, 1]` utilizando **MinMaxScaler**.



#### 4.2.3. Hipóteses

Escrever sobre as hipóteses em um projeto de análise de dados e modelagem é extremamente importante, pois define claramente as premissas e expectativas que guiarão todo o processo. Assim, essa define as premissas e expectativas, e garante que métodos e métricas escolhidos estejam alinhados aos objetivos do estudo.

Sobre o projeto em questão, a formação do preço do frete rodoviário depende de um conjunto de variáveis operacionais e de mercado que influenciam diretamente a negociação entre embarcadores e transportadores. Fatores como a disponibilidade de caminhões em períodos de alta demanda, os custos variáveis (combustível, pedágios e manutenção), a distância entre origem e destino e o volume transportado impactam tanto na elasticidade de preços quanto na eficiência logística. Diante disso, as hipóteses a seguir buscam explorar como cada uma dessas variáveis se relaciona com a variação do frete unitário, permitindo identificar padrões de comportamento e fornecer subsídios para análises de otimização de custos e estratégias de negociação.

**Hipótese 1: O custo do frete varia de acordo com a usina de destino.**

A distância entre fornecedores e usinas influencia diretamente o valor do frete, já que custos variáveis como combustível, pedágios e manutenção do veículo, somados à margem de remuneração do transportador autônomo, compõem a formação do preço e impactam as negociações. Para uma análise mais precisa, seria necessário calcular o custo de transporte de cada material para cada usina. Essa abordagem permitiria mensurar de forma detalhada os gastos logísticos e levantar possíveis pautas de mudança de fornecedores, priorizando alternativas mais próximas e, potencialmente, mais econômicas.

O gráfico abaixo ilustra o estudo dessa hipótese:

  
  <div align="center">
 <sub>Figura 13 - Gráfico Hipótese 1</sub><br><br>
 <img src="../assets/media_unidade.png" alt="Hipótese"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>


A análise da média anualizada de frete por produto e unidade em 2023-2024 confirma parcialmente a hipótese. Observa-se que o calcário apresenta grande variação de custos entre as usinas, com destaque para UCR e UAT, onde o frete é significativamente mais elevado em comparação às demais. Já o gesso e o fertilizante apresentam valores mais homogêneos, mas ainda assim algumas unidades, como a USL para gesso e fertilizante, registram médias mais altas. Isso demonstra que o destino da usina exerce influência direta no custo do frete, principalmente no caso do calcário, onde as diferenças entre unidades são mais acentuadas. A partir disso podemos levantar muitas outras hipóteses sobre qual o motivo dessa diferença de custo para cada usina, seja ela a distância ou até mesmo demanda na região.

**Hipótese 2: A sazonalidade agrícola impacta significativamente o preço do frete.**

O dataset contém as datas de emissão do CTE e valor do frete unitário, tanto de 2022 quanto 2023. Isso permite analisar uma média do foi gasto mensalmente com cada granel, e cruzar com os períodos de safra de soja (março a maio) e milho safrinha (junho a agosto). Durante a safra, a demanda por caminhões cresce fortemente para atender às exportações, especialmente nos corredores para Santos e Paranaguá.  Esse aumento de concorrência pela mesma frota reduz a disponibilidade de veículos para cargas de corretivos (gesso e calcário), impactando a elasticidade de negociação e resultando em elevação dos preços médios praticados.

Primeiramente, foi desenvolvido o gráfico referente ao ano de 2022:

 

  <div align="center">
 <sub>Figura 14 - Gráfico Hipótese 2</sub><br><br>
 <img src="../assets/cte_2022.png" alt="Hipótese"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>


Após isso, o gráfico referente ao ano de 2023:

  

<div align="center">
 <sub>Figura 15 - Gráfico Hipótese 2</sub><br><br>
 <img src="../assets/cte_2023.png" alt="Hipótese"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>

<br>
<br>
Segue abaixo um gráfico de fonte da Atvos que traz as temporadas de exportação:

<br>
  

<div align="center">
 <sub>Figura 15 - Gráfico Hipótese 2</sub><br><br>
 <img src="../assets/exportacao.png" alt="Hipótese"><br>
 <sup>Fonte: Atvos (2025)</sup>
</div>

<br><br>
Assim, percebemos que os meses seguidos à colheita do milho e da soja coincidem com as altas do preço do frete o impacto, comprovando que a sazonalidade da demanda sobre os preços. Diante disso, avaliar a tendência de variação ao longo do tempo e projetar cenários futuros para a negociação de fretes de corretivos (como gesso e calcário) torna-se uma medida estratégica e realista.


**Hipótese 3: O volume transportado apresenta variações mensais significativas ao longo do período analisado.**

A hipótese considera que o volume mensal transportado (em toneladas) apresenta variações que afetam diretamente o valor do frete. Dessa forma, analisar a correlação entre o volume transportado e o preço do frete pode evidenciar se existe elasticidade significativa nesse relacionamento, indicando se maiores volumes geram proporcionalidade no custo ou se há ganhos de escala no transporte.
<br><br>
Primeiramente, foi desenvolvido o gráfico referente ao ano de 2022:
<br><br>
  

  <div align="center">
 <sub>Figura 16 - Gráfico Hipótese 3</sub><br><br>
 <img src="../assets/volume_2022.png" alt="Hipótese"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>

<br><br>
Após isso, o gráfico referente ao ano de 2023:
<br><br>

  <div align="center">
 <sub>Figura 16 - Gráfico Hipótese 3</sub><br><br>
 <img src="../assets/volume_2023.png" alt="Hipótese"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>


Observa-se que o volume apresenta seu ponto mais baixo em dezembro, possivelmente influenciado pela redução das atividades logísticas e produtivas típica do final de ano. Em contrapartida, o maior pico ocorre em maio, o que pode estar relacionado a períodos de maior demanda, como o escoamento de safras ou intensificação de processos industriais. 

Apesar desses extremos, os demais meses demonstram uma relativa estabilidade nos volumes médios, que variam em torno de 39.000 a 41.000, sugerindo que, fora dos efeitos sazonais, há uma constância no comportamento do transporte de granéis sólidos. Esse padrão reforça a importância de considerar fatores externos — como ciclos agrícolas, períodos de colheita e sazonalidade do mercado — para explicar as oscilações observadas. Assim, o gráfico confirma que o volume de granéis sólidos não é uniforme ao longo do ano, sendo influenciado por elementos sazonais que impactam diretamente a movimentação logística.

**Análise detalhada das hipóteses:**
Adicionalmente, ao analisar detalhadamente as duas hipóteses juntas, observando as variáveis volume e preço do frete, e as suas variações com relação ao tempo, notou-se que havia uma correlação entre elas se tratando de sazonalidade. Utilizando como referência a média do volume (em toneladas, de acordo com a base) transportado por mês nos anos de 2022 e 2023, é perceptível uma semelhança na quantidade de material transportado nos mesmos períodos em ambos os anos. Porém, o custo médio do frete teve uma mudança significativa exatamente nos períodos da safra mencionados pelo parceiro, que relacionando com a notícia do Conab na qual a safra de 2022/2023 alcançou recorde de 322,75 milhões de toneladas de grãos, comprovando a hipótese de que a sazonalidade afeta diretamente no valores dos transportes.

 <div align="center">
 <sub>Figura 17 - Gráfico Hipótese 3</sub><br><br>
 <img src="../assets/analise_geral.png" alt="Hipótese"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>

A análise evidencia que o preço do frete rodoviário resulta da interação entre diferentes variáveis que impactam de forma direta a elasticidade de preços e a eficiência logística. Observou-se que o calcário apresenta maior variação de custos conforme a unidade de destino, que os períodos de safra de milho e soja elevam os valores médios devido à alta demanda por transporte e que o volume movimentado, apesar de relativamente estável, sofre oscilações em meses específicos. Esses achados reforçam a necessidade de estratégias integradas de gestão de modo a otimizar custos logísticos e ampliar a competitividade da operação.

### 4.3. Preparação dos Dados e Modelagem

Nesta seção, será apresentado o processo de preparação dos dados para a construção do nosso modelo supervisionado. O primeiro passo consiste na escolha das features e suas justificativas, seguido pelo desenvolvimento do primeiro modelo candidato para o problema. E a partir disso, realizar uma discussão sobre os resultados do modelo e uma comparação com todos os modelos desenvolvidos, até a escolha do melhor candidato.

**4.3.1 Justificativa das features**

Em modelos de machine learning, as features são as colunas de dados (variáveis) que alimentam o modelo para que ele possa ser treinado para fazer determinada previsão. Elas possuem um papel crucial na capacidade do modelo de identificar padrões de maneira correta, e a seleção cuidadosa dessas features impacta diretamente na qualidade dos resultados que serão gerados. Features mal escolhidas podem causar ruídos ou overfitting nas análises realizadas As features escolhidas nos auxiliaram na escolha dos algoritmos usados. Elas foram selecionadas buscando entender todos os fatores, sejam internos ou externos, que podem influenciar no valor do frete.

A partir de uma análise das colunas disponíveis, foram selecionadas as features para o desenvolvimento da modelagem, levando em consideração o impacto que esses dados podem ter no preço do frete. Sendo assim, a seguir estão as justificativas das escolhas de cada uma dessas features.

`Volume graneis solidos`: O volume de insumos transportados, especificamente gesso e calcário, é uma variável central para o custo do frete, pois influencia tanto o preço negociado quanto a logística disponível. Quando o volume de insumos transportados é maior, a tendência é que a negociação para o valor do frete seja mais vantajosa para o cliente, uma vez que o custo por tonelada ou por metro cúbico pode reduzir, justamente por conta do alto volume transportado, que compensa essa redução. Geralmente as transportadoras preferem carregar cargas completas, pois evitam rotas fracionadas,o que melhora muito a logística. Portanto, com uma logística melhor, os transportadores também podem oferecer um valor mais baixo para os clientes. Com isso, quando o volume transportado é menor, existe uma grande ineficiência logística, o que acaba encarecendo o custo por tonelada.

O gráfico abaixo mostra a relaçao entre volume e preço do CT-e. Enquanto a distância tem uma relação mais previsível (custo total e custo por km), o volume transportado tem um comportamento não linear: pequenos volumes são caros por tonelada, volumes médios podem ser mais eficientes, mas só em volumes muito altos o custo unitário volta a cair de forma significativa.



 <div align="center">
 <sub>Figura 18 - Variaveis </sub><br><br>
 <img src="../assets/graficovolume.jpeg" alt="grafico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>

  
`Mês`: Foi feita uma engenharia de features para extrair o mês da feature `Data da Emissão`. Essa data em que o transporte é realizado também tem grande influência no valor do frete, porque o mercado de transporte rodoviário funciona de forma muito dinâmica e sensível a períodos de maior ou menor demanda. Os fretes de insumos competem diretamente com o transporte de safras agrícolas (soja, milho, cana, etc.). Nos picos de colheita, a demanda por caminhões aumenta muito, e com isso, o preço do frete aumenta. Em períodos fora desse pico, o frete tende a cair, já que há mais disponibilidade de frota. Além disso, o planejamento do transporte com antecedência, também barateia o custo, pois o transportador tem mais tempo para organizar sua frota. A demanda urgente de frete exige disponibilidade imediata do transportador, o que encarece o custo.

O gráfico abaixo indica que o custo médio do frete varia ao longo do ano, mostrando períodos de maior pressão nos preços e períodos de menor custo (como em dezembro – fevereiro). Essa variação está associada a fatores sazonais como disponibilidade de frota, dinâmica regional de transporte e principalmente influência das safras agrícolas.


 <div align="center">
 <sub>Figura 19 - Variaveis </sub><br><br>
 <img src="../assets/graficomes.jpeg" alt="grafico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>

`Unidade`: A distância e o destino do transporte das exportações são fatores determinantes no valor do frete, tanto pelo custo direto quanto pela dinâmica do mercado de transportes. Normalmente quanto maior a distância, maior o valor total do frete. Mas o custo por quilômetro não costuma crescer de forma linear: em rotas mais longas, o valor por quilômetro tende a ser menor, devido à economia de escala na viagem. Isso acontece pois há custos que independem da distância (carga/descarga, documentação, pedágio fixo, tempo de espera, desgaste inicial, etc.). Portanto, conforme maior é a distância percorrida, o custo de frete evidentemente aumenta em valor, porém ao mesmo tempo diminui proporcionalmente por quilometragem percorrida.

O gráfico abaixo mostra que os valores médios de frete variam de acordo com as unidades, sendo que UCR e UAT apresentam os maiores custos, enquanto UCP e URC estão entre os menores. Isso mostra que fatores regionais, de distância e de mercado de transporte impactam diretamente nos custos de cada unidade.


 <div align="center">
 <sub>Figura 20 - Variaveis </sub><br><br>
 <img src="../assets/graficounidade.jpeg" alt="grafico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>

Com a mesma justificativa foi feita uma engenharia de feature para criar a feature `Distância KM` sendo essa uma feature que combina a unidade, cidade de origem e produto, assim ela representa a distância de um produto até uma usina.

`Modal ajustado`: O tipo de insumo (calcário, gesso, fertilizante) influencia bastante no valor do frete, porque cada produto tem características físicas e logísticas diferentes. O calcário tem uma densidade muito alta, o que barateia o custo de frete, já que ocupa muito bem a capacidade de peso do veículo, evitando eventuais sobras de peso ou espaço. Já o gesso tem uma densidade muito menor que o calcário, portanto, o volume de gesso pode preencher todo espaço do veículo antes de atingir o limite de peso, o que encarece o custo de frete, além da maior demora de carga e descarga do veículo. O fertilizante tem uma demanda muito grande de cuidado logístico, com requerimento de controle de umidade. Com isso, o custo de frete do fertilizante se torna maior em relação ao calcário e gesso.

O gráfico abaixo mostra que o frete médio do gesso é significativamente mais alto do que o do calcário, confirmando que as características físicas de cada insumo influenciam diretamente o custo logístico. Enquanto o calcário, por ser mais denso, permite maior aproveitamento da capacidade do caminhão, o gesso encarece o transporte por ocupar maior espaço antes de atingir o limite de peso.

<div align="center">
 <sub>Figura 21 - Variaveis </sub><br><br>
 <img src="../assets/graficomodal.jpeg" alt="grafico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>


Além das features escolhidas, também há aquelas que não foram selecionadas, e suas exclusões foram analisadas com base no impacto insignificante na detecção de anomalias ou por redundância em relação a outras variáveis. Por exemplo, as features relacionadas à localização, como "cidade_de_origem", "cidade_de_destino", "Fornecedores", entre outras, não foram consideradas essenciais, pois a análise já estaria incluida na Distância KM e em Unidade.

Portanto, as justificativas apresentadas evidenciam a importância dessas features na modelagem, destacando como elas podem influenciar no preço dos fretes. Assim, com essa seleção, o processo de análise de dados torna-se mais centrado e objetivo, garantindo menor tempo de processamento da análise.


**4.3.2 Modelagem do Problema**

  No contexto de aprendizado de máquina, após um dataset passar por processos entendimento dos dados, pré-processamento e engenharia de feature, é necessário aplicar lógicas e algoritmos sobre os dados, a fim de evidenciar relações entre as variáveis e identificar padrões entre os registros.

  No presente projeto de aprendizado de máquina supervisionado, ou seja, que tem dados dados de entrada e dados de saido, dados rotulados, será utilizado o modelo de regressão que tem como objetivo prever valores numéricos contínuos a partir das variáveis de entrada, identificando a relação entre elas para estimar resultados futuros ou desconhecidos.

  Com isso, busca-se a aplicação do modelo para prever o valor do frete Inbound, utilizando como variáveis independentes as features apresentadas anteriormente, de forma a fornecer estimativas precisas, apoiar a tomada de decisão e identificar possíveis padrões ou fatores que influenciam o custo do frete.

**4.3.3 Primeiro modelo candidato para o problema**

Como primeiros modelos candidatos para o problema, foram escolhidos algoritmos de Gradient Boosting e XGBoost, sendo este último uma versão mais avançada e otimizada do primeiro. 

**Gradient Boosting:**

Com base nas features, decidimos usar o **Gradient Boosting:** como primeiro candidato devido à sua combinação de alta performance preditiva e flexibilidade para lidar com a complexidade dos dados logísticos. O algoritmo captura com eficiência as relações não lineares e as interações entre as variáveis, além de lidar bem com dados mistos (categóricos e numéricos). Adicionalmente, o modelo é robusto contra o overfitting, garantindo previsões mais confiáveis, e permite extrair a importância de cada feature, o que é crucial para gerar insights de negócio e apoiar a tomada de decisão estratégica.

Esse algoritmo de aprendizado de máquina constrói modelos de forma sequencial, combinando várias árvores de decisão fracas para aumentar a precisão, isso significa dizer o seguinte: em vez de tentar criar um modelo perfeito de uma só vez, ele faz várias tentativas pequenas e simples (as “árvores de decisão fracas”), cada uma aprendendo a corrigir os erros da anterior. Ou seja, ele vai passo a passo: a primeira árvore faz uma previsão, a segunda olha onde a primeira errou e tenta melhorar, a terceira corrige os erros da segunda, e assim por diante. No final, somando todas essas árvores, o modelo fica muito mais preciso do que qualquer árvore isolada.

Matematicamente, começamos com uma previsão inicial 𝐹0(𝑥), que pode ser a média dos valores que queremos prever. Depois, a cada iteração (ciclo) 𝑚, nós calculamos os resíduos, que são como uma lista dos erros do modelo anterior, mostrando em quais pontos ele não conseguiu prever bem.:

$$
r_{im} = - \frac{\partial L(y_i, F(x_i))}{\partial F(x_i)}
$$
​
onde:

  𝑟𝑖𝑚 → é o resíduo do exemplo 𝑖 na iteração  𝑚. Representa o quanto o modelo atual ainda está errando naquele ponto específico.

  𝑦𝑖 → é o valor real (a resposta verdadeira) do exemplo 𝑖

  𝐹(𝑥𝑖)→ é a previsão do modelo para a entrada  𝑥𝑖. No início, pode ser uma aproximação simples (como a média), mas vai sendo refinada a cada iteração.

  L(yi​,F(xi)) → é a função de perda, que mede o erro entre o valor real 𝑦𝑖 e a previsão 𝐹(𝑥𝑖). Um exemplos comum seria o erro quadrático médio (MSE).

  ∂ → está ali para representar que é uma derivada da perda em relação à previsão do modelo. Em outras palavras, mostra a direção em que o modelo precisa se ajustar para reduzir o erro.

  O sinal negativo (–) → indica que usamos o gradiente descendente, ou seja, caminhamos na direção que diminui a perda, não na que aumenta.

 
Treinamos então uma nova árvore ℎ𝑚(𝑥) para prever esses resíduos, e atualizamos o modelo somando a contribuição da nova árvore ponderada por um fator de aprendizado 𝜈, que controla o tamanho do passo que o modelo dá a cada atualização.:


$$
F_m(x) = F_{m-1}(x) + \nu \cdot h_m(x)
$$


 Assim, cada árvore subsequente corrige os erros das anteriores, e a soma de todas resulta em um modelo final muito mais preciso, seguindo o mesmo raciocínio de “tentar, corrigir e melhorar passo a passo”. O figura abaixo ilustra esse comportamento:



<div align="center">
 <sub>Figura 22 - Modelo de funcionamento do algoritmo </sub><br><br>
 <img src="../assets/gradient_boosting.png" alt="modelo gb"><br>
 <sup>Fonte: IBM , 2025</sup>
</div>

**Como foi aplicado?**


Primeiramente foi feita a importação das bibliotecas do sklearn e posteriormente a preparação das variaveis. 

```python
from sklearn import datasets, ensemble
from sklearn.model_selection import train_test_split
from sklearn.inspection import permutation_importance
from sklearn.compose import ColumnTransformer
from sklearn.metrics import mean_squared_error
from sklearn.metrics import mean_absolute_error
from sklearn.metrics import r2_score
from sklearn.metrics import root_mean_squared_error
from sklearn.model_selection import train_test_split
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.utils.fixes import parse_version
from sklearn.preprocessing import StandardScaler, RobustScaler
from sklearn.model_selection import GridSearchCV
from sklearn.ensemble import GradientBoostingRegressor
```

Inicialmente, foram selecionadas as variáveis que iniciavam com "Rotas_" para testar a construção de modelos que utilizassem essa como feature, além da criação de um dicionário que organiza as informações por usina. 

```python
rotas = [col for col in df_tratado.columns if col.startswith('Rota_')]
dados_usinas = {}
```

O código a seguir é importante porque faz uma análise de correlação realizada apenas sobre variáveis numéricas, prevenindo erros de execução que ocorreriam caso colunas categóricas fossem incluídas. Além disso, ao verificar se a coluna alvo "Valor CT-e" está presente e em formato numérico, o código assegura que a análise estatística seja válida e interpretável, permitindo identificar de forma consistente quais variáveis têm maior associação com o preço do frete. Dessa forma, o filtro melhora a confiabilidade e a clareza dos resultados, evitando ruídos de colunas não aplicáveis e mantendo o foco na relação entre as features relevantes e a variável de interesse.

```python
# Filtra apenas colunas numéricas para correlação
num_cols = df_gb.select_dtypes(include=['number']).columns
if "Valor CT-e" in num_cols:
    print(df_gb[num_cols].corr()["Valor CT-e"])

    # Correlação individual de cada rota com Valor CT-e
    for rota in rotas:
        if rota in df_gb.columns: 
            corr = df_gb[[rota, "Valor CT-e"]].corr()["Valor CT-e"][rota]
            print(f"Correlação com Valor CT-e: {corr:.3f}")

    # Correlação conjunta das rotas com Valor CT-e
    if len(rotas) > 0:
    # Rota mais ativa
        df_gb['Rota_ativa'] = df_gb[rotas].idxmax(axis=1)
        
        # Transformar rota categórica em número
        df_gb['Rota_ativa_num'] = df_gb['Rota_ativa'].astype('category').cat.codes
        
        # Correlação com Valor CT-e
        corr_rotas = df_gb[['Rota_ativa_num', 'Valor CT-e']].corr()["Valor CT-e"]['Rota_ativa_num']
        print(f"Correlação das rotas (como conjunto) com Valor CT-e: {corr_rotas:.3f}")

else:
    print("Coluna 'Valor CT-e' não é numérica ou não existe.")
```


Esses estudos das correlações das variáveis com o Valor CT-e feitos no bloco anterior foram muito importantes para identificar quais dessas seriam utilizadas com features estratéficamente. Se mostrou como boa correlação o volume de graneis sólidos e mês. Embora a análise de correlação simples indique que cada coluna de rota (Rota_…) possui associação linear relativamente baixa com a variável alvo (Valor CT-e), a inclusão dessas colunas como features one-hot no modelo Gradient Boosting Regressor leva a um aumento significativo na capacidade explicativa, elevando o R² de 0,70 para 0,93. Este ganho expressivo ocorre porque o Gradient Boosting é capaz de capturar relações não lineares e interações complexas entre as features, algo que não é evidenciado pela correlação linear isolada. Cada rota, representada por uma coluna binária (0/1), fornece informação específica sobre trajetos distintos, permitindo ao modelo ajustar diferentes padrões de variação do preço do frete conforme a combinação de rota, volume de granéis sólidos e mês do transporte. 


Após essa preparação dos dados foi feito o treinamento e validação do modelo de Gradient Boosting por rota. Então, para cada rota presente no dataset, os dados foram filtrados para criar subsets específicos, permitindo treinar um modelo individualmente por rota o que aumenta precisão dos resultados e diminuiu a variabilidade dos preços. 

As variáveis independentes, Volume graneis sólidos, Mês e Rotas(uma engenharia de features da cidade de origem, unidade de destino e produto), foram utilizadas para prever o valor do frete (Valor CT-e) e cada subset foi dividido em conjuntos de treino (70%) e teste (30%).

```python
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.1, random_state=13)
dados_usinas[i] = {
      "X_train": X_train,
      "X_test": X_test,
      "y_train": y_train,
      "y_test": y_test
}
```

**Implementação de Hiperparametros**

Para o treinamento do algoritmo Gradient Boosting, foi utilizada validação de hiperparâmetros por meio de _GridSearchCV_. A seleção dos hiperparâmetros n_estimators, learning_rate, max_depth e min_samples_split para o Gradient Boosting segue recomendações consolidadas na literatura de aprendizado de máquina e na prática de modelagem preditiva[9][10]. 

- n_estimators define o número de árvores no modelo. Um valor maior pode aumentar a capacidade de aprendizado, mas também aumenta o risco de overfitting e o custo computacional. Testar diferentes valores permite encontrar o equilíbrio entre complexidade e desempenho. Foram escolhidos os valores `[100, 200, 500, 1000]`, já que valores baixos (100 e 200) permitem testar modelos simples e rápidos, enquanto valores maiores (500 e 1000) aumentam a capacidade de aprendizado do modelo, ajudando a capturar padrões mais complexos. Essa faixa é comumente usada para equilibrar precisão e custo computacional[10].

- learning_rate controla a contribuição de cada árvore para o modelo final. Taxas menores reduzem o risco de overfitting e permitem que o modelo aprenda gradualmente, tornando as previsões mais estáveis. Testar diferentes valores permite encontrar o equilíbrio entre complexidade e desempenho. Foram escolhidos os valores `[0.01, 0.05, 0.1]`, já que valores menores reduzem o risco de overfitting, tornando o aprendizado mais gradual, enquanto valores maiores aceleram o treino, mas podem aumentar o risco de ajuste excessivo. Testar essa faixa permite identificar a taxa ideal de aprendizado para o conjunto de dados.

- max_depth limita a profundidade das árvores individuais, prevenindo que cada árvore memorize padrões específicos do conjunto de treino e ajudando a melhorar a generalização do modelo. Foram escolhidos os valores `[3, 4, 5]`, já que Profundidades menores previnem overfitting e favorecem generalização, enquanto valores maiores aumentam a complexidade do modelo, permitindo capturar interações mais elaboradas entre variáveis. Essa faixa é padrão em problemas de regressão com Gradient Boosting.

- min_samples_split determina o número mínimo de amostras necessárias para dividir um nó, controlando o crescimento da árvore e evitando divisões em dados muito escassos, o que também contribui para reduzir overfitting. Foram escolhidos os valores `[2, 5, 10]`, já que valores baixos permitem árvores mais detalhadas, mas podem gerar overfitting; valores maiores tornam as árvores mais simples e robustas. Testar essa faixa ajuda a equilibrar complexidade e generalização do modelo.

- min_samples_leaf define o número mínimo de amostras que cada folha da árvore deve conter. Valores menores (ex.: 1) permitem que o modelo se ajuste melhor a variações locais dos dados, aumentando a complexidade do modelo, mas também o risco de overfitting. Valores maiores (ex.: 10) forçam as folhas a representarem grupos maiores de amostras, resultando em árvores mais generalistas e estáveis, reduzindo o risco de ajuste excessivo. Testar a faixa [1, 5, 10] permite equilibrar detalhamento local com generalização.

- subsample controla a fração de amostras utilizadas para treinar cada árvore. Um valor de 1.0 significa que todas as amostras são usadas, enquanto valores menores (ex.: 0.6 ou 0.8) introduzem aleatoriedade no processo, reduzindo a correlação entre as árvores e ajudando a combater o overfitting. Testar [0.6, 0.8, 1.0] permite verificar se a introdução de amostragem parcial melhora a robustez do modelo sem perda significativa de desempenho.

- max_features define quantas features são consideradas em cada divisão. Usar "sqrt" ou "log2" limita o número de variáveis disponíveis, aumentando a diversidade das árvores e reduzindo o risco de overfitting. Já o valor None permite usar todas as features, explorando ao máximo a informação disponível, mas com maior risco de ajuste excessivo. A faixa ["sqrt", "log2", None] garante a comparação entre modelos mais restritivos e modelos mais complexos.

A utilização de GridSearchCV com validação cruzada de 5 folds permite avaliar sistematicamente todas as combinações desses parâmetros, garantindo que o modelo selecionado apresente desempenho robusto e confiável, minimizando a variabilidade e viés do treinamento (Pedregosa et al., 2011). O uso do erro absoluto médio (MAE) como métrica de avaliação foi escolhido por sua interpretação direta em unidades de custo do frete, facilitando a análise do impacto das previsões na operação logística.

O modelo foi treinado com todas as combinações e o melhor resultado selecionado, avaliando-se posteriormente o desempenho nos conjuntos de treino e teste usando o erro quadrático médio (RMSE).

```python
    #define todos os parametros para analisar
    param_grid = {
    "n_estimators": [100, 200, 500, 1000],      
    "learning_rate": [0.01, 0.05, 0.1],          
    "max_depth": [3, 4, 5],                      
    "min_samples_split": [2, 5, 10],             
    "min_samples_leaf": [1, 5, 10],              
    "subsample": [0.6, 0.8, 1.0],                
    "max_features": ["sqrt", "log2", None]       
}

    grid = GridSearchCV(
        GradientBoostingRegressor(), #model oque estamos treinando
        params_grid , #dicionário dos parametros que foram definidos
        cv=5, # testa todas as combinações dos parametros - 5 validações cruzadas
        scoring="neg_mean_absolute_error", #critério para escolher o melhor modelo
        n_jobs=-1 
    )

    #treina o modelo com todas as combinações e usa o melhor modelo segundo MAE
    grid.fit(X_train, y_train.values.ravel()) 

    print("Melhores parâmetros:", grid.best_params_)
    print("Melhor score (MAE):", -grid.best_score_)
```
Após essa aplicação do GridSearch é selecionado os melhores parametros do grid de acordo com as melhores métricas, sendo esses: `learning_rate= 0.1, max_depth=5, min_samples_leaf=5 min_samples_split=2, n_estimators=200 subsample=1.0, max_features='log2'`. Com essas metricas foram atingidas boas métricas e baixo erro médio do valor real para o previsto (as quais serão mostratadas na seção )

Após o treinamento do modelo, a aplicação do SHAP (SHapley Additive exPlanations) foi extremamente importante para fornecer valores explicativos para cada variável, mostrando o quanto cada feature contribuiu para a previsão de forma individual e agregada. Foi implementado a plotagem do SHAP Bar Plot e do SHAP Summary Plot (beeswarm). O SHAP Bar Plot apresenta a importância média absoluta de cada variável no modelo, ou seja, o quanto, em média, cada feature contribui para as previsões. Valores mais altos indicam que a variável tem maior impacto nas decisões do modelo, sendo, portanto, mais relevante para explicar o comportamento geral das predições. Já o SHAP Summary Plot (beeswarm) é um gráfico que resume a contribuição de cada variável para as previsões do modelo. No eixo X estão os valores de SHAP, que mostram o quanto cada variável influencia a previsão, sendo valores positivos indicativos de aumento na predição e valores negativos de diminuição. No eixo Y estão listadas as variáveis do modelo, permitindo comparar sua importância relativa. As cores representam os valores da própria variável, onde azul indica valores baixos e rosa valores altos, ajudando a visualizar padrões de como diferentes magnitudes das features afetam as previsões.

Os gráficos abaixo (figura 23 e 24) ilustram os outputs desse estudo:


<div align="center">
 <sub>Figura 23 - Modelo Gradient Boosting: SHAP BAR PLOT </sub><br><br>
 <img src="../assets/bar_plot_gb.png" alt="BAR PLOT"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>



<div align="center">
 <sub>Figura 24 - Modelo Gradient Boosting: SHAP BAR PLOT </sub><br><br>
 <img src="../assets/summary_plot.png" alt="BAR PLOT"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>

A interpretação dos gráficos indica que a variável Volume de granéis sólidos possui os impactos mais extremos nas previsões, tanto positivos quanto negativos, mostrando que valores altos ou baixos dessa feature alteram significativamente o resultado do modelo. A Rota (Agregado) também exerce influência relevante, mas menor que o volume, enquanto a variável Mês apresenta impacto relativamente baixo, evidenciando que esse modelo não é muito eficaz em pegar a sazonalidade. Além disso, é possível identificar a direção da influência: valores altos do Volume de granéis sólidos (representados em rosa) tendem a aumentar a previsão, enquanto valores baixos (azul) tendem a reduzi-la. Já o gráfico de barras também mostra que Volume de granéis sólidos é a variável mais importante para o modelo, seguida de Rota (Agregado) e Mês. Ele resume o impacto global de cada feature, indicando apenas a magnitude da importância na previsão, sem revelar se a influência é positiva ou negativa.

 Dessa forma, o modelo de Gradient Boosting foi aplicado de maneira sistemática, garantindo que cada rota fosse analisada individualmente e que os hiperparâmetros fossem ajustados para maximizar a performance preditiva. No item 3.3.5 você poderá avaliar os resultados obtidos pelo modelo e suas métricas.


**XGBoost**

A escolha de também testar o **XGBoost** se justifica também pela necessidade de modelar os custos de frete considerando múltiplos fatores, que incluem variáveis temporais, operacionais e contextuais do transporte, como o Gradient Boosting. 

O XGBoost é uma implementação otimizada do Gradient Boosting, onde vários modelos fracos são treinados sequencialmente e assim como o Gradient Boosting cada nova árvore tenta corrigir os erros (resíduos) das anteriores.

A fórmula abaixo representa a a soma de todas as árvores 𝑓𝑚 no modelo.

$$
\hat{y}_i = \sum_{m=1}^{M} f_m(x_i), \quad f_m \in \mathcal{F}
$$

Essa mostra a atualização incremental do modelo na iteração 𝑡 (ação incremental a cada ciclo):
$$
\hat{y}_i^{(t)} = \hat{y}_i^{(t-1)} + f_t(x_i)
$$

Entretanto o modelo em questão pega essa base do Gradient Boosting e melhora em vários pontos. Enquanto o Gradient Boosting padrão só usa o gradiente (𝑔𝑖), uma derivada da perda em relação à predição atual, o XGBoost usa também a hessiana (ℎ𝑖), a segunda derivada da perda em relação à predição, permitindo ajustes mais estáveis e bem calibrados. Isso dá mais informação sobre a curvatura da função de perda, permitindo ajustes mais preciso.

$
g_i = \frac{\partial l(y_i, \hat{y}_i^{(t-1)})}{\partial \hat{y}_i^{(t-1)}} \quad \text{: gradiente (1ª derivada)}
$

$
h_i = \frac{\partial^2 l(y_i, \hat{y}_i^{(t-1)})}{\partial (\hat{y}_i^{(t-1)})^2} \quad \text{: hessiana (2ª derivada)}
$


É projetado para oferecer maior velocidade, eficiência e precisão no treinamento de modelos. Sua arquitetura permite paralelização durante o treinamento, acelerando a construção das árvores, e inclui recursos como manuseio automático de valores ausentes, poda de árvores e balanceamento de pesos, aumentando a robustez em conjuntos de dados grandes ou desbalanceados. Isso faz dele um dos algoritmos mais poderosos e populares para problemas de classificação e regressão.

**Como foi aplicado?**

Primeiramente foi feita a importação das bibliotecas do sklearn e posteriormente a preparação das variaveis. 

```python
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from xgboost import XGBRegressor
```

Foram extraídas as rotas presentes no conjunto de dados. Isso permite identificar todas as rotas distintas presentes no conjunto de dados, que representam diferentes trajetos de transporte de gás natural. Essa identificação é crucial porque o modelo foi estruturado para treinar subsets individuais de dados por rota, permitindo capturar particularidades específicas de cada trajeto, como diferenças de custo, volume transportado ou condições logísticas. Ao iterar sobre cada rota, o modelo consegue gerar previsões mais precisas e reduzir a variabilidade nos preços, já que cada rota pode apresentar padrões únicos que seriam diluídos em um modelo global.

```python
rotas = df_tratado_gb['Distância KM'].unique()
```

A variável alvo foi definida como Valor CT-e, enquanto as features foram selecionadas excluindo colunas que não agregam informação preditiva direta, como Data da Emissão, Mes_nome e Data_completa. O dataset foi dividido em conjuntos de treino (80%) e teste (20%), garantindo aleatoriedade através do parâmetro shuffle=True.

```python
target = 'Valor CT-e'
features = [c for c in df.columns if c not in [target, 'Data da Emissão', 'Mes_nome', 'Data_completa']]

X = df[features]
y = df[target]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, shuffle=True
)
```

**Implementação de Hiperparametros**

Foi construído um pipeline com hiperparâmetros iniciais[9][10]: n_estimators=300, learning_rate=0.05 e max_depth=5. Essa configuração permite equilibrar aprendizado gradual, capacidade de generalização e complexidade do modelo. Esses parametros foram escolhidos de acordo com a literatura de aprendizado de máquina [10][11].

- n_estimators = 300: define o número de árvores construídas pelo modelo. Valores maiores aumentam a capacidade do modelo de capturar padrões complexos, mas também elevam o custo computacional e o risco de overfitting. O valor 300 foi escolhido como equilíbrio entre complexidade, performance e custo computacional, permitindo capturar relações não lineares entre as variáveis logísticas.
- learning_rate = 0.05: controla a taxa de aprendizado, ou seja, a contribuição de cada árvore para o modelo final. Taxas menores permitem aprendizado gradual e reduzem o risco de overfitting, tornando as previsões mais estáveis. O valor 0.05 foi definido para permitir aprendizado gradual e confiável, garantindo robustez na generalização.
- max_depth = 5: limita a profundidade de cada árvore individual. Árvores mais profundas podem capturar interações complexas entre variáveis, mas podem se ajustar demais aos dados de treino. O valor 5 equilibra complexidade e capacidade de generalização, sendo adequado para datasets com múltiplas features categóricas e contínuas.
- random_state = 42: garante reprodutibilidade do modelo, permitindo que resultados semelhantes sejam obtidos em diferentes execuções do código, essencial para análise e documentação científica ou técnica.

```python
pipeline = Pipeline([
    ('preprocessor', preprocessor),
    ('regressor', XGBRegressor(
        n_estimators=300,
        learning_rate=0.05,
        max_depth=5,
        random_state=42
    ))
])
```

O pipeline foi treinado com o conjunto de treino completo, gerando previsões para os conjuntos de treino e teste. O desempenho foi avaliado por métricas clássicas de regressão: MSE, MAE, R² e RMSE, permitindo verificar a precisão e robustez do modelo e você pode conferir os resultados na seção 3.3.5.



### 3.3.4 Métricas relacionadas ao modelo:

Todos os modelos receberam os mesmo conjunto de métricas para avaliações de suas respectivas previsões[8]. Tais métricas servem para poder medir e avaliar suas precisões de acordo com as features escolhidas e os resultados obtidos das previsões. Além disso, elas servem também como parâmetro para identificar possíveis overfitting e vazamento de dados, que acabam por influenciar diretamente o resultado do modelo. Abaixo estão listadas as métricas que foram utilizadas pelos modelos desenvolvidos presentes também no notebook:

Onde $y_i$ é o valor real, $\hat{y}_i$ é o valor previsto e $n$ é o número de observações:

- MSE (Erro Médio Quadrático)
Essa métrica calcula a média do quadrado das diferenças entre os valores reais e os previstos. Isso é feito para medir a precisão do modelo, ou seja, o quão distante os valores previstos estão dos reais. Ele é utilizado pois é mais sensível aos outliers, o que significa que seu resultado pode estar mostrando algo mais distante do que realmente é, se tornando assim (junto com outras métricas) uma ótima base para encontrar possíveis erros e pontos de melhoria no modelo.

  $$
  \text{MSE} = \frac{1}{n} \sum_{i=1}^{n} (y_i - \hat{y}_i)^2
  $$

   O MSE é sensível a outliers, tornando-se útil para identificar erros significativos do modelo.

- RMSE (Raiz do Erro Quadrático Médio)
Assim como o MSE, ele é utilizado para ver o quão distante os valores previstos estão dos reais. Porém, o seu diferencial é a raiz aplicada ao MSE, pois isso faz com que o resultado da métrica esteja na mesma medida da variável do valor alvo. Essa métrica é utilizada para facilitar ainda mais a interpretação dos resultados obtidos pelo modelo.

$$
\text{RMSE} = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (y_i - \hat{y}_i)^2}
$$


- MAE (Erro Médio Absoluto)
Muito parecida com as outras métricas apresentadas, o MAE calcula de maneira absoluta, isto é, um valor sempre positivo. Ela mostra o resultado absoluto da diferença de cada valor previsto pelo modelo com o valor real. A sua vantagem é justamente ser mais robusto com relação aos outliers, já que seu resultado não é elevado ao quadrado. Com isso, ele pode ser usado como parâmetro de comparação com o RMSE para a identificação da influência de outliers sobre a precisão do modelo.

$$
\text{MAE} = \frac{1}{n} \sum_{i=1}^{n} |y_i - \hat{y}_i|
$$


- R² (Coeficiente de Determinação)
O resultado dessa métrica é dado em formato de porcentagem (ao ser multiplicado por 100). Ele indica o quão preciso o modelo está para explicar as variações presentes nos resultados, ou seja, o quanto que ele consegue acompanhar de fato o valor real tendo como base de cálulo o valor previsto. Por exemplo se o valor obtido pelo R² for 0.85, significa que o modelo está conseguindo explicar (capturar o padrão dos dados) com 85% de precisão sua previsão com base nos valores reais.

$$
R^2 = 1 - \frac{\sum_{i=1}^{n} (y_i - \hat{y}_i)^2}{\sum_{i=1}^{n} (y_i - \bar{y})^2}
$$

**Por que a escolha dessas métricas para avaliar os modelos?**

As métricas selecionadas para avaliar os modelos preditivos foram escolhidas considerando as características dos dados de frete inbound e os objetivos do modelo.

O MSE foi incluído por sua sensibilidade a grandes diferenças entre os valores previstos e os reais, permitindo identificar outliers ou previsões significativamente distantes da realidade, o que é relevante para dados de frete, nos quais podem ocorrer variações acentuadas devido à sazonalidade ou à volatilidade do mercado. O RMSE complementa o MSE, trazendo a métrica para a mesma escala do valor do frete, o que facilita a interpretação prática do erro médio e a comunicação dos resultados para as áreas de negócio. 

O MAE, por sua vez, oferece uma visão mais equilibrada do erro médio absoluto, sendo robusto frente a outliers e permitindo comparar com o RMSE para avaliar a influência de valores extremos sobre a precisão do modelo. Já o R² permite analisar o quanto da variabilidade dos preços de frete o modelo consegue explicar, fornecendo uma medida do poder preditivo geral e do alinhamento do modelo com padrões históricos observados no mercado.

A escolha conjunta dessas métricas possibilita uma avaliação completa do desempenho do modelo, equilibrando sensibilidade a outliers, robustez e capacidade explicativa. Além disso, elas permitem identificar sinais de overfitting ou vazamento de dados, assegurando que o modelo não esteja apenas decorando padrões históricos, mas captando relações reais entre variáveis como rotas, volume transportado e sazonalidade.

### 4.3.5 Discussão sobre os resultados deste modelo 

Modelo 1: Gradient Boosting Regression (Recorte da melhor e Pior Rota)<br>

Abaixo pode ser encontrada a previsão mais acertiva e a mais distante respectivamente e suas devidas métricas mais importantes.

Métricas: 
- Erro Teste  = 592.413

- R² Teste    = 0.919

- RMSE Teste  = 592.413
<br>

Gráfico:

<div align="center">
 <sub>Figura 25 - Modelo Gradient Boosting</sub><br><br>
 <img src="../assets/gb_geral.png" alt="Gráfico Gradient Boosting"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>


Após uma breve análise, é possível concluir que, apesar do R² ser 0.91, seu erro médio ainda é de 592 reais e tal modelo, como já mencionado, não tem uma captação tão acurada da sazonalidade. Além disso, a feature das Rotas tem um impacto muito grande no resultado final do R², aumentando este de 0.70 para 0.91, o que deixa algumas dúvidas, como se essa alta performance está realmente refletindo um bom poder preditivo do modelo ou se está sendo impulsionada principalmente pela presença dessa variável específica. Isso levanta a necessidade de investigar a robustez do modelo em cenários com novas rotas e suas alterações nos padrões existentes, para garantir que ele não esteja apenas decorando os dados históricos ou tendendo para preços de rotas com maior quantidade de instâncias.

Esses fatos abrem a possibilidade de criar novos modelos distintos que se adequam melhor para essa rota e consequentemente para cada uma das rotas individualmente.


Modelo 2: XGBoosting<br>

O segundo modelo utilizado foi o XGBoosting Regression, em linhas gerais, segue o mesmo raciocínio do primeiro modelo. Também utiliza seus próprios resultados para aprimorar sua saída final. Porém, podemos citar sua otimização com relação aos cálculos realizados, seu alto potencial de escalabilidade e também o tratamento dos missing values como principais diferenças para o Gradient Boosting. Abaixo está seu resultado para uma previsão global, isto é, com todas as rotas inclusas:

Métricas: 
- MSE: 329258.24
- RMSE: 573.81 
- MAE: 295.3 
- R²: 0.931
<br>

Gráfico:

<div align="center">
 <sub>Figura 26 - Modelo XGBoosting - Todas as Usinas</sub><br><br>
 <img src="../assets/xgboost_global.png" alt="Gráfico XGBoosting - Global"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>

Tomando o primeiro modelo como base de comparação, podemos perceber uma boa melhora no que diz respeito à precisão das previsões. Apesar do segundo modelo trazer uma visão mais macro do caso, através das métricas podemos afirmar que os outliers estão afetando de forma mínima a previsão e que também há poucas chances de overfitting. Com isso, pode-se concluir que esse modelo servirá bem como base de comparação para outros novos modelos que serão criados, além de também trazer a possibilidade de ser utilizado com novas features.

### 4.4. Comparação de Modelos

Além dos dois primeiros modelos desenvolvidos e justificados na seção anterior foram desenvolvidos mais 7 modelos para fins de comparação de performance.

### 4.4.1 Modelo Regressão Linear

O modelo de Regressão Linear foi escolhido para a previsão do valor do CT-e devido à sua simplicidade, eficiência computacional e capacidade de interpretação direta dos coeficientes. Diferente de modelos mais complexos, ele serve como baseline robusto, permitindo avaliar se acréscimos de complexidade realmente trazem ganhos de performance. Além disso, com a inclusão de termos polinomiais, o modelo consegue capturar padrões não lineares sem perder sua estrutura estatística consolidada. Seus principais benefícios incluem uma **_interpretação clara_**, onde cada coeficiente pode ser diretamente associado ao impacto de uma variável independente no valor do frete;** _Baixa Complexidade Computacional_**, podendo ser treinado rapidamente; **_Extensibilidade com Termos Polinomiais_**, o uso de `PolynomialFeatures` permite capturar relações não lineares entre variáveis; E **_Baseline de Comparação_**, onde a regressão linear funciona como referência inicial, permitindo medir de forma justa os ganhos de modelos mais sofisticados.

No contexto deste projeto, a Regressão Linear se mostrou uma escolha estratégica para fornecer um modelo de referência interpretável, capaz de explicar parte relevante da variabilidade dos custos de transporte, ao mesmo tempo em que revelou as limitações de abordagens puramente lineares frente a padrões mais complexos.

### Como funciona o algoritmo

A Regressão Linear é um dos algoritmos mais clássicos da estatística e do aprendizado de máquina supervisionado. Ela é baseada em um modelo linear paramétrico, que busca estabelecer a relação entre uma variável dependente (no caso, o `Valor CT-e`) e uma ou mais variáveis independentes (como ano, dia, mes e volume transportado).  

A equação fundamental da Regressão Linear é expressa como:

$$\hat{y}(t) = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + ... + \beta_n x_n + \epsilon_t$$

Onde:

*   $\hat{y}(t)$ é o valor previsto da variável dependente no tempo $t$.
*   $\beta_0$ é o intercepto (constante do modelo).
*   $\beta_i$ são os coeficientes que representam o peso de cada variável $x_i$ na previsão.
*   $x_i$ são as variáveis independentes.
*   $\epsilon_t$ é o termo de erro (resíduo), que representa variações não explicadas pelo modelo, assumido como normalmente distribuído.

#### Extensão com Termos Polinomiais

Para capturar relações mais complexas, foi utilizado o recurso de PolynomialFeatures, que expande o espaço de variáveis para incluir termos quadráticos, cúbicos e até de quarta ordem. Assim, embora o modelo continue linear nos parâmetros ($\beta$), ele consegue representar padrões não lineares nos dados.  

Por exemplo, com expansão até grau 4:

$$\hat{y} = \beta_0 + \beta_1 x + \beta_2 x^2 + \beta_3 x^3 + \beta_4 x^4 + \epsilon_t$$

Isso possibilita que o modelo capture curvaturas e interações entre variáveis, tornando-o mais expressivo sem deixar de ser matematicamente interpretável.


Em resumo, a Regressão Linear combina simplicidade matemática com a possibilidade de expansão para relações não lineares, tornando-se um ponto de partida eficaz para análises preditivas e comparações com modelos mais sofisticados.

### Como foi aplicado?

O modelo de Regressão Linear foi aplicado para prever o valor do CT-e com base em variáveis históricas e explicativas. A implementação seguiu uma  etapa inicial de Preparação dos Dados, onde a variável dependente escolhida foi `Valor CT-e` e as variáveis independentes incluíram `Volume graneis sólidos`, `mes`, `dia` e `ano`. Posteriormente, houve a divisão em Treino e Teste, com 80% para treino e 20% para teste, garantindo avaliação justa do modelo.


O critério final de seleção foi o **R² no conjunto de validação**. O modelo foi avaliado nas métricas MSE, MAE, RMSE e R². Os resultados mostraram desempenho consistente entre treino (R² = 0.580) e teste (R² = 0.572), indicando boa capacidade de generalização.


Foram necessárias as seguintes bibliotecas:
```
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, GridSearchCV, KFold
from sklearn.preprocessing import StandardScaler, OneHotEncoder, PolynomialFeatures
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
import matplotlib.pyplot as plt
```

As variáveis numéricas, como `ano`, `dia`, `mes` e `Volume graneis sólidos`, foram transformadas com `PolynomialFeatures` até o grau 4. Essa decisão foi tomada para capturar relações não lineares e curvaturas na formação do valor do CT-e, ampliando a capacidade explicativa do modelo sem abandonar a estrutura linear.

```python
numeric_transformer = Pipeline(steps=[
    ("imputer", SimpleImputer(strategy="median")),
    ("scaler", StandardScaler()),
    ("poly", PolynomialFeatures(degree=4, include_bias=False, interaction_only=False))
])
```

**GridSearchCV para escolha de hiperparâmetros:**

Foi utilizado o GridSearchCV para explorar sistematicamente diferentes configurações do modelo, avaliando intercepto, restrição de coeficientes positivos e termos polinomiais. Essa estratégia garantiu que o modelo final fosse escolhido de forma objetiva e estatisticamente robusta, priorizando explicabilidade (via R²) e reduzindo risco de overfitting.

```python
param_grid = {
    "model__fit_intercept": [True, False],
    "model__positive": [False, True],
    "prep__num__poly__degree": [1, 2, 4],
    "prep__num__poly__interaction_only": [False, True]
}
```

No modelo de Regressão Linear, a escolha dos hiperparâmetros foi realizada por meio de **GridSearchCV** com validação cruzada (k=5). Foi utilizada uma busca automatizada que testou diversas combinações e selecionou a que apresentou o melhor desempenho segundo o critério de **R²** no conjunto de validação.  

Os seguintes hiperparâmetros foram configurados para o modelo de Regressão Linear com PolynomialFeatures:

* **`model__fit_intercept=True`:** Permite que o modelo estime o intercepto $\beta_0$, ajustando a linha de regressão para representar melhor os dados. Caso fosse `False`, a reta seria forçada a passar pela origem, o que raramente condiz com problemas reais onde o valor do frete não é zero quando todas as variáveis independentes assumem valor nulo. A literatura (James et al., 2013 – *ISLR*) recomenda manter o intercepto habilitado na maioria dos cenários.

* **`model__positive=False`:** Define se os coeficientes devem ser restritos a valores positivos. A opção `False` foi escolhida para permitir que variáveis independentes tenham tanto efeitos **positivos** quanto **negativos** sobre o valor do CT-e. Essa flexibilidade evita viés e reflete situações reais, como descontos ou condições que possam reduzir o custo final. 

* **`prep__num__poly__degree=4`:** O grau polinomial define a complexidade das relações não lineares que podem ser modeladas. Valores baixos (1 ou 2) capturam apenas curvaturas simples, enquanto valores muito altos podem levar a overfitting. O grau 4 foi selecionado via GridSearchCV por oferecer o melhor equilíbrio entre explicabilidade e desempenho preditivo[9].

* **`prep__num__poly__interaction_only=False`:**  Com essa configuração, além das interações entre variáveis, também são incluídos termos quadráticos, cúbicos e de quarta ordem de cada variável individual. Isso foi essencial porque a relação entre variáveis como `dia`, `mes`, `ano`, `Volume graneis solidos` e `Valor CT-e` não é apenas interativa, mas também apresenta curvaturas univariadas relevantes. Quando `True`, o modelo teria ignorado essas não-linearidades isoladas, reduzindo sua capacidade explicativa.


### Explicabilidade do Modelo:

A Regressão Linear, por sua natureza paramétrica, oferece um bom nível de explicabilidade, já que cada **coeficiente ($\beta_i$)** indica de forma direta a influência de uma variável independente no valor previsto do CT-e. A interpretação é simples: coeficientes positivos aumentam o valor previsto, enquanto coeficientes negativos o reduzem, sendo a magnitude um indicativo da intensidade desse efeito.  

Com a expansão polinomial, o modelo passou a incluir **curvaturas e interações entre variáveis**, o que amplia sua capacidade preditiva, mas também torna a explicação menos imediata. Ainda assim, a análise dos coeficientes continua viável, permitindo entender como termos individuais (como distância ao quadrado ou interação entre volume e distância) impactam o resultado.  

### Resultados das Métricas

Os resultados das métricas de avaliação para o modelo de Regressão Linear foram:

*   **Métricas de Avaliação (Treino):**
    *   MSE: 1.817.195,40
    *   MAE: 978,07
    *   RMSE: 1347,29
    *   R2: 0,580

*   **Métricas de Avaliação (Teste):**
    *   MSE: 1.916.400,66
    *   MAE: 997,80
    *   RMSE: 1384,34
    *   R2: 0,572

 O modelo conseguiu explicar cerca de 58% da variabilidade do valor do CT-e tanto no treino quanto no teste. A proximidade entre os valores sugere que não houve overfitting relevante, mas também indica que o modelo tem limitações em capturar toda a complexidade do problema.

O MAE (Treino = 978,07, Teste = 997.80)  ficou em torno de mil unidades monetárias nos dois conjuntos, mostrando consistência na generalização. Esse valor indica o erro médio esperado em cada previsão e reforça que o modelo mantém estabilidade entre treino e teste.

O RMSE (Treino = 1347,29, Teste = 1384,34): é levemente maior que o MAE, evidenciando a presença de alguns erros mais elevados (outliers) que impactam mais fortemente essa métrica. A semelhança entre treino e teste sugere que esses desvios ocorrem em ambos os conjuntos e refletem limitações do modelo em capturar casos extremos.


<div align="center">
 <sub>Figura 27 - Regressão Linear</sub><br><br>
 <img src="../assets/regressao_linear.png" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>

#### 4.4.2 Modelo Random Forest

O modelo foi escolhido para a previsão do vaor final de transporte (valor CT-e) por conta da sua capacidade de evitar overfittings através das técnicas de ensemble e manipulação de seus hiperparâmetros, além também da sua alta precisão de previsão. Também utiliza como base lógica o conceito das árvores de decisão, mas escala em um nível exponencial e se torna mais preciso e intuitivo ao uso e preparo (de hiperparâmetros). Podemos citar como principais benefícios de sua aplicação no projeto a sua robustez a outliers, considerando que por se tratar de uma base de valores afetados por sazonalidades podem haver diversos outliers; Sua capacidade de interpretar relações complexas entre variáveis, como por exemplo encontrar a relação de como o volume pode ser usado para encontrar o valor final. 


#### Como foi aplicado?

Antes de poder ser iniciada a modelagem utilizando o Random Forest, foi necessária a importação da seguinte biblioteca:

```
from sklearn.ensemble import RandomForestRegressor
```
**Vale lembrar que não foi necessária a importação de nenhuma outra devido ao fato de todas já terem sido importadas para os modelos anteriores**

Com as importações devidamente realizadas, o próximo passo para o modelo ser aplicado ao projeto foi a realização do preparo prévia dos dados. Primeiramente foi criada uma cópia do dataframe tradado anteriormente para a manipulação específica desse modelo, o `df_randf`. Após isso, seus dados foram ordenados pelas colunas `ano`, `mes` e `dia` respectivamente, fazendo assim com que a base se tornasse ordenada pela data geral, respeitando a série temporal. Em seguida, foram definidas as features para o modelo em questão, que foram `colunas_rota`, `mes` e `volume graneis solidos`. 


#### Como o modelo funciona?

O modelo Random Forest funciona a partir de uma série de árvores de decisão que têm seus resultados finais comparados entre si para decidir qual o melhor possível. No projeto, que é um caso de regressão, a resposta final é uma média dos resultados válidos obtidos de todas as árvores. Sabendo disso, ele conta com os seguintes componentes principais:

* Árvores: são formadas pelas séries de decisões binárias baseadas na métrica MSE (Mean Squared Error), levando em consideração que é regressão:

    $\text{MSE} = \frac{1}{n} \sum_{i=1}^{n} (y_i - \hat{y}_i)^2$

* Bagging: é o princípio base do random forest, que é a combinação dos múltiplos resultados através de uma média das previsões:

    $\hat{y} = \frac{1}{B} \sum_{b=1}^{B} \hat{y}^{(b)}$ onde: 
    - B é a quantidade de amostras
    - y é a variável alvo

* Randomização dos atributos de cada árvore: através dessa randomização do split de cada árvore, as árvores ficam totalmente diferentes e o com isso os erros são minimizados.

* Redução de Variância
  
  $\text{Var}(\hat{y}) = \rho \cdot \sigma^2 + \frac{1 - \rho}{B} \cdot \sigma^2$ onde:
    - $\rho$ = correlação média entre árvores
    - $\sigma$ = variância de uma árvore
    - B = número de árvores


#### Implementação de Hiperparâmetros 

Com todo o preparo feito, foi utilizada a função GridSearch a fim de encontrar os melhores hiperparâmetros possíveis[9][10]. Com isso, foi construído o grid a partir de testes manuais de hiperparâmetros para encontrar pontos de underfitting e overfitting, isso é, testar pontos extremos aleatórios onde o modelo não funcionaria corretamente. E a partir desses testes manuais, foram definidos os parâmetros do dicionário do grid para a procura pelos melhores resultados. Essa etapa foi realizada da seguinte forma:

```
params_grid = {
        "n_estimators": [70, 80, 100, 200, 400],
        "max_depth": [10, 25, 40, 60],
        "min_samples_split": [10, 20, 40],
        "min_samples_leaf": [5, 10, 15, 20],
    }
grid = GridSearchCV(
        RandomForestRegressor(), 
        params_grid , # Dicionário dos parametros que foram definidos
        cv=5, # Testa todas as conbinações dos parametros - 5 validações cruzadas
        scoring="neg_root_mean_squared_error", # Critério para escolher o melhor modelo
        n_jobs=-1,
        verbose=1
    )
```

Tendo os melhores hiperparâmetros em mãos, os mesmos foram aplicados no modelo conforme o código abaixo: 

```
rf_model = RandomForestRegressor( # Parâmetros encontrados pelo GridSearch
    n_estimators=100, 
    max_depth=60,
    min_samples_split=20, 
    min_samples_leaf=5, 
    n_jobs=-1) 

rf_model.fit(X_train, y_train)
y_pred_test_rand = rf_model.predict(X_test)
y_pred_train_rand = rf_model.predict(X_train)
```
E por fim suas métricas foram devidamente calculadas e seu gráfico de previsão x real foi gerado da seguinte maneira:

```
print("===========================================================================================")
mse_train_rand = mean_squared_error(y_train, y_pred_train_rand)
mse_test_rand = mean_squared_error(y_test, y_pred_test_rand)
mae_test_rand = mean_absolute_error(y_test, y_pred_test_rand)
mae_train_rand = mean_absolute_error(y_train, y_pred_train_rand)
rmse_test_rand = root_mean_squared_error(y_test, y_pred_test_rand)
rmse_train_rand = root_mean_squared_error(y_train, y_pred_train_rand)
mape_test_rand = mean_absolute_percentage_error(y_test, y_pred_test_rand)
mape_train_rand = mean_absolute_percentage_error(y_train, y_pred_train_rand)
r2_test_rand = r2_score(y_test, y_pred_test_rand)
r2_train_rand = r2_score(y_train, y_pred_train_rand)
print("========================= Métricas de Treino ==============================================")
print(f"   MSE Treino: {mse_train_rand:.2f}")
print(f"   MAPE Treino: {mape_train_rand:.2f}")
print(f"   MAE Treino: {mae_train_rand:.2f}")
print(f"   RMSE Treino: {rmse_train_rand:.2f}")
print(f"   R² Treino: {r2_train_rand:.3f}")
print("========================= Métricas de Teste ===============================================")
print(f"   MSE Teste: {mse_test_rand:.2f}")
print(f"   MAPE Teste: {mape_test_rand:.2f}")
print(f"   MAE Teste: {mae_test_rand:.2f}")
print(f"   RMSE Teste: {rmse_test_rand:.2f}")
print(f"   R² Teste: {r2_test_rand:.3f}")
print("========================= Métricas de Análise de Overfitting ===============================")
print(f"   Razão MSE (Teste/Treino): {(mse_test_rand / mse_train_rand):.2f}x")


# Gráfico sendo plotado
plt.figure(figsize=(40, 5))
plt.subplot(1, 3, 3)
indices = range(min(200, len(y_test)))
plt.plot(indices, y_test.iloc[:len(indices)], label='Real', alpha=0.8)
plt.plot(indices, y_pred_test_rand[:len(indices)], label='Predito', alpha=0.8)
plt.xlabel('Amostras')
plt.ylabel('Valor CT-e')
plt.title('Random Forest\nSérie Temporal')
plt.legend()
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()

```

#### Explicabilidade do Modelo 

Tendo em vista os resultados, identificamos a necessidade também de encontrar a importância das features para podermos rever como o modelo pode estar funcionando e com isso melhorar ainda mais sua precisão ou identificar vazamentos mascarados. Para essa etapa, foi utilizado o método SHAP, que calcula automaticamente a influência de cada feature em cima do valor previsto encontrado. Em código, foi feito da seguinte forma: 

```
# Cria o explainer SHAP para Random Forest
explainer_rf = shap.Explainer(rf_model, X_train)

# Calcula os valores SHAP para o conjunto de teste (usando uma amostra se for muito grande)
sample_size = min(500, len(X_test))  # Limita para 500 amostras para performance
X_test_sample = X_test.iloc[:sample_size]

shap_values_rf = explainer_rf(X_test_sample)

# Converte para DataFrame para fins de análise
shap_df_rf = pd.DataFrame(shap_values_rf.values, columns=X_test_sample.columns)

# Calcula a importância média absoluta de todas as features 
mean_abs_shap_rf = shap_df_rf.abs().mean().sort_values(ascending=False)
```
E para trazer o resultado de uma forma visual e quantitativa, foi feita uma lista das 15 features mais influentes e também um gráfico do próprio SHAP, o `shap.summary_plot`. Em código ficou da seguinte forma: 

```
print("\nImportância Média das Features (15 elementos):")
for i, (feature, importance) in enumerate(mean_abs_shap_rf.head(15).items(), 1):
    print(f"{i:2d}. {feature:<30}: {importance:.4f}")

# Monta o gráfico de explicabilidade das variáveis (SHAP) 
plt.figure(figsize=(12, 8))
shap.summary_plot(shap_values_rf.values, X_test_sample, plot_type="dot", show=False, max_display=15)
plt.title("Explicabilidade das Variáveis - SHAP Random Forest\n(Impacto das Features em Ordem)", fontsize=14, pad=20)
plt.tight_layout()
plt.show()

```


#### 4.4.3 Modelo Prophet

O modelo Prophet foi escolhido para a previsão do valor do CT-e devido à sua robustez e eficácia em lidar com séries temporais que apresentam forte sazonalidade, tendências de longo prazo e a capacidade de incorporar eventos especiais (como feriados ou ciclos agrícolas). Diferente de modelos tradicionais, o Prophet é projetado para ser intuitivo e de fácil ajuste, mesmo para analistas sem profundo conhecimento em séries temporais. Seus principais benefícios incluem:
* _Facilidade de Uso e Ajuste:_ A API do Prophet é simples, permitindo a construção de modelos complexos com poucas linhas de código e a fácil incorporação de conhecimentos de domínio (como feriados e sazonalidades customizadas).
* _Robustez a Dados Ausentes e Outliers:_ O modelo é capaz de lidar eficientemente com lacunas nos dados e valores atípicos, características comuns em dados reais de negócios, sem a necessidade de um pré-processamento exaustivo.
*  _Decomposição Clara:_ A decomposição da série temporal em tendência, sazonalidade e feriados oferece uma visão clara dos componentes que impulsionam a série, facilitando a interpretação e a comunicação dos resultados.
*  _Performance em Sazonalidades Complexas:_ A utilização de séries de Fourier para modelar a sazonalidade permite capturar padrões complexos (anuais, semanais, customizados) de forma flexível, o que é crucial para dados impactados por ciclos de mercado ou agrícolas.

No contexto deste projeto, onde os valores de frete são influenciados por sazonalidades agrícolas e outros fatores temporais, o Prophet se mostrou uma escolha vantajosa por sua capacidade de modelar esses padrões de forma explícita e flexível, prometendo previsões mais precisas e insights valiosos sobre o comportamento dos custos de transporte.


O Prophet é um procedimento para previsão de séries temporais desenvolvido pelo Facebook (agora Meta). Ele é baseado em um modelo aditivo que decompõe a série temporal em três componentes principais: tendência, sazonalidade e efeitos de feriados. Essa abordagem torna o modelo robusto para dados com forte sazonalidade e tendências de longo prazo, além de ser facilmente interpretável e ajustável.

A equação fundamental do Prophet é expressa como:

$$y(t) = g(t) + s(t) + h(t) + \epsilon_t$$

Onde:

*   $y(t)$ é o valor da série temporal no tempo $t$.
*   $g(t)$ representa a função de tendência (trend).
*   $s(t)$ representa a função de sazonalidade (seasonality).
*   $h(t)$ representa os efeitos de feriados (holidays).
*   $\epsilon_t$ é o termo de erro (ruído), que representa variações não explicadas pelo modelo e é assumido como normalmente distribuído.

#### Componentes do Modelo:

1.  _Tendência ($g(t)$):_
    A tendência no Prophet é modelada por uma regressão linear por partes (piecewise linear regression) ou uma regressão logística por partes (piecewise logistic regression). A regressão linear é usada para séries temporais com crescimento constante, enquanto a logística é adequada para séries que se aproximam de um limite máximo de crescimento (capacidade). O Prophet detecta automaticamente os pontos de mudança (changepoints) na tendência, onde a taxa de crescimento da série temporal pode mudar. Esses pontos são identificados por meio de uma abordagem bayesiana, permitindo que o modelo se adapte a mudanças abruptas na trajetória da série.

    Matematicamente, a tendência linear por partes pode ser descrita como:
    $$g(t) = (k + a^T \delta)t + (m + a^T \gamma)$$
    Onde:
    *   $k$ é a taxa de crescimento inicial.
    *   $m$ é o termo de offset inicial.
    *   $\delta$ é um vetor de ajustes na taxa de crescimento em cada ponto de mudança.
    *   $a^T$ é um vetor indicador que especifica se o ponto de mudança $j$ ocorre antes do tempo $t$.
    *   $\gamma$ é um vetor de ajustes para suavizar a transição entre os segmentos da tendência.

2.  _Sazonalidade ($s(t)$):_
    A sazonalidade é modelada usando séries de Fourier. Isso permite que o Prophet capture padrões sazonais complexos (anuais, semanais, diários) de forma flexível. A função de sazonalidade é uma soma de termos senoidais e cossenoidais, onde a frequência e a amplitude desses termos são ajustadas para melhor representar os padrões repetitivos nos dados.

    A sazonalidade anual, por exemplo, pode ser representada por:
    $$s(t) = \sum_{n=1}^{N} \left( A_n \cos\left(\frac{2\pi n t}{P}\right) + B_n \sin\left(\frac{2\pi n t}{P}\right) \right)$$
    Onde:
    *   $P$ é o período da sazonalidade (e.g., 365.25 para sazonalidade anual, 7 para semanal).
    *   $N$ é o número de termos de Fourier, que controla a flexibilidade do modelo para capturar a sazonalidade. Um $N$ maior permite modelar padrões mais complexos.
    *   $A_n$ e $B_n$ são os coeficientes que são aprendidos pelo modelo.

3.  Efeitos de Feriados ($h(t)$):
    O Prophet permite incorporar eventos especiais e feriados que podem ter um impacto significativo na série temporal. Esses eventos são especificados pelo usuário e são modelados como picos ou quedas adicionais na tendência. Cada feriado é tratado como um termo de regressão separado, com um impacto específico na previsão.

    $$h(t) = Z(t) \kappa$$
    Onde:
    *   $Z(t)$ é uma matriz de regressores que indica a ocorrência de feriados em um determinado tempo $t$.
    *   $\kappa$ é um vetor de parâmetros que representa o impacto de cada feriado.


O Prophet utiliza uma abordagem de **inferência bayesiana** para ajustar os parâmetros do modelo. Ele emprega o algoritmo **Stan** para realizar a otimização, o que permite estimar os parâmetros de forma robusta, mesmo com dados ruidosos ou ausentes. As distribuições a priori são definidas para os parâmetros, o que ajuda a regularizar o modelo e evitar o overfitting.

Em resumo, o Prophet combina a flexibilidade da regressão por partes para a tendência, a capacidade de modelar sazonalidades complexas com séries de Fourier e a inclusão de eventos especiais, tudo dentro de uma estrutura aditiva e um processo de ajuste robusto. Isso o torna uma ferramenta eficaz e intuitiva para previsão de séries temporais em diversos contextos.

### Como foi aplicado?

As bibliotecas foram necessárias foram:

```python
import pandas as pd
from prophet import Prophet
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
import numpy as np
import matplotlib.pyplot as plt
```

Primeiramente houve uma preparação dos dados onde o DataFrame foi copiado para uma variável `df_prophet` e as colunas `Data da Emissão` e `Valor CT-e` foram renomeadas para `ds` and `y`, respectivamente, para atender aos requisitos do Prophet. Essa coluna `ds` foi convertida para o formato datetime e a coluna `y` para o formato numérico. Posteriormente, os dados foram agregados semanalmente para reduzir o ruído e capturar tendências de médio prazo, calculando uma média semanal para a variável alvo (`y`) e para os regressores adicionais. Com todos esses dados prontos, foi feita a divisão do conjunto de dados em 80% para treino e 20% para teste. 


As variáveis `Volume graneis solidos` e `Total Imposto` foram adicionadas como regressores (`add_regressor`). O volume granel sólido, ou seja, o material transportado, tem uma relação direta com o custo do frete, enquanto os impostos também compõem o valor final do CT-e. A inclusão dessas variáveis permite que o modelo explique uma parte maior da variância nos preços, resultando em previsões mais precisas.

    ```python
    regressors = ["Volume graneis solidos ", "Total Imposto"]
    for reg in regressors:
        if reg in df_weekly.columns:
            model.add_regressor(reg)
    ```

Além disso, foi adicionada uma sazonalidade customizada (`add_seasonality`) com o nome "safra" e um período de 180 dias. Essa decisão foi tomada para modelar o impacto dos ciclos agrícolas (safra e entressafra) nos preços do frete, um padrão que não seria capturado pelas sazonalidades padrão (anual, semanal). O período de 180 dias (aproximadamente 6 meses) foi escolhido para representar a duração de um ciclo de safra.

    ```python
    model.add_seasonality(name="safra", period=180, fourier_order=10)
    ```

#### Implementação de Hiperparâmetros

No modelo Prophet, os hiperparâmetros são definidos diretamente na inicialização do modelo, através de funções `add_seasonality` e `add_regressor`. Não foi utilizado um método de busca automatizada como GridSearch ou Random Search, mas sim uma configuração manual baseada em conhecimento prévio e experimentação.

Os seguintes hiperparâmetros foram configurados para o modelo Prophet:

*   **`yearly_seasonality=True`:** A inclusão da sazonalidade anual é fundamental para dados de frete, que frequentemente exibem padrões repetitivos ao longo do ano devido a fatores como colheitas, feriados prolongados e períodos de alta/baixa demanda. O Prophet modela isso usando uma série de Fourier, capturando variações complexas de forma flexível.

*   **`weekly_seasonality=True`:** A sazonalidade semanal é importante para capturar variações nos custos de frete que podem ocorrer em dias específicos da semana (e.g., maior demanda em dias úteis, menor nos fins de semana). Esta configuração permite ao modelo aprender esses padrões.

*   **`daily_seasonality=False`:** A sazonalidade diária foi desativada (`False`). Para dados agregados semanalmente, como foi o caso, a granularidade diária pode introduzir ruído desnecessário ou não ser relevante, já que as flutuações diárias são suavizadas pela agregação.

*   **`changepoint_prior_scale=0.8`:** Este hiperparâmetro controla a flexibilidade da tendência. Um valor mais alto permite que a tendência se ajuste mais a mudanças abruptas nos dados, enquanto um valor mais baixo a torna mais suave. O valor de 0.8 sugere uma preferência por uma tendência relativamente flexível, capaz de se adaptar a mudanças significativas no ambiente de negócios ou mercado de fretes.

*   **`seasonality_prior_scale=10`:** Controla a magnitude da sazonalidade. Um valor alto (como 10) indica que o modelo deve dar mais peso aos componentes sazonais, permitindo que eles tenham um impacto maior na previsão. Isso é adequado para séries temporais onde a sazonalidade é um fator dominante, como é comum em dados agrícolas e de transporte.

*   **`changepoint_range=0.95`:** Define a proporção dos dados históricos nos quais os pontos de mudança da tendência podem ser detectados. Um valor de 0.95 significa que os pontos de mudança podem ocorrer nos primeiros 95% dos dados, deixando os últimos 5% para uma tendência mais estável, o que é útil para evitar que o modelo se ajuste excessivamente a flutuações recentes que podem não ser representativas da tendência futura.

*   **`interval_width=0.9`: ** Este parâmetro define a largura do intervalo de incerteza para as previsões. Um `interval_width` de 0.9 significa que o modelo calculará um intervalo de confiança de 90%, indicando a faixa em que os valores futuros provavelmente cairão.


##### Resultados das Métricas

Os resultados das métricas de avaliação para o modelo Prophet foram:

*   **Métricas de Avaliação (Treino):**
    *   MSE: 398769068412.92
    *   MAE: 509086.87
    *   RMSE: 631481.65
    *   R2: 0.98

*   **Métricas de Avaliação (Teste):**
    *   MSE: 1826575821589.88
    *   MAE: 1138975.04
    *   RMSE: 1351508.72
    *   R2: 0.71

O alto R² no conjunto de treino (0.98) indica que o modelo se ajustou muito bem aos dados de treinamento. No entanto, a queda para 0.71 no conjunto de teste sugere que, embora o modelo ainda explique uma parte considerável da variância nos dados não vistos, há uma diferença de desempenho entre treino e teste. Isso pode indicar um leve overfitting ou que a variabilidade nos dados de teste é maior ou diferente da de treino. O MAE no conjunto de teste é significativamente maior que no treino. Isso significa que, em média, as previsões do modelo no conjunto de teste têm um erro absoluto de aproximadamente 1.14 milhões de unidades da variável alvo, reforçando a observação do R².

Similar ao MAE, o RMSE também mostra uma diferença considerável entre treino e teste. O RMSE é mais sensível a erros grandes, e o valor elevado no teste indica que o modelo pode ter dificuldades em prever alguns picos ou vales nos dados de teste.

##### Gráfico

O gráfico de comparação entre os valores reais e previstos, extraído do notebook, é apresentado abaixo. Ele visualiza a performance do modelo ao longo do tempo, mostrando a aderência das previsões aos dados reais e a abrangência do intervalo de confiança.



<div align="center">
 <sub>Figura 27 - Prophet</sub><br><br>
 <img src="../assets/prophet_previsao.png" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>
#### 4.4.4 Modelo Árvore de Decisão

A Árvore de Decisão foi selecionada como modelo candidato devido à sua capacidade de interpretabilidade e simplicidade, características essenciais para análises de negócios onde a transparência das decisões é fundamental. Este algoritmo é particularmente valioso no contexto de previsão de fretes por permitir identificar claramente quais variáveis exercem maior influência na formação dos preços e como essas variáveis interagem entre si.

As árvores de decisão apresentam diversas vantagens, sendo amplamente reconhecidas pela sua alta interpretabilidade, já que permitem visualizar o processo de decisão de forma clara por meio de regras simples do tipo se-então. Além disso, destacam-se pela facilidade de implementação, pois não exigem um pré-processamento complexo dos dados, e pela capacidade de lidar com dados heterogêneos, trabalhando de maneira natural tanto com variáveis categóricas quanto numéricas. Outro ponto importante é a detecção automática de interações entre variáveis, dispensando a necessidade de defini-las previamente. Por fim, esse tipo de modelo mostra robustez em relação a outliers, sendo menos sensível a valores extremos quando comparado a modelos lineares.

A Árvore de Decisão constrói um modelo preditivo através da divisão recursiva do espaço de features, criando uma estrutura hierárquica de decisões. O algoritmo busca, a cada divisão, maximizar a homogeneidade dos grupos resultantes em relação à variável alvo.


O algoritmo seleciona recursivamente a melhor divisão através da maximização da redução da impureza:

$$\Delta = Impureza_{pai} - \sum_{j} \frac{n_j}{n} \times Impureza_{filho_j}$$

Onde $n_j$ é o número de amostras no filho $j$ e $n$ é o número total de amostras no nó pai.

### Como foi Aplicado?

As bibliotecas necessárias foram essas a seguir:

```python
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.tree import DecisionTreeRegressor
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
import shap
```


Para preparação dos dados, foi criada uma cópia do DataFrame tratado (`df_tree`) para garantir a integridade dos dados originais. As features selecionadas incluíram Volume graneis sólidos, mês, ano e variáveis categóricas codificadas, excluindo fornecedores para evitar overfitting a entidades específicas.

**Pipeline de pré-processamento:**
```python
preprocessor = ColumnTransformer(
    transformers=[
        ('num', StandardScaler(), num_cols),
        ('cat', OneHotEncoder(handle_unknown='ignore'), cat_cols)
    ])

pipeline = Pipeline(steps=[
    ('preprocessor', preprocessor),
    ('regressor', DecisionTreeRegressor(random_state=42))
])
```

### Implementação de Hiperparâmetros

Foi utilizado o GridSearchCV com validação cruzada de 5 folds para busca exaustiva dos melhores hiperparâmetros[9][10]. Este método foi escolhido por garantir que todas as combinações sejam testadas sistematicamente, proporcionando resultados mais confiáveis e robustos para o modelo final.

```python
# Definição dos hiperparâmetros para teste
param_grid = {
    'regressor__max_depth': [None, 5, 10, 15, 20, 25],
    'regressor__min_samples_split': [2, 5, 10, 15],
    'regressor__min_samples_leaf': [1, 2, 4, 6, 8],
    'regressor__criterion': ['squared_error', 'absolute_error', 'friedman_mse']
}

# Grid Search com validação cruzada
grid_search = GridSearchCV(
    pipeline,
    param_grid,
    cv=5,
    scoring='neg_mean_absolute_error',
    n_jobs=-1,
    verbose=1
)

# Treinamento com otimização
grid_search.fit(X_train, y_train)

# Melhores parâmetros encontrados
print("Melhores parâmetros:", grid_search.best_params_)
print("Melhor score MAE:", -grid_search.best_score_)
```

A seleção dos hiperparâmetros para a Árvore de Decisão segue recomendações consolidadas na literatura de aprendizado de máquina (Breiman et al., 1984; James et al., 2013). Os parâmetros escolhidos visam equilibrar complexidade do modelo com capacidade de generalização:

- **max_depth [None, 5, 10, 15, 20, 25]:** Valores baixos (5, 10) previnem overfitting criando árvores simples, enquanto valores maiores (20, 25) permitem capturar padrões mais complexos. O valor None permite crescimento ilimitado para comparação. Esta faixa equilibra simplicidade e expressividade do modelo.

- **min_samples_split [2, 5, 10, 15]:** Valores menores (2, 5) permitem divisões mais detalhadas mas podem gerar overfitting; valores maiores (10, 15) criam modelos mais robustos mas podem perder nuances importantes. Esta faixa foi escolhida para encontrar o equilíbrio ideal.

- **min_samples_leaf [1, 2, 4, 6, 8]:** Controla o tamanho mínimo das folhas terminais. Valores menores capturam detalhes finos dos dados, enquanto valores maiores garantem que cada predição seja baseada em evidência suficiente, reduzindo variância do modelo.

- **criterion ['squared_error', 'absolute_error', 'friedman_mse']:** Diferentes critérios de divisão para avaliar qual melhor se adapta aos dados de frete. O 'squared_error' é padrão para regressão, 'absolute_error' é mais robusto a outliers, e 'friedman_mse' oferece uma variação melhorada do MSE.


A partir disso os melhores hiperparâmetros encontrados pela validação cruzada foram aplicados ao modelo final e resultaram nas métricas abaixo.


**Resultados das Métricas:**


| Conjunto | MAE | RMSE | R² |
|----------|-----|------|----|
| Treino | 490.485114  | 771.742647 | 0.863354 |
| Teste | 529.294044 | 858.389611 | 0.835378 |


Fonte: material produzido pelos autores (2025).


O R² (Treino = 0.863, Teste = 0.835) explica aproximadamente 86% da variabilidade no conjunto de treino e 84% no teste. A pequena diferença indica boa capacidade de generalização sem overfitting significativo. O MAE (Treino = R$ 490, Teste = R$ 529) é relativamente baixo e consistente entre os conjuntos, indicando previsões confiáveis com desvio médio de cerca de R$ 500.

Considerando RMSE vs MAE a diferença moderada entre RMSE e MAE sugere presença de alguns outliers, mas sem dominância de erros extremos, demonstrando robustez do modelo.

### Gráficos Relevantes da Árvore de Decisão

Durante o desenvolvimento do modelo de Árvore de Decisão, foram gerados gráficos específicos que demonstram o desempenho e as características deste algoritmo. O gráfico abaixo mostra a aderência das previsões da Árvore de Decisão aos valores reais, demonstrando a capacidade do modelo:



<div align="center">
 <sub>Figura 28 - Arvore de decisão</sub><br><br>
 <img src="../assets/arvoreReaisvsprevisto.jpeg" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>

O scatter plot revela uma correlação positiva entre os valores reais e previstos, com a maioria dos pontos concentrados próximos à linha diagonal ideal (onde previsão = valor real). A dispersão dos pontos indica que o modelo consegue capturar a tendência geral dos dados, embora apresente algumas variações para valores extremos. A concentração de pontos na região central do gráfico (entre R$ 3.000 e R$ 7.000) demonstra que o modelo é mais preciso nesta faixa de valores, que corresponde à maior parte dos registros do dataset.

 O histograma dos resíduos abaixo mostra uma distribuição aproximadamente centrada em zero, o que é desejável em modelos de regressão. A forma da distribuição apresenta uma leve assimetria, com uma concentração maior de erros pequenos (próximos a zero) e algumas caudas que se estendem para valores positivos e negativos mais extremos. Esta distribuição indica que o modelo não possui viés sistemático significativo, pois os erros positivos e negativos se equilibram. A presença de alguns resíduos mais extremos sugere que o modelo pode ter dificuldades com casos atípicos ou outliers, o que é característico das Árvores de Decisão.


<div align="center">
 <sub>Figura 30 - Grafico de redíduos</sub><br><br>
 <img src="../assets/residuoArvoreDecisao.jpeg" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>

O modelo de Árvore de Decisão demonstrou um desempenho sólido na previsão de valores de frete, com métricas que indicam boa capacidade de generalização. A diferença entre as métricas de treino e teste sugere um nível apropriado de complexidade, evitando tanto underfitting quanto overfitting significativo.

Após o desenvolvimento do modelo, foi feito o seguinte script para a avaliação da importancia das features no modelo: 

```python
# Extração do modelo otimizado
best_model = grid_search.best_estimator_

# Análise de importância das features
feature_importance = best_model.named_steps['regressor'].feature_importances_
feature_names = best_model.named_steps['preprocessor'].get_feature_names_out()

# Criação de DataFrame para visualização
importance_df = pd.DataFrame({
    'feature': feature_names,
    'importance': feature_importance
}).sort_values('importance', ascending=False)

print("Top 10 Features mais importantes:")
print(importance_df.head(10))
```

A análise da importância das features revelou quais variáveis exercem maior influência na determinação dos preços de frete:
1. **Volume graneis sólidos:** Confirmou-se como fator determinante, alinhado com a lógica de negócio
2. **Variáveis temporais (mês, ano):** Capturam efeitos sazonais importantes
3. **Variáveis de rota:** Refletem diferenças regionais e de distância


Para uma análise mais profunda dessa relação das variáveis no desempenho do modelo, foi feito o SHAP (SHapley Additive exPlanations), para proporcionar transparência total sobre como o modelo de Árvore de Decisão toma suas decisões. Esta ferramenta é fundamental para explicabilidade, especialmente útil no contexto de previsão de preços de frete, permitindo compreender a importância global das features, contribuição individual,os padrões de influência e as interações complexas: Como diferentes features interagem entre si para gerar as previsões finais.

<div align="center">
 <sub>Figura 31 - SHAP</sub><br><br>
 <img src="../assets/shapArvoredecisaoFeatures.jpeg" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>

A análise SHAP revelou que o Volume de granéis sólidos se confirma como o fator mais determinante no preço do frete. Quando se fala de Variáveis temporais (mês, ano) capturam efeitos sazonais importantes e as variáveis de rota específicas têm impactos significativos e diferenciados.  

Para o contexto de transporte de calcário e gesso, essa análise é particularmente valiosa pois permite identificar os principais direcionadores de custo e entender como fatores como volume, sazonalidade e rotas específicas influenciam o preço final do frete. Esta transparência permite que gestores da ATVOS compreendam exatamente quais fatores estão direcionando os custos de frete, facilitando negociações mais informadas e estratégias de otimização logística.


#### 4.4.5 Modelos não supervisionados (adicionais)

Essa seção tem o objetivo de aplicar clustering não supervisionado nos dados de transporte (CT-e), agrupando-os em faixas de preço.Isso ajuda a identificar padrões de precificação e categorizar faixas de valor. Foram desenvolvidos dois modelos com diferentes features para comaprar os resultados.

**4.4.5.1 Justificativa para a definição do K do modelo**
O uso do método do cotovelo permitiu determinar de forma criteriosa o número ideal de clusters, equilibrando complexidade e representatividade dos dados. Ao analisar a inércia, que mede a soma das distâncias quadráticas entre os pontos e seus centróides, foi possível identificar o ponto de inflexão em que adicionar novos clusters traz ganhos  insignificantes. Essa abordagem evita subsegmentação, que ocorreria ao escolher poucos clusters e misturaria grupos distintos, comprometendo a granularidade da análise, e também evita supersegmentação, que surgiria ao optar por muitos clusters, gerando fragmentações artificiais e dificultando a interpretação prática dos resultados. Assim, o método do cotovelo garante que os clusters formados reflitam padrões reais nos dados, facilitando a categorização consistente de faixas de preço e permitindo insights mais confiáveis para decisões estratégicas.

```python
inertia = []
Ks = range(2, 11)
for k in Ks:
    km = MiniBatchKMeans(n_clusters=k, random_state=42, batch_size=10000)
    km.fit(df_cluster)
    inertia.append(km.inertia_)
    print(f"K={k}, Inertia={km.inertia_:.4f}")
  
# Plot do cotovelo
plt.figure(figsize=(8,5))
plt.plot(Ks, inertia, "-o")
plt.xlabel("Número de clusters (K)")
plt.ylabel("Inertia")
plt.title("Escolha do K pelo método do cotovelo")
plt.grid(True)
plt.show()
```
A plotagem do grafico do método do cotovelo ajuda a identificar esse momentode inflexão do gráfico. Dessa forma identificamos que o valor de K, o lugar do "cotovelo" no gráfico, se encontra no número 3.


<div align="center">
 <sub>Figura 32 - Número de Ks</sub><br><br>
 <img src="../assets/kmeans.png" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>


Como o seguinte resultado e cálculo de Inertia, o qual mostra como a compactação dos pontos em torno dos centróides melhora à medida que aumentamos o número de clusters (K). Observa-se que a inércia diminui continuamente, mas a queda mais significativa acontece entre K=2 e K=3, indicando que nesse ponto os clusters passam a representar bem a estrutura dos dados. A partir de K=4, as reduções tornam-se cada vez menos relevantes, caracterizando o chamado método do cotovelo. Por isso, conclui-se que o melhor número de clusters é K=3, pois equilibra simplicidade e qualidade de agrupamento.

```python
K=2, Inertia=13790797836.6598
K=3, Inertia=5294313552.8942
K=4, Inertia=2825768508.5348
K=5, Inertia=1423662236.7531
K=6, Inertia=1148723310.3068
K=7, Inertia=958507331.5105
K=8, Inertia=749041157.3866
K=9, Inertia=703077953.2336
K=10, Inertia=526692127.3153

Melhor número de clusters (K): 3
```
**4.4.5.2 Programação do 1º modelo K-Means** 

Esse modelo tem o objetivo de agrupar em faixas de preço a partir da relação entre Valor CT-e e Distância percorrida (KM).  Essas ações foram fundamentais porque permitiram organizar um grande volume de informações de transporte em faixas de preço claras e interpretáveis, facilitando a análise de padrões e a tomada de decisão. 

**Como foi feito?**

Utilizamos o MiniBatchKMeans do sklearn, uma versão mais eficiente do KMeans para grandes conjuntos de dados, pois usa pequenos lotes (batches) para atualizar os centróides. Isso reduz o custo computacional sem perder significativamente a qualidade dos clusters.

```python
from sklearn.cluster import MiniBatchKMeans
```

Selecionamos apenas as colunas relevantes para a clusterização que nesse caso são as do valor do frete (Valor CT-e) e distância percorrida (Distância KM), removendo valroes ausentes por garantia  para que o algoritmo de clustering não falhe ou produza resultados incorretos devido a dados faltantes. 

```python
df_cluster = df_tratado[["Valor CT-e", "Distância KM"]].dropna()
```

Com o valor definido pelo método do cotovelo de k=3, equilibrando complexidade do modelo e representatividade dos dados.

```python
best_k = 3
print(f"Melhor número de clusters (K): {best_k}")
```

Com esse preparamento dados, pode-se fazer o treinamento do modelo final usando o número de clusters definido. O método fit_predict calcula os centróides e atribui cada ponto ao seu cluster. Para uma melhor análise dessas faixas de preço foi associado cada registro ao seu cluster e posterior categorização das faixas de preço. Assim, calculou-se os valores mínimo, máximo e a média do Valor CT-e em cada cluster para entender a distribuição de preços dentro de cada grupo.

```python
final_kmeans = MiniBatchKMeans(n_clusters=best_k, random_state=42, batch_size=10000)
clusters = final_kmeans.fit_predict(df_cluster)

df_cluster["faixa_preco"] = clusters

faixas = []
for i in range(best_k):
    cluster_values = df_cluster.loc[df_cluster["faixa_preco"] == i, "Valor CT-e"]
    faixas.append({
        "Cluster": i,
        "Min": cluster_values.min(),
        "Max": cluster_values.max(),
        "Centro": cluster_values.mean()
    })

```

Quando se fala de faixa de preços, se torna  uma boa conduta a decisão de ordenar os clusters pelas médias de valor, trazendo uma interpretação prática e intuitiva. Isso transforma a clusterização em faixas de preço que podem ser usadas para precificação, negociação e identificação de anomalias. Quando não ordenado, o MiniBatchKMeans atribui os números dos clusters de forma aleatória. Por exemplo, o cluster 2 pode ser o mais barato e o cluster 0 o mais caro. Isso gera confusão, porque os rótulos não têm relação direta com o valor. Dessa forma, não é necessário para rodar o modelo, mas é importante para dar sentido de negócio e transformar os clusters em algo útil e comunicável.

```python
faixas_df = pd.DataFrame(faixas).sort_values("Centro").reset_index(drop=True)
faixas_df["Cluster"] = faixas_df.index

cluster_mapping = {old:new for old, new in zip(range(best_k), faixas_df["Cluster"])}
df_cluster["faixa_preco"] = df_cluster["faixa_preco"].map(cluster_mapping)
```

Na imagem abaixo feita a visualização da clusterização, permitindo observar como os clusters se distribuem em relação ao valor e à distância, facilitando a interpretação das faixas de preço e a validação visual da clusterização. Os centróides são destacados para mostrar a posição média de cada cluster.


<div align="center">
 <sub>Figura 33 - Clusters</sub><br><br>
 <img src="../assets/clusters_1.jpeg" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>

**Métricas e Resultados**

O Davies–Bouldin Index (DBI) é uma métrica usada para avaliar a qualidade de clusters em modelos de aprendizado não supervisionado, como o KMeans. Ele mede o quão bem separados e compactos os clusters estão, combinando duas características: Dispersão intra-cluster, quão próximos os pontos estão do centro de seu próprio cluster; Distância inter-cluster, quão distantes estão os centros de diferentes clusters.

O valor de Davies–Bouldin Index de 0.4773 indica que o modelo de clustering está apresentando uma boa performance, com clusters relativamente compactos e bem separados entre si. Isso significa que os pontos dentro de cada cluster estão próximos do centro do cluster, enquanto os centros dos clusters estão suficientemente distantes uns dos outros, reduzindo sobreposição. Em termos práticos, esse resultado sugere que a segmentação realizada pelo modelo é coerente e consistente, sendo capaz de distinguir grupos distintos de observações, tornando os clusters identificados significativos para análise do “Valor CT-e” e “Distância KM”.

Em termos práticos:

0 → excelente separação e compactação

1 → clusters razoáveis

maior que 2 → clusters sobrepostos ou muito dispersos


```python
from sklearn.metrics import davies_bouldin_score

# df_cluster contém as colunas usadas no clustering
X = df_cluster[["Valor CT-e", "Distância KM"]].values

# Labels dos clusters
labels = df_cluster["faixa_preco"].values

# Calcular Davies-Bouldin Index
db_index = davies_bouldin_score(X, labels)
print(f"Davies-Bouldin Index: {db_index:.4f}")
```

Então 0.4773 é um ótimo resultado, especialmente para dados reais, que quase nunca são perfeitamente separados. 

Dessa forma, a aplicação do MiniBatchKMeans resultou na definição de três clusters bem delimitados, evidenciando padrões consistentes entre o Valor CT-e e a Distância percorrida (KM). O número de grupos escolhido pelo método do cotovelo garantiu um equilíbrio entre complexidade do modelo e qualidade do ajuste, refletida pela redução significativa da inércia até o ponto de inflexão. A ordenação dos clusters pelo centroide médio permitiu interpretar os grupos como faixas progressivas de preço, assegurando coerência analítica. As faixas definidas apresentaram os seguintes valores: 

Cluster 0 – Min: R$5,83, Max: R$2682, Centro: R$1210,6;

Cluster 1 – Min: R$2683,5, Max: R$ 5642, Centro: R$4220,3;

Cluster 2 – Min: R$5626,8, Max: R$10800, Centro: R$7168,8.

A visualização gráfica confirmou a separação adequada dos pontos em relação aos centroides, validando a robustez do modelo e demonstrando que a clusterização gerou agrupamentos estatisticamente significativos e interpretáveis, fornecendo uma base sólida para análises e decisões futuras.

**4.4.6.3 Programação do 2º modelo K-Means** 

**Motivação para escolha do modelo**

O modelo K-Means foi selecionado por sua simplicidade, rapidez e capacidade de agrupar registros similares de fretes, permitindo identificar padrões sazonais e períodos de pico de valor. Sua interpretação direta facilita análises de sazonalidade e volume, essenciais para entender as variáveis que influenciam o aumento do frete. O principal objetivo do modelo é identificar os períodos de pico de frete, compreender em quais safras os valores tendem a ser maiores e analisar quais variáveis interferem no aumento desses valores, com foco especial na sazonalidade.

**Funcionamento do algoritmo**

O K-Means agrupa os fretes em K clusters com base na similaridade das suas características, como Valor CT-e, Volume de graneis, mês, dia e ano. Inicialmente, são escolhidos aleatoriamente os centroides de cada cluster. Cada frete é atribuído ao cluster cujo centroide está mais próximo, utilizando a distância euclidiana:

$$
d(x_i, \mu_k) = \sqrt{\sum_{j=1}^{m} (x_{ij} - \mu_{kj})^2}
$$

onde $x_i$ representa um registro, $\mu_k$ o centroide do cluster $k$, e $m$ o número de variáveis analisadas. Após a atribuição, os centroides são recalculados como a média dos pontos pertencentes a cada cluster:

$$
\mu_k = \frac{1}{|C_k|} \sum_{x_i \in C_k} x_i
$$

O processo se repete até que os centroides não mudem significativamente ou seja atingido o número máximo de iterações. Como resultado, cada registro recebe um rótulo de cluster, permitindo analisar médias de frete, volumes e sazonalidade por grupo.

Em resumo, K-Means agrupa os fretes de acordo com suas semelhanças, facilitando a identificação de padrões sazonais e picos de valor. O algoritmo ajusta iterativamente os centroides até que cada registro esteja no cluster mais próximo, promovendo uma análise interpretável das variáveis que impactam o valor do frete.

**Aplicação prática**

Foram selecionadas as variáveis mais relevantes do dataset: Valor CT-e, MODAL AJUSTADO, Volume de graneis, mês, ano e dia. As variáveis numéricas foram normalizadas com `StandardScaler`, enquanto a variável categórica MODAL AJUSTADO foi convertida em dummies para inclusão no modelo.

A escolha da melhor configuração do K-Means foi feita através de uma busca manual de hiperparâmetros, testando diferentes combinações de `n_clusters`, `n_init` e `max_iter`, avaliadas pelo Silhouette Score, métrica que mede a coesão e separação dos clusters. Valores mais próximos de 1 indicam melhor separação dos grupos.

Após a clusterização, foram criadas colunas adicionais para contextualização do negócio:

* Periodo Safra: indica se o frete pertence a uma safra de soja (fevereiro a maio), milho (julho a setembro) ou está fora da safra.
* Pico de Safra: identifica registros que correspondem a picos de frete dentro dos clusters e períodos de safra.

Essas informações permitem análises detalhadas, como médias de valor de frete por cluster, distribuição de clusters ao longo dos períodos de safra e contagem de fretes em picos de safra.


**Resultados e visualizações**

As análises visuais incluem:

* Clusters em 2D com PCA: redução das dimensões para duas componentes principais, permitindo observar graficamente a separação dos clusters.

```python
pca = PCA(n_components=2)
coords = pca.fit_transform(X_scaled)
plt.scatter(coords[:,0], coords[:,1], c=df_km["Cluster"], cmap="viridis")
plt.show()
```

<div align="center">
 <sub>Figura 34 - PCA</sub><br><br>
 <img src="../assets/grafico_divisaoCluster.png" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>

* Valor médio de frete por cluster: mostra diferentes níveis de preço por grupo.

```python
mean_by_cluster = df_km.groupby('Cluster')['Valor CT-e'].mean()
mean_by_cluster.plot(kind='bar')
```


<div align="center">
 <sub>Figura 35 - Preço médio por cluster</sub><br><br>
 <img src="../assets/grafico_cluster.png" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>

* Composição percentual de períodos de safra por cluster: indica a distribuição dos meses de soja e milho em cada cluster.

```python
ct = pd.crosstab(df_km['Cluster'], df_km['Periodo Safra'], normalize='index') * 100
ct.plot(kind='bar', stacked=True)
```

<div align="center">
 <sub>Figura 36 - Gráfico Divisão dos Clusters por periodo de Safra</sub><br><br>
 <img src="../assets/grafico_safras.png" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>

* Comparação de frete médio em Safra x Fora da Safra: permite observar o impacto da sazonalidade sobre o preço.

```python
media_frete = df_km.groupby("Safra")["Valor CT-e"].mean()
media_frete.plot(kind="bar")
```


<div align="center">
 <sub>Figura 37 - Gráfico preço médio do frete no período de safra</sub><br><br>
 <img src="../assets/grafico_preçoSafra.png" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>

**Conclusão**

O modelo K-Means permite identificar padrões sazonais, períodos de pico e compreender quais variáveis impactam o valor dos fretes, oferecendo insights estratégicos para gestão logística e tomada de decisão. A combinação de clusterização, PCA e análise SHAP cria uma visão completa e interpretável do comportamento dos fretes ao longo do tempo.


**4.4.7 Comparação dos Modelos** 

A comparação entre os modelos teve como objetivo avaliar o desempenho das diferentes abordagens na previsão do preço do frete. Para isso, foram consideradas duas métricas principais, escolhidas não apenas por seu uso em problemas de regressão, mas também por sua relevância direta para o contexto logístico e financeiro deste projeto. O MAE (Mean Absolute Error) representa o erro absoluto médio entre os valores previstos e observados, o que significa, na prática, o quanto o modelo erra em média em termos monetários a cada previsão de frete. Esse indicador é essencial porque se conecta diretamente ao impacto econômico: um erro médio elevado pode gerar distorções significativas em negociações, planejamento de custos e definição de margens. Já o R² (Coeficiente de Determinação) mede a proporção da variância da variável resposta explicada pelo modelo. Em termos simples, indica o quanto o modelo consegue capturar os fatores que de fato explicam a variação dos preços de frete. No contexto da ATVOS, isso é fundamental porque o preço não depende de um único fator, mas de uma combinação de elementos como volume transportado, rotas específicas e sazonalidade. Assim, o R² garante que estamos lidando com um modelo capaz de compreender a dinâmica complexa do setor, enquanto o MAE traduz esse desempenho em um impacto financeiro tangível.

**Comparação entre modelos:**

| Modelo            | MAE       | R²    |
| ----------------- | --------- | ----- |
| Random Forest     | 322.11    | 0.92  |
| XGBoost           | 356.30    | 0.90  |
| Árvore de Decisão | 529.29    | 0.83  |
| Gradient Boosting | 592.00    | 0.919 |
| Prophet           | 1,138,975 | 0.71  |


Fonte: material produzido pelos autores (2025).

Os resultados mostram que os modelos de árvores mais sofisticados tiveram o melhor desempenho. O Random Forest apresentou o menor erro médio absoluto, em torno de 322, e um R² de 0.92, indicando alta precisão nas previsões e grande capacidade de explicar a variação dos preços de frete. O XGBoost também obteve resultados muito satisfatórios, com erro médio próximo de 356 e R² de 0.90. Apesar de não termos aplicado SHAP a esse modelo, a literatura e a própria estrutura do algoritmo sugerem que sua boa performance decorre da habilidade em capturar interações complexas entre variáveis e padrões de sazonalidade.

A Árvore de Decisão simples teve desempenho inferior em relação aos modelos mais avançados, mas ainda consistente, com MAE de 529 e R² de 0.83. A interpretação com SHAP nesse caso deixou claro que a previsão se apoia fortemente no volume transportado como principal variável explicativa, seguido pelas diferentes rotas, o que confirma a importância desses fatores, mesmo em um modelo menos sofisticado.

O Gradient Boosting apresentou um resultado interessante. Quando as variáveis de rotas foram incluídas como variável, o modelo alcançou MAE de 592 e R² de 0.919, valores comparáveis ao Random Forest. Entretanto, quando elas foram retiradas, a performance despencou (R² de apenas 0.61 e MAE superior a 1.100), evidenciando que as rotas são absolutamente determinantes para a explicação do preço do frete. A análise via SHAP confirmou que as rotas aparecem como umas das principais variáveis, explicando diferenças regionais e de trajetos; ficando atrás apenas do volume que se destaca como a primeira variável mais importante.

O Prophet, por sua vez, mostrou limitações expressivas no contexto estudado. Embora tenha obtido um R² razoável de 0.71, seu MAE ultrapassou 1,1 milhão, tornando inviável sua utilização prática. Essa discrepância é explicada principalmente pelo fato de o Prophet trabalhar exclusivamente com a dimensão temporal da série. Como a base de teste cobria um período curto, o modelo teve dificuldade em captar padrões de sazonalidade e ciclos robustos. 

A análise com SHAP foi particularmente útil para compreender o comportamento interno dos modelos que a suportam. Em todos os casos aplicados, o volume de granéis sólidos emergiu como a variável mais relevante, confirmando seu papel central na formação do preço. Logo em seguida, as rotas se destacaram como a segunda variável mais importante, reforçando que fatores logísticos espaciais também são cruciais. Isso demonstra que os melhores modelos não apenas alcançam métricas superiores, mas também estão alinhados com a lógica do setor, em que o volume transportado e a rota escolhida são os principais determinantes do custo do frete.

Em síntese, a comparação mostra que os modelos baseados em árvores mais avançados, especialmente o Random Forest e o Gradient Boosting com volume incluído, são os mais adequados para previsão de fretes. Além de apresentarem baixo erro e elevado poder explicativo, permitem análises interpretativas que confirmam o papel central das variáveis estruturais e logísticas, oferecendo suporte tanto para decisões operacionais quanto para o planejamento estratégico.

### 4.5. Avaliação

 A solução final desenvolvida pelo grupo foi um modelo preditivo baseado no algoritmo XGBoosting, uma versão otimizada do Gradient Boosting. A escolha pelo XGBoost foi motivada pela necessidade de um modelo robusto, eficiente e escalável, capaz de lidar com um volume considerável de dados e de capturar relações complexas entre variáveis logísticas, como distância, tipo de carga, sazonalidade e região de entrega. Diferentemente de modelos mais simples, o XGBoost utiliza uma abordagem baseada em árvores de decisão sequenciais, onde cada nova árvore busca corrigir os erros da anterior, resultando em previsões cada vez mais precisas. Além disso, sua estrutura paralelizável e regularizada o torna mais rápido e menos suscetível a superajustes, o que é essencial em um ambiente corporativo como o da Atvos, onde a confiabilidade do modelo impacta diretamente nas decisões estratégicas e financeiras.

O desempenho do modelo demonstrou resultados consistentes, com um R² de 0,90 (indicando forte poder explicativo) e um erro médio absoluto (MAE) de 315,30, valores que mostram excelente aderência às variações reais dos custos de frete. Isso permite que a Atvos estime valores futuros de transporte com alto grau de precisão e confiança.

Se pararmos apra analisarmos as personas em questão, pode-se observar que: para João Ribeiro (Gerente de Suprimentos), o modelo fornece estimativas objetivas e baseadas em dados, reduzindo a dependência de percepções subjetivas durante as negociações com transportadoras. Com previsões confiáveis, o João pode identificar valores acima da média de mercado e negociar com mais segurança, fortalecendo a posição da Atvos frente à concorrência; Para Carla Menezes (Analista de Custos), as projeções automatizadas substituem cálculos manuais e reduzem erros, permitindo que ela tenha maior embasamento técnico para justificar custos e propor ajustes; Para Roberto Lima (Coordenador de Transportes Terceirizados), embora o modelo reduza a margem de flexibilidade nas negociações, ele também cria um ambiente de maior estabilidade e previsibilidade, permitindo a construção de contratos mais equilibrados e sustentáveis a longo prazo, diminuindo as incertezas para ambas as partes. 

O XGBoost, embora seja um modelo complexo, oferece importantes recursos de interpretabilidade. Aplicar o SHAP (SHapley Additive exPlanations) em modelos XGBoost é fundamental para interpretar e compreender o impacto de cada variável na previsão do modelo. Diferentemente de técnicas tradicionais de importância de features, o SHAP fornece uma explicação consistente e local para cada previsão, mostrando quanto cada feature contribui para o resultado em nível individual. Os dois gráficos abaixo trazem esse estudo:


<div align="center">
 <sub>Figura 38 - SHAP Summary Plot - XGBoost (Impacto das Features nas Previsões)</sub><br><br>
 <img src="../assets/shap1_xg.jpeg" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>


<div align="center">
 <sub>Figura 39 - SHAP Feature Importance - XGBoost (Importância Média Absoluta)</sub><br><br>
 <img src="../assets/shap2_xg.jpeg" alt="Gráfico"><br>
 <sup>Fonte: Elaborado pelos autores (2025)</sup>
</div>
<br>

Isso permite não apenas identificar quais variáveis têm maior influência sobre o alvo, mas também justificar hipóteses levantadas durante a fase de exploração de dados, validando, por exemplo, relações observadas entre variáveis e comportamentos esperados.

Assim, com base nesses resultados obtidos, foi possível validar as hipóteses iniciais:


**Validação das hipóteses:**

| Hipótese | Status | 
|----------|---------|
| H1: Custo varia por destino | **CONFIRMADA** | 
| H2: Sazonalidade impacta preços | **CONFIRMADA** | 
| H3: Volume tem relação não-linear | **CONFIRMADA** | 
Fonte: material autoral, 2025.


A **Hipótese 1** foi plenamente confirmada, pois a análise conjunta dos dois gráficos confirma que o destino exerce influência sobre o custo, ainda que de forma secundária e localizada. No gráfico de importância média, as rotas aparecem com peso intermediário, indicando que são relevantes para as previsões do modelo, embora não sejam determinantes como outras variáveis. Já no summary plot, observa-se que o impacto das rotas está concentrado próximo de zero, com alguns destinos específicos deslocando os valores para cima ou para baixo, revelando heterogeneidade entre as rotas. Isso sugere que não há um padrão único de efeito: algumas rotas aumentam o custo, outras reduzem, refletindo características logísticas distintas. Assim, a hipótese de que o custo varia por destino é confirmada de maneira parcial e contextual, dependendo fortemente da rota considerada.

A **Hipótese 2** também se mostrou verdadeira, já que os dois gráficos mostram que as variáveis temporais, especialmente o ano, têm influência presente, porém limitada sobre o custo. A importância média dos fatores sazonais é baixa, o que sugere que não são o principal determinante de preço. No entanto, o summary plot traz uma informação adicional relevante: há um padrão de aumento dos custos ao longo dos anos, com valores mais recentes associados a impactos positivos na previsão. 

A **Hipótese 3** foi validada, já que os gráficos deixam claro que o volume é a variável mais importante para o modelo e apresenta um comportamento marcadamente não-linear. No gráfico de importância média, o volume se destaca amplamente em relação a todas as outras variáveis, evidenciando que ele explica a maior parte da variação no custo. Já no summary plot, essa dominância se manifesta com ampla dispersão de valores SHAP e uma transição clara de impactos negativos para positivos conforme o volume aumenta, reforçando a existência de pontos de inflexão e efeitos não proporcionais. Isso indica que volumes baixos reduzem custos, enquanto volumes altos elevam significativamente o valor previsto, possivelmente por limitações logísticas ou mudanças de faixas de tributação. Dessa forma, a hipótese é fortemente confirmada, com o volume se mostrando o principal fator explicativo e com efeito não-linear evidente.

Esses resultados demonstram que o modelo XGBoost não apenas apresenta alta precisão preditiva, mas também captura adequadamente os padrões de negócio identificados na fase exploratória, validando sua aplicabilidade prática para a otimização de custos logísticos da Atvos.



**Plano de Contingência para o modelo:**

Para garantir a robustez operacional do modelo preditivo, foi desenvolvido um plano de contingência estruturado que aborda diferentes cenários de falha:

1. **Monitoramento contínuo de performance:** quando o erro médio absoluto (MAE) ultrapassar 20% do valor esperado ou quando o R² cair abaixo de 0,85 especialistas devem analisar. 

2. **Validação cruzada com dados externos:** Comparação mensal das previsões com índices de mercado (como variação do diesel, safras agrícolas e indicadores de frete rodoviário) para identificar desvios sistemáticos que possam indicar mudanças estruturais não capturadas pelo modelo.

3. **Protocolo de retreinamento:** Caso o modelo apresente degradação por mais de 30 dias consecutivos, deverá ser feito um retreinamento com dados atualizados, incluindo novos fornecedores, rotas e condições de mercado.

4. **Sistema de aprovação humana:** Para previsões que se desviem mais de 25% da média histórica, será necessária uma validação manual da equipe de suprimentos antes de disponibilizar a estimativa.

## <a name="c5"></a>5. Conclusões e Recomendações

O desenvolvimento deste projeto possibilitou uma análise abrangente dos fatores que influenciam a formação do preço do frete inbound na Atvos. A trajetória percorrida envolveu desde a compreensão do problema de negócio até a construção e avaliação de modelos preditivos, permitindo a geração de insights relevantes tanto no campo técnico quanto estratégico.

### 5.1 Principais Resultados
As análises realizadas confirmaram que variáveis como sazonalidade agrícola, volume transportado, unidade de destino e tipo de insumo exercem influência significativa sobre o valor do frete. Evidenciou-se que períodos de safra de grãos, como milho e soja, elevam os custos logísticos em função da disputa por frota disponível.
Do ponto de vista preditivo, o modelo de XGBoosting destacou-se como a alternativa mais robusta, apresentando elevados índices de explicação da variância (R² em torno de 0,90 em determinados cenários) e erros médios reduzidos (MAE próximo de R$ 356 e RMSE em patamar igualmente competitivo). A inclusão de variáveis referentes às rotas aumentou ainda mais o poder preditivo do modelo, revelando a importância da dimensão geográfica e logística na precificação dos transportes.

### 5.2 Recomendações de Uso
Diante dos resultados obtidos, recomenda-se que a Atvos adote o modelo preditivo como ferramenta de apoio à negociação e planejamento logístico. Sua utilização pode fornecer subsídios concretos para identificar faixas de preço justas, selecionar fornecedores mais competitivos e antecipar oscilações sazonais.
Além disso, o modelo pode apoiar o planejamento financeiro, ao oferecer maior previsibilidade de custos e contribuir para uma alocação mais eficiente de recursos. Outro ponto relevante é a possibilidade de explorar rotas alternativas e fretes de retorno, o que pode gerar reduções adicionais de despesas e ganhos em sustentabilidade logística.
Para que tais benefícios sejam perenes, é essencial implementar um processo de monitoramento contínuo do modelo, ajustando-o periodicamente a novas condições de mercado, safras e fornecedores.

### 5.3 Dimensão Organizacional e Humana
A implementação de modelos preditivos impacta não apenas os números, mas também a dinâmica organizacional. No caso da Atvos:

- Para João Ribeiro (Gerente de Suprimentos), o modelo oferece maior segurança e fundamentação em suas negociações, reduzindo decisões baseadas apenas na intuição.

- Para Carla Menezes (Analista de Custos), a solução representa eficiência e confiabilidade nos relatórios de acompanhamento de despesas.

- Para Roberto Lima (Coordenador de Transportadora), o modelo reduz margens de  negociação em períodos de alta, mas, ao mesmo tempo, promove maior transparência e estabilidade no mercado.

Dessa forma, recomenda-se que a Atvos invista em capacitação e sensibilização das equipes, assegurando que o modelo seja compreendido e utilizado como aliado estratégico, e não como substituto da experiência profissional.

### 5.4 Recomendações Éticas e Estratégicas
É fundamental reforçar a observância da LGPD e da política de privacidade estabelecida no projeto, garantindo a proteção dos dados sensíveis utilizados no processo de modelagem. Além disso, cabe ressaltar que, embora o modelo apresente alto desempenho, ele não deve ser interpretado como uma “verdade absoluta”, mas como uma ferramenta de apoio, sujeita a fatores externos como variações cambiais, custos de combustíveis e condições climáticas extremas.
Nesse sentido, recomenda-se que o uso do modelo esteja sempre associado a uma análise crítica por parte das equipes, assegurando que decisões sejam tomadas de forma ética, responsável e alinhada aos valores de sustentabilidade e eficiência logística que a Atvos já adota como pilares estratégicos.

### 5.5 Materiais Complementares e Perspectivas Futuras
Como o projeto já conta com um dashboard consolidado para visualização de dados e resultados, as próximas etapas devem se concentrar em ampliar a inteligência e a aplicabilidade da solução. Uma primeira frente importante é a evolução do modelo preditivo. Isso envolve monitorar continuamente possíveis mudanças no padrão dos dados — fenômeno conhecido como deriva de conceito — e estabelecer rotinas de retreinamento periódico, garantindo que as previsões permaneçam precisas ao longo do tempo. Também é possível expandir o escopo atual, que hoje está focado no frete inbound, para incluir o frete outbound, permitindo estimar custos logísticos de exportação e obter uma visão mais completa da cadeia de transporte.

Outro ponto estratégico é a integração do modelo com os sistemas internos da empresa, como o SAP, possibilitando previsões em tempo real e a criação de simuladores de cenários. Assim, gestores poderiam visualizar de forma prática como variações de volume, sazonalidade ou distância impactam diretamente nos custos. A inclusão de alertas automáticos também tornaria o sistema mais proativo, sinalizando oportunidades de frete de retorno ou variações de preço que justifiquem uma renegociação contratual.

Do ponto de vista de tomada de decisão, o dashboard poderia ser enriquecido com indicadores estratégicos, como economia potencial (saving estimado), margens de negociação e variações de preço por fornecedor. Também seria útil adicionar um índice de confiabilidade das previsões, ajudando os usuários a avaliar o grau de confiança em cada estimativa antes de tomar decisões de contratação.

Por fim, uma expansão de escopo relevante seria integrar dados externos — como clima, câmbio, preço do diesel e calendários agrícolas — para tornar as previsões ainda mais robustas. Incorporar estimativas de impacto ambiental das rotas também agregaria valor, permitindo decisões alinhadas às metas de sustentabilidade da empresa. Essas iniciativas transformariam a solução de um painel descritivo em uma plataforma preditiva e estratégica, capaz de apoiar decisões mais assertivas e antecipar movimentos de mercado.

## <a name="c6"></a>6. Referências

[1] ATVOS. Somos a Atvos. Disponível em: https://atvos.com/a-empresa/sobre-a-empresa/. Acesso em: 6 ago. 2025.

[2] ARGUS MEDIA. Brazil producer Atvos weighs SAF entry. Disponível em: https://www.argusmedia.com/en/news-and-insights/latest-market-news/2517946-cop-brazil-producer-atvos-weighs-saf-entry. Acesso em: 8 ago. 2025.

[3] MUBADALA Capital planeja investir mais de US$ 1 bilhão por ano no Brasil, diz presidente da empresa no país. Portal do Agronegócio, [S.l.], 07 maio 2024. Disponível em: https://www.portaldoagronegocio.com.br/gestao-rural/analise-de-mercado/noticias/mubadala-planeja-investir-mais-de-us-1-bilhao-por-ano-no-brasil-diz-presidente-da-empresa-no-pais. Acesso em: 15 ago. 2025.

[4] ATVOS, braço de etanol da Odebrecht, pede recuperação judicial com dívida de R$ 12 bi; BB tem R$ 3,8 bi. SpaceMoney, [S.l.], 30 maio 2019. Disponível em: https://www.spacemoney.com.br/noticias/atvos-braco-de-etanol-da-odebrecht-pede-recuperacao-judicial-com-divid/. Acesso em: 15 ago. 2025.

[5] BRASIL. Lei nº 13.709, de 14 de agosto de 2018. Lei Geral de Proteção de Dados Pessoais – LGPD. Diário Oficial da União, Brasília, DF, 15 ago. 2018. Disponível em: <http://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm>. Acesso em: 13 ago. 2025.

[6] FILHO, Mário. As métricas mais populares para avaliar modelos de Machine Learning. 2022. Disponível em: https://mariofilho.com/as-metricas-mais-populares-para-avaliar-modelos-de-machine-learning/. Acesso em: 13 ago. 2025.

[7] GOOGLE. Accuracy, Precision, and Recall. Disponível em: https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=pt-br. Acesso em: 14 ago. 2025.

[8] ANÁLISE MACRO. MAE, RMSE, ACC, F1, ROC, R²? Avaliação de desempenho de modelos preditivos. Publicado em 27 out. 2023. Disponível em: https://analisemacro.com.br/econometria-e-machine-learning/mae-rmse-acc-f1-roc-r2-avaliacao-de-desempenho-de-modelos-preditivos/. Acesso em: 14 ago. 2025.

[9] Friedman, J. H. (2001). Greedy function approximation: a gradient boosting machine. Annals of Statistics, 29(5), 1189–1232.

[10] Géron, A. (2019). Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow. O'Reilly Media.

[11] Pedregosa, F. et al. (2011). Scikit-learn: Machine Learning in Python. Journal of Machine Learning Research, 12, 2825–2830.

[12] WIRTH, Rüdiger; HIPP, Jochen. CRISP-DM: Towards a Standard Process Model for Data Mining. In: Proceedings of the 4th International Conference on the Practical

[13] Davies, D. L.; Bouldin, D. W. A Cluster Separation Measure. IEEE Transactions on Pattern Analysis and Machine Intelligence, v. PAMI-1, n. 2, p. 224–227, 1979.

[14] PORTER, Michael E. Competitive Strategy: Techniques for Analyzing Industries and Competitors. New York: Free Press, 1980.

[15] GÜREL, E.; TAT, M. SWOT Analysis: A Theoretical Review. Journal of International Social Research, v. 10, n. 51, p. 994–1006, 2017.

[16] OSTERWALDER, Alexander; PIGNEUR, Yves. Business Model Generation: A Handbook for Visionaries, Game Changers, and Challengers. Hoboken: Wiley, 2010.

[17] HILLSON, D.; SIMPSON, R. The Risk Management Handbook: A Practical Guide to Managing the Multiple Dimensions of Risk. London: Kogan Page, 2012.

[18] NORMAN, D. A. The Design of Everyday Things. Revised and Expanded Edition. New York: Basic Books, 2013.

## <a name="attachments"></a>7. Anexos

### 7.1  Análise e teste de normalidade das variáveis quantitativas

#### 7.1.1 Afimação e Hipóteses acerca do teste estatístico de normalidade.

Afirmação:
O objetivo deste estudo é verificar se as variáveis quantitativas “Volume de Graneis Sólidos”, “Valor CT-e” e “Imposto” seguem uma distribuição normal.

Hipóteses Estatísticas do Teste de Normalidade:
Para testar isso de forma rigorosa, criamos duas hipóteses para cada variável. De um lado, temos a hipótese nula ($H₀$), que assume que a variável é normal. Do outro, a hipótese alternativa ($Hₐ$), que defende que ela não é.

  - Para a variável "Volume de Graneis Sólidos":

      - $H₀$ (Hipótese Nula): A variável “Volume de Graneis Sólidos” segue uma distribuição normal.
      - $Hₐ$ (Hipótese Alternativa): A variável “Volume de Graneis Sólidos” não segue uma distribuição normal.

  - Para a variável "Valor CT-e":

      - $H₀$ (Hipótese Nula): A variável “Valor CT-e” segue uma distribuição normal.
      - $Hₐ$ (Hipótese Alternativa): A variável “Valor CT-e” não segue uma distribuição normal.

  - Para a variável "Imposto":

      - $H₀$ (Hipótese Nula): A variável “Imposto” segue uma distribuição normal.
      - $Hₐ$ (Hipótese Alternativa): A variável “Imposto” não segue uma distribuição normal.

#### 7.1.2 Nível de Significância

Nível de significância adotado: α = 0,05 (5%).
Em estatística, nunca temos 100% de certeza. Por isso, definimos um nível de significância (alfa) de 5% (ou 0,05). Isso significa que estamos dispostos a aceitar uma chance de 5% de cometer um erro do Tipo I: rejeitar a hipótese de normalidade ($H₀$) quando, na verdade, ela era verdadeira. Este é um padrão amplamente aceito em pesquisas e análises de dados, pois oferece um bom equilíbrio entre rigor e praticidade.

O nível de significância de 5% (α = 0,05) se consolidou como uma convenção estatística porque representa um ponto de equilíbrio razoável entre a probabilidade de cometer dois tipos de erro: o erro do Tipo I e o erro do Tipo II. O erro do Tipo I ocorre quando rejeitamos a hipótese nula mesmo sendo verdadeira; em outras palavras, é como diagnosticar um problema que na realidade não existe. Já o erro do Tipo II acontece quando não rejeitamos a hipótese nula mesmo quando ela é falsa, ou seja, quando deixamos de perceber um efeito real. Ao escolhermos um nível de significância de 5%, assumimos explicitamente que estamos dispostos a correr o risco de, em média, uma vez em cada vinte testes rejeitar uma hipótese verdadeira por acaso.

Regra de decisão:

  - Se o p-valor (a probabilidade calculada pelo teste) for menor que nosso alfa (0,05), consideramos o resultado "estatisticamente significativo" e rejeitamos a hipótese nula ($H₀$). Em outras palavras, temos fortes evidências de que os dados não são normais.
  - Se o p-valor for maior ou igual a 0,05, não temos evidências suficientes para descartar a normalidade, então "não rejeitamos" a hipótese nula ($H₀$).

#### 7.1.3 Teste de normalidade nas três variáveis

Teste utilizado: Shapiro-Wilk.
Para realizar nossa verificação, utilizamos o teste de Shapiro-Wilk. Ele é conhecido por sua alta capacidade (poder estatístico) de detectar desvios da normalidade, sendo uma das ferramentas mais confiáveis para essa tarefa.

Variáveis analisadas (conforme seu dataset):

  - `Volume graneis solidos`
  - `Valor CT-e`
  - `Total Imposto`

Resultados do teste (valores fornecidos)

| Variável | p-valor (científico) | Conclusão (α = 0,05) |
| :--- | :---: | :---: |
| Volume graneis solidos | $3.051 \\times 10^{-93}$ | Rejeita H₀ — não normal |
| Valor CT-e | $8.639 \\times 10^{-47}$ | Rejeita H₀ — não normal |
| Total Imposto | $7.727 \\times 10^{-106}$| Rejeita H₀ — não normal |

Interpretação: Os p-valores encontrados são astronomicamente pequenos (um número com dezenas de zeros após a vírgula antes de chegar ao primeiro dígito). Todos eles são muito, mas muito menores que nosso nível de significância de 0,05. Portanto, com base no teste de Shapiro-Wilk, temos evidências estatísticas avassaladoras para rejeitar a hipótese de normalidade para todas as três variáveis..

Código utilizado para execução (Python):

```python
from scipy.stats import shapiro
import pandas as pd

# Lista das variáveis quantitativas que queremos analisar
variaveis = ['Volume graneis solidos', 'Valor CT-e', 'Total Imposto']

# Loop para aplicar o teste em cada variável e armazenar os resultados
resultados = []
for var in variaveis:
    # shapiro() retorna a estatística do teste e o p-valor
    stat, p = shapiro(df_tratado[var])
    
    # Lógica para decidir se rejeitamos ou não a hipótese nula (H0)
    conclusao = "Não segue distribuição normal (rejeita H0)" if p < 0.05 else "Segue distribuição normal (não rejeita H0)"
    
    # Adicionando os resultados formatados à nossa lista
    resultados.append([var, f"{p:.3e}", conclusao])

# Cria um DataFrame para uma visualização clara e organizada
tabela_resultados = pd.DataFrame(resultados, columns=["Variável", "p-valor (científico)", "Conclusão"])
print(tabela_resultados)
```

#### 7.1.4 Histogramas e reforço dos resultados

Enquanto o teste estatístico nos dá um "sim" ou "não", os histogramas nos contam a história por trás dos números. Vamos visualizar a distribuição de cada variável para confirmar se os resultados do teste fazem sentido.

  * Histograma da variável `Volume graneis solidos`<br>
    <img src="../assets/histograma_graneis.jpeg" alt="Fluxo de dados" width="400">
<br>
<br>

  * Histograma da variável `Valor CT-e`<br>
    <img src="../assets/histograma_cte.jpeg" alt="Fluxo de dados" width="400">

<br>
<br>

  * Histograma da variável `Total Imposto`<br>
  <img src="../assets/histograma_imposto.jpeg" alt="Fluxo de dados" width="400">


<br>

Interpretação gráfica e ligação com os testes:

1.  Volume de Graneis Sólidos:

      - Observação dos dados: O gráfico claramente não tem o formato simétrico de um sino. A maior parte dos dados se concentra entre 30 mil e 50 mil, mas existe uma "cauda" que se estende para a esquerda, em direção a valores menores. A média (40.465) ser menor que a mediana (45.530) é um sinal clássico dessa assimetria à esquerda.
      - Conclusão gráfica: A inspeção visual apoia totalmente a decisão do teste de Shapiro-Wilk. A distribuição não é normal.

2.  Valor CT-e:

      - Observação dos dados: Aqui, a história se inverte. Vemos uma concentração de valores mais baixos (entre 4 mil e 7 mil) e uma cauda que se estica para a direita, indicando a presença de valores mais altos, porém menos frequentes. A média (5.459) ser maior que a mediana (5.182) confirma a assimetria à direita.
      - Conclusão gráfica: O formato assimétrico é evidente e valida a rejeição da normalidade pelo teste.

3.  Total Imposto:

      - Observação dos dados: Este é o caso mais extremo. O histograma mostra uma barra imensa no valor zero, indicando que uma grande quantidade de transações não teve imposto. Os valores restantes se espalham em uma longa cauda à direita. A mediana ser 0, enquanto a média é 202,94, reflete essa forte concentração.
      - Conclusão gráfica: A distribuição é drasticamente assimétrica e muito distante de uma curva normal, o que é perfeitamente refletido pelo p-valor extremamente baixo do teste.

Observação metodológica: Os histogramas mostram claramente que os três conjuntos de dados não apresentam o formato gaussiano; portanto, a rejeição da normalidade pelo teste de Shapiro-Wilk é consistente com a inspeção visual.

### 7.1.5 Comparação da média com a mediana de cada variável

Após a exploração inicial dos dados (antes do processo de normalização), foi realizado o cálculo da média e da mediana das três variáveis selecionadas, com o objetivo de verificar a simetria das distribuições e comparar com os resultados dos testes de normalidade.

```colunas = ["Valor CT-e", "Volume  graneis solidos", "Total Imposto"]
# Verificar se todas as colunas existem
colunas_existentes = [col for col in colunas if col in df_tratado.columns]
if not colunas_existentes:
    print("Nenhuma das colunas de interesse está presente no DataFrame tratado.")
else:
    # Calcular média e mediana
    estatisticas = pd.DataFrame({
        "Média": df_tratado[colunas_existentes].mean(),
        "Mediana": df_tratado[colunas_existentes].median()
    })
    display(estatisticas)
```

A tabela abaixo apresenta os valores de média e mediana para as três variáveis analisadas:

| Variável                | Média        | Mediana   |
|--------------------------|-------------:|----------:|
| Valor CT-e               | 5459.69      | 5182.96   |
| Volume graneis sólidos   | 40465.23     | 45530.00  |
| Total Imposto            | 202.94       | 0.00      |

**Comentário:**  
- Para **Valor CT-e**, a média e a mediana estão relativamente próximas, o que poderia indicar simetria, mas isso não necessariamente implica normalidade. Na verdade, a proximidade entre média e mediana reforça apenas a ausência de assimetrias fortes, mas o teste estatístico (Shapiro-Wilk) indicou não normalidade dos dados antes da normalização. 
- Para **Volume graneis sólidos**, observa-se uma diferença mais acentuada entre média e mediana, indicando assimetria e sugerindo que a variável pode não seguir uma distribuição normal.  
- Para **Total Imposto**, a discrepância é ainda mais evidente (média positiva, mas mediana igual a zero), revelando forte assimetria nos dados. Esse comportamento reforça os resultados estatísticos que apontam para a não-normalidade dessa variável.  

Assim, a comparação entre média e mediana confirma os resultados obtidos nos testes de normalidade, servindo como evidência adicional sobre o comportamento estatístico das variáveis.

### 7.2 Escalonamento (padronização / normalização) das variáveis quantitativas

#### 7.2.1 Tipo de escalonamento escolhido para cada variável
1.  Volume graneis solidos — Robust scaling

      - Justificativa com base nos dados: Esta variável possui uma distribuição assimétrica e a presença de alguns valores extremos (outliers). O `RobustScaler` é a escolha ideal aqui porque ele usa a mediana e o intervalo interquartil (IQR) para fazer a transformação. Diferente da média, a mediana não é afetada por outliers, tornando este método, como o nome diz, mais "robusto" a valores discrepantes.

2.  Valor CT-e — Padronização

      - Justificativa: Embora tenha uma assimetria moderada, a `Valor CT-e` não possui as características extremas da variável de imposto. A padronização com `StandardScaler` transforma os dados para que tenham média 0 e desvio padrão 1. Isso é extremamente útil para algoritmos que assumem que os dados estão centrados, como Regressão com regularização (Lasso, Ridge) ou PCA, além de facilitar a interpretação da importância de cada variável no modelo.

3.  Total Imposto — Padronização

      - Justificativa: Esta variável é um caso especial, pois é "zero-inflada" (muitos valores são zero). Usar a padronização (`StandardScaler`) é uma abordagem interessante aqui. Ao centralizar os dados na média (que será um valor positivo baixo) e dividir pelo desvio padrão, garantimos que a diferença entre "nenhum imposto" (valor zero) e "algum imposto" seja representada de forma significativa na nova escala, permitindo que o modelo capture essa informação importante.


#### 7.2.2 Estatísticas descritivas que serão usadas nos cálculos
Para aplicar os métodos de escalonamento, precisamos das medidas estatísticas de cada variável. Abaixo segue os dados utilizados.

| Métrica | Volume graneis solidos | Valor CT-e | Total Imposto |
| :--- | :--- | :--- | :--- |
| count | 18.227 | 18.227 | 18.227 |
| média | 40.465,23 | 5.459,69 | 202,94 |
| desvio padrão | 10.508,87 | 2.269,17 | 350,02 |
| mínimo | 1.000 | 5,83 | 0 |
| 25% | 36.440 | 4.128,125 | 0 |
| mediana (50%) | 45.530 | 5.182,96 | 0 |
| 75% | 48.000 | 6.660 | 459,255 |
| máximo | 74.380 | 14.250 | 2.198,85 |

#### 7.2.3 Equações de escalonamento — substituindo as constantes
Com as estatísticas, podemos montar as equações exatas que transformarão cada um dos nossos dados.

1. Volume graneis solidos — Robust Scaling

O `RobustScaler` transforma os valores assim:

$$
X' = \frac{X - \text{mediana}}{IQR}
$$

onde:

* $\text{mediana} = 45.530$
* $Q1 = 36.440$
* $Q3 = 48.000$
* $IQR = Q3 - Q1 = 11.560$

Portanto, a fórmula aplicada foi:

$$
X' = \frac{X - 45.530}{11.560}
$$

---

2. Valor CT-e — Padronização (Z-score)

O `StandardScaler` usa a fórmula:

$$
Z = \frac{X - \mu}{\sigma}
$$

onde:

* $\mu = 5.459,686$
* $\sigma \approx 2.269,168$

Logo:

$$
Z = \frac{X - 5.459,686}{2.269,168}
$$

---

3. Total Imposto — Padronização (Z-score)

Da mesma forma:

$$
Z = \frac{X - \mu}{\sigma}
$$

onde:

* $\mu = 202,94$
* $\sigma \approx 350,02$

Portanto:

$$
Z = \frac{X - 202,94}{350,02}
$$



#### 7.2.4 Histogramas após escalonamento e comparação com os originais

- **Histograma "Valor-CTe" pós escalonamento**

<div align="center">
   <sub>Valor-CTe</sub><br>
   <img src="../assets/valor_cte_2.jpeg" width="100%" 
   alt="Histograva 'Valor-CTe'"><br>
 </div>

- A comparação dos histogramas antes e depois do processo de escalonamento demonstra que esta etapa de pré-processamento altera fundamentalmente a escala numérica dos dados no eixo X, padronizando as variáveis para um intervalo comum e de menor magnitude. Contudo, é crucial notar que a forma da distribuição, sua assimetria e as frequências relativas (eixo Y) permanecem perfeitamente preservadas. O objetivo, portanto, não é modificar a natureza da distribuição dos dados, mas sim normalizar suas grandezas para garantir que algoritmos do modelo possa processá-los de forma equilibrada e sem viés causado por diferentes escalas.

<br>
<br>

- **Histograma "Volume de graneis" pós escalonamento**

<div align="center">
   <sub>Volume de graneis</sub><br>
   <img src="../assets/volume_2.jpeg" width="100%" 
   alt="Histograva 'Volume de graneis'"><br>
 </div>

- Ao comparar os dois gráficos da variável "Volume", vemos o resultado prático do escalonamento. Os valores no eixo X, que antes eram muito altos (chegando a mais de 70.000), foram trazidos para uma escala bem menor, entre -4 e 2. O ponto principal é que o formato da distribuição foi mantido: a característica mais importante dos dados, que é a concentração em diferentes grupos (os vários picos que vemos no gráfico), continuou exatamente a mesma. O objetivo é esse: ajustar os números para que os algoritmos do modelo possam processá-los corretamente, sem que a escala original muito grande atrapalhe, e mantendo as informações valiosas que o formato da distribuição fornece.

<br>
<br>

- **Histograma "Total Imposto" pós escalonamento**

<div align="center">
   <sub>Total Imposto</sub><br>
   <img src="../assets/total_imposto_2.jpeg" width="100%" 
   alt="Histograva 'Total Imposto'"><br>
 </div>

- Analisando os gráficos de "Total Imposto", o efeito da transformação é muito nítido. Os valores no eixo X, que antes se espalhavam até mais de 2.000, foram reorganizados em uma nova escala, muito mais compacta. O mais importante é que a característica principal dos dados foi 100% preservada: a imensa maioria dos valores de imposto é muito baixa (formando a primeira barra gigante), enquanto poucos valores muito altos formam uma "cauda" longa à direita. No segundo gráfico, o uso da escala log no eixo Y foi fundamental para conseguirmos "dar um zoom" e enxergar o detalhe dessa cauda, que era quase invisível antes. Com isso, o objetivo foi cumprido: os números foram padronizados para o algoritmo usar, mas a informação crucial sobre a distribuição super concentrada dos dados foi mantida.

#### 7.2.5 Tabelas comparativas: 10 primeiros registros originais vs escalonados

O objetivo desta questão foi **apresentar as variáveis quantitativas escolhidas** do conjunto de dados e exibir os **10 primeiros registros** tanto dos **dados originais** quanto dos **dados após escalonamento Min-Max**.

As variáveis quantitativas selecionadas foram:
- `Volume graneis solidos`
- `Valor CT-e`
- `Total Imposto`

Para garantir consistência nos dados, foi necessário:  
1. **Padronizar os nomes das colunas** (remover espaços extras).  
2. **Converter as variáveis para valores numéricos**, substituindo vírgula decimal por ponto.  
3. **Remover registros inválidos (`NaN`)** para não impactar no escalonamento.  
4. **Aplicar o escalonamento Min-Max** com `MinMaxScaler`, que transforma os dados para o intervalo `[0,1]`.  

---

#### Código utilizado

```python
from sklearn.preprocessing import MinMaxScaler
import pandas as pd

# padronizar nomes das colunas (remover espaços no início/fim)
df.columns = df.columns.str.strip()

# variáveis quantitativas escolhidas
variaveis = ['Volume graneis solidos', 'Valor CT-e', 'Total Imposto']

# garantir que TODAS as colunas sejam numéricas (corrigindo vírgula decimal)
for v in variaveis:
    df[v] = df[v].astype(str).str.replace(',', '.')
    df[v] = pd.to_numeric(df[v], errors='coerce')

# cópia limpa para não alterar o df original
df_limpo = df.dropna(subset=variaveis).copy()
df_limpo.reset_index(drop=True, inplace=True)

# Tabela original
print("Tabela 1: Dados Originais")
print(df_limpo[variaveis].head(10))

# Escalonamento Min-Max
scaler = MinMaxScaler()
dados_escalonados_array = scaler.fit_transform(df_limpo[variaveis])

# novo dataframe com dados escalonados
df_scaled = pd.DataFrame(dados_escalonados_array, columns=variaveis)

# Tabela escalonada
print("\nTabela 2: Dados Normalizados")
print(df_scaled.head(10))
```

### Tabela 1: Dados Originais
|   | Volume graneis solidos | Valor CT-e | Total Imposto |
|---|-------------------------|------------|---------------|
| 0 | 36560.0                | 3430.79    | 0.0           |
| 1 | 45480.0                | 4267.84    | 0.0           |
| 2 | 35748.0                | 3321.92    | 0.0           |
| 3 | 36260.0                | 3402.64    | 0.0           |
| 4 | 36240.0                | 3397.01    | 0.0           |
| 5 | 35760.0                | 3355.72    | 0.0           |
| 6 | 45740.0                | 4292.24    | 0.0           |
| 7 | 36340.0                | 3410.15    | 0.0           |
| 8 | 36520.0                | 3427.04    | 0.0           |
| 9 | 36540.0                | 3428.91    | 0.0           |

---

### Tabela 2: Dados Normalizados
|   | Volume graneis solidos | Valor CT-e | Total Imposto |
|---|-------------------------|------------|---------------|
| 0 | 0.484601                | 0.240446   | 0.0           |
| 1 | 0.606160                | 0.299211   | 0.0           |
| 2 | 0.473426                | 0.235644   | 0.0           |
| 3 | 0.480512                | 0.238470   | 0.0           |
| 4 | 0.480249                | 0.238075   | 0.0           |
| 5 | 0.473699                | 0.235176   | 0.0           |
| 6 | 0.609763                | 0.300924   | 0.0           |
| 7 | 0.481638                | 0.238997   | 0.0           |
| 8 | 0.484305                | 0.240183   | 0.0           |
| 9 | 0.484328                | 0.240314   | 0.0           |
