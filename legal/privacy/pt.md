# Política de Privacidade

**SweepTrack Pro** — Aplicação de rastreio GPS para deteção de metais

Data de vigência: 12 de maio de 2026 · Última atualização: 15 de novembro de 2026

Operado por: Coc Lorand-Adrian P.F.A., operando como "Loriba"

CUI: 41299288 · Reg. F24/646/2019

Website: sweeptrack.pro

---

## 1. Introdução

Esta Política de Privacidade explica como o SweepTrack Pro ("a Aplicação") e o site sweeptrack.pro ("o Website") recolhem, utilizam, armazenam e protegem as suas informações. Estamos empenhados em proteger a sua privacidade e garantir a transparência sobre as nossas práticas de dados.

A Aplicação foi concebida com uma **arquitetura de privacidade em primeiro lugar**: os seus dados de deteção guardados — sessões, achados, entradas do cofre — são armazenados localmente no seu dispositivo, não os vendemos e não os utilizamos para o traçar um perfil. Alguns dados saem do seu dispositivo apenas para as funções iniciadas por si descritas nas Secções 3.2, 3.3 e 3.5: funcionalidades de API em tempo real, cópia de segurança opcional, diagnósticos opcionais, comentários opcionais e — se optar por criar ou aderir a um grupo — a partilha de localização opcional do Grupo em Direto que é toda a finalidade da funcionalidade Radar. O Website opera separadamente e tem as suas próprias práticas de dados, descritas na Secção 4.

## 2. Responsável pelo Tratamento de Dados

Para efeitos do Regulamento Geral sobre a Proteção de Dados da UE (GDPR) e da lei romena de proteção de dados (Lei 190/2018), o responsável pelo tratamento de dados é:

**Coc Lorand-Adrian P.F.A.** (operando como Loriba)  
CUI: 41299288 · Reg. F24/646/2019  
Email: [support@sweeptrack.pro](mailto:support@sweeptrack.pro)

## 3. Dados que Recolhemos (Aplicação Android)

### 3.1 Dados armazenados localmente no seu dispositivo

Os seguintes dados são criados por si e armazenados **exclusivamente no seu dispositivo**. Nunca temos acesso a estes dados a menos que os partilhe explicitamente.

**Dados de localização e sessão:**

- Coordenadas GPS (latitude, longitude) durante as sessões de rastreio ativas
- Velocidade, altitude, direção e precisão dos sensores do dispositivo
- Metadados da sessão: nome, data, hora de início/fim, duração, distância, etiquetas
- Coordenadas do percurso com marcas temporais
- Nomes de locais (obtidos por geocodificação inversa)

**Registos de achados:**

- Tipo de achado (Tesouro, Ouro, Moeda, Relíquia, Joia, Lixo, Não classificado/Registo rápido)
- Localização do achado (coordenadas GPS no momento do registo)
- Metadados opcionais: nome, notas, profundidade, valor estimado, peso
- Anexos multimédia: fotografias, gravações áudio e gravações de vídeo

**Dados do cofre de permissões:**

- Nomes e localizações dos locais
- Nomes dos proprietários e informações de contacto
- Números de permissão, datas de emissão, datas de validade
- Coordenadas dos limites do local (polígono)
- Assinaturas digitais (formato SVG)
- Etiquetas e notas personalizadas

**Pontos de referência:** Marcadores de mapa colocados por si — coordenadas, nome, categoria e notas opcionais.

**Outros dados locais:** Predefinições do detetor (o detetor que escolheu, um nome e as suas próprias notas), sobreposições de mapa (imagens de mapas que importa e a forma como as alinhou), pacotes de mapas offline (mosaicos de mapa que transferiu), preferências da aplicação (tema, unidades, idioma, configurações do mapa) e instantâneos meteorológicos associados às sessões.

### 3.2 Dados processados temporariamente (não armazenados)

Os seguintes dados são enviados para APIs de terceiros para funcionalidade em tempo real e **não são armazenados por nós ou por estes serviços para além do pedido imediato**:

- A sua posição, arredondada a três casas decimais (cerca de 100 m), enviada para Open-Meteo para a previsão meteorológica e o índice de condições
- Os pontos do percurso de uma sessão (coordenadas precisas) enviados para o serviço de altitude do Open-Meteo, apenas quando abre o perfil de altitude dessa sessão
- Coordenadas resolvidas em nomes de locais através do geocodificador da plataforma Android (fornecido pelo Google Play Services na maioria dos dispositivos) para geocodificação inversa — o ponto médio do percurso de uma sessão ou o centro de uma medição, utilizado para o identificar com o nome de um local
- Nomes de locais que escreve numa pesquisa, enviados para o mesmo geocodificador da plataforma (Google) para os encontrar no mapa
- Identificadores de estações de marés enviados para NOAA para previsões de marés (estações costeiras dos EUA); a lista de estações é transferida sem qualquer localização
- Pedidos de mosaicos de mapa (que revelam a área aproximada do mapa que está a visualizar ou a transferir) enviados para: USGS The National Map, para os pacotes de mapas offline que transfere nos Estados Unidos; Esri/ArcGIS, para a camada de mapa topográfico histórico dos EUA e para a imagem de satélite de uma carta de permissão que gerar; e — para a sobreposição histórica romena "Mapa Antigo" — um proxy de cache que operamos na Cloudflare e que obtém os mosaicos de geo-spatial.org (eHarta). Os pacotes de mapas offline transferidos são guardados no seu dispositivo. O mapa base predefinido do Google está coberto pelo Google Maps SDK na Secção 3.3

### 3.3 Dados processados por serviços de terceiros

**Google Maps SDK:** A localização do seu dispositivo é processada pelo Google Maps para a apresentação do mapa. Sujeito à [Política de Privacidade do Google](https://policies.google.com/privacy).

**Google Sign-In e Google Drive (Opcional):** Se ativar a cópia de segurança no Google Drive, o endereço de email da sua conta Google é armazenado localmente para identificar a conta autenticada. Os dados de cópia de segurança são carregados para a sua própria conta Google Drive. Não temos acesso ao seu Google Drive.

**RevenueCat (Compra Pro):** Para verificar e restaurar a sua compra única do Pro efetuada através do Google Play, a Aplicação identifica-se junto do RevenueCat com o Android ID do seu dispositivo para esta aplicação, precedido de `device:`. A Aplicação mostra-o no ecrã SweepTrack Pro como **ID de suporte** (toque para copiar), para que no-lo possa indicar. Mantém-se igual quando reinstala a Aplicação ou apaga os seus dados, e muda quando o telefone é reposto para as definições de fábrica. Não é o seu nome, o seu endereço de email nem a sua conta Google. Se o telefone não fornecer um Android ID, é usado em vez disso um ID aleatório gerado pelo RevenueCat. Sujeito à [Política de Privacidade do RevenueCat](https://www.revenuecat.com/privacy).

**Contagem mensal de sessões gratuitas (Firebase Realtime Database):** Enquanto utiliza a versão gratuita, cada sessão que inicia acrescenta um a um contador do mês em curso, guardado na nossa Firebase Realtime Database sob o mesmo Android ID. O contador é um único número por mês: sem localização, sem horas, sem conteúdo. Mantém o limite mensal de sessões da versão gratuita quando os dados da Aplicação são apagados. Com o Pro, nada é escrito. Para aceder a essa base de dados, a Aplicação inicia sessão com Firebase Anonymous Authentication (ver Secção 3.5). Para pedir a eliminação do contador, envie-nos um email com o seu ID de suporte.

**Firebase Analytics e Crashlytics (Opcional — desativados por predefinição):** Dois SDKs Google Firebase estão integrados na Aplicação, mas **ambos permanecem inativos até que opte explicitamente** através do pedido de consentimento na primeira execução ou em **Ajustes → Diagnóstico**. Até que dê o consentimento, nenhum evento é enviado e nenhum relatório de falha é carregado. Pode retirar o consentimento a qualquer momento; a revogação tem efeito a partir do evento seguinte. As compilações de depuração nunca ativam o Crashlytics.

Quando ativados:

- **Firebase Analytics** regista nove nomes de eventos agregados com parâmetros não identificadores: `session_started`, `session_ended`, `find_logged`, `paywall_shown`, `premium_purchased`, `feature_gated`, `share_card_generated`, `preset_added`, `overlay_saved`. O conteúdo dos eventos **nunca inclui** coordenadas GPS, endereços, nomes de achados, fotografias, gravações áudio, dados do cofre ou qualquer outra informação de identificação pessoal — apenas contagens, durações, distâncias, tipo de achado (apenas a categoria) e identificadores de funcionalidades. O evento `find_logged` reporta o tipo como uma categoria genérica (`valuable`, `find`, `trash`, `unsorted` ou `other` para qualquer tipo não reconhecido) em vez do tipo de achado específico, pelo que o painel agregado não consegue inferir a distribuição de objetos valiosos que um utilizador individual regista.
- **Firebase Crashlytics** carrega rastros de pilha de falhas juntamente com o modelo do dispositivo, a versão do sistema operativo e a versão da aplicação para nos ajudar a diagnosticar bugs. Antes que qualquer falha ou erro não fatal seja encaminhado para o Crashlytics, a Aplicação **remove da mensagem da exceção as substrings com forma de coordenadas** (por exemplo, padrões `lat=`/`lon=`, decimais com sinal contendo três ou mais casas decimais), para que as posições GPS armazenadas em variáveis locais não possam vazar através do relatório de erros. Os frames da pilha (classe, método, linha) são preservados para o agrupamento; os valores em tempo de execução não são. Um manipulador de exceções não capturadas a nível de processo aplica a mesma limpeza às falhas fatais capturadas automaticamente pelo SDK.

Ambos os serviços estão sujeitos à [Política de Privacidade do Google](https://policies.google.com/privacy) e às [divulgações de privacidade e segurança do Firebase](https://firebase.google.com/support/privacy).

**Comentários na aplicação (Opcional):** Se enviar comentários através do formulário de comentários da Aplicação, a Aplicação transmite as informações que introduz — a sua mensagem, a categoria selecionada e se se trata de um relatório de erro ou de uma ideia de funcionalidade — juntamente com o modelo do seu dispositivo, a versão do Android, a versão da aplicação e o idioma, e, **apenas se optar por fornecê-lo, o seu endereço de email**, para uma Edge Function do Supabase que operamos, para que possamos ler e responder. Nada é enviado a menos que submeta o formulário. A Supabase, Inc. atua como nosso subcontratante de dados (região UE). Sujeito à [Política de Privacidade do Supabase](https://supabase.com/privacy).

### 3.4 Dados que a Aplicação NÃO Recolhe

- **A Aplicação** não recolhe o seu nome nem o seu número de telefone. Os identificadores que utiliza são o ID do dispositivo descrito na secção do RevenueCat (que é também a chave da contagem mensal de sessões gratuitas), o ID anónimo do Firebase do backend Radar e um endereço de email apenas se o introduzir ao submeter comentários na aplicação (ver Secções 3.3 e 3.5)
- **A Aplicação** não utiliza análises nem relatórios de falhas a menos que opte explicitamente (ver a secção Firebase acima; desativado por predefinição e revogável a qualquer momento em Ajustes → Diagnóstico)
- **A Aplicação** não utiliza estruturas publicitárias ou identificadores publicitários
- **A Aplicação** não rastreia padrões de utilização nem uso de funcionalidades, exceto a contagem mensal de sessões iniciadas na versão gratuita (Secção 3.3) e, apenas se der o seu consentimento, os eventos de análise listados acima
- **A Aplicação** não cria perfis de utilizador ou impressões digitais comportamentais
- **A Aplicação** não vende, aluga ou troca os seus dados, e só os partilha quando é por si iniciado: as chamadas API em tempo real da Secção 3.2, a cópia de segurança opcional no Google Drive, os diagnósticos opcionais do Firebase (opt-in), a partilha de localização opcional do Grupo em Direto (Secção 3.5) e os comentários que opte por submeter (Secção 3.3)
- **A Aplicação** não opera servidores que armazenem os seus dados de deteção guardados (sessões, achados, entradas do cofre) — com uma exceção que controla: a funcionalidade opcional Grupo em Direto (Secção 3.5) partilha a sua localização em direto com um grupo que crie ou ao qual adira, através da Firebase Realtime Database da Google, enquanto estiver nesse grupo. À parte do Grupo em Direto, o único conteúdo que chega a um servidor que operamos são os comentários que opte por submeter (Secção 3.3)

As práticas de dados do Website são cobertas separadamente na Secção 4.

### 3.5 Partilha de localização do Grupo em Direto (opcional — a funcionalidade Radar)

O SweepTrack Pro inclui o **Radar**, uma funcionalidade de posicionamento de grupo em direto acessível a partir do botão RADAR no mapa principal. Permanece desativada, a menos que **crie ou adira a um grupo**. Criar (alojar) um grupo é uma funcionalidade Pro; aderir a um grupo é gratuito. Enquanto estiver num grupo, o seguinte é transmitido para a **Firebase Realtime Database** da Google e tornado visível, em tempo real, aos restantes membros desse mesmo grupo:

- **O seu nome de apresentação** — um nome à sua escolha; não precisa de ser o seu nome verdadeiro.
- **A sua localização precisa** — latitude e longitude GPS com precisão e direção, atualizada enquanto estiver no grupo (cerca de cada 30 segundos, e a cada poucos segundos durante um SOS).
- **O seu estado** — online, em pausa ou parado, e se acionou um **SOS** (incluindo a sua localização nesse momento).
- **O nível de bateria do seu dispositivo, a cor e o ícone do marcador de mapa**, e quaisquer **pinos** que partilhe (o seu tipo — escavar, achado, ponto de encontro ou perigo — e um nome opcional), **mensagens rápidas** que envie (frases predefinidas como "Estou a caminho") ou **ponto de base** que defina, cada um etiquetado com o seu nome de apresentação e, no caso dos pinos e da base, com as respetivas coordenadas.

**Quem o pode ver:** apenas os membros do grupo. Qualquer pessoa com o código de adesão ou o QR do grupo pode aderir e ver o mapa em direto, por isso partilhe um código apenas com pessoas com quem pretenda partilhar a sua localização. O acesso é imposto por regras de segurança do lado do servidor; uma pessoa tem de aderir ao grupo (tornando-se ela própria visível) antes de poder ler as posições.

**Autenticação:** o backend do grupo utiliza a **Firebase Anonymous Authentication** — um identificador aleatório para a instalação da sua aplicação, não associado ao seu nome, email, número de telefone ou conta Google.

**Durante quanto tempo é conservada:** os dados de localização do grupo são transitórios. Um grupo **expira** 12 horas após a sua criação, após o que deixa de aceitar novas posições e já não pode ser acedido. Sair de um grupo elimina imediatamente a sua entrada de membro, e o grupo é eliminado quando o seu último membro sai. Se um grupo for abandonado sem que ninguém saia, as últimas posições partilhadas antes da expiração permanecem armazenadas no grupo expirado até este ser eliminado. Não mantemos um histórico de longo prazo dos seus movimentos nos nossos servidores, e pode solicitar a eliminação a qualquer momento (Secção 18).

A aplicação companheira gratuita autónoma tem a sua própria divulgação, mais completa, na [Política de Privacidade do SweepTrack Radar](https://sweeptrack.pro/privacy-radar).

## 4. Práticas de dados do Website (sweeptrack.pro)

Esta secção cobre as práticas de dados específicas do nosso site sweeptrack.pro. A Aplicação Android descrita nas Secções 3 e 5–18 opera independentemente e não partilha infraestrutura com o Website.

### 4.1 Recolha de email para a lista de espera

Quando submete o seu email através de qualquer formulário de inscrição no Website, recolhemos:

- **Endereço de email** que fornece
- **Marca temporal** do registo
- **Endereço IP** (transitório) — utilizado para limitação de taxa; não armazenado para além da duração do pedido

**Finalidade:** Notificá-lo quando o SweepTrack Pro for lançado no Google Play e enviar atualizações ocasionais sobre o produto. Não usaremos o seu email para qualquer outro fim, não o partilharemos e não o venderemos.

**Base legal (GDPR):** Consentimento (Art. 6(1)(a)) — fornecido quando submete o formulário.

**Armazenamento:** Os endereços de email são armazenados numa base de dados Supabase Postgres alojada na UE (região da Irlanda). A Supabase, Inc. atua como nosso subcontratante de dados nos termos do seu Acordo Padrão de Tratamento de Dados.

**Entrega de email:** Os emails de saída são enviados via Resend, Inc. (região UE, Irlanda) atuando como nosso subcontratante de serviços de email nos termos do seu Acordo Padrão de Tratamento de Dados.

**Conservação:** Até cancelar a subscrição, ou 12 meses após o lançamento público do SweepTrack Pro no Google Play, o que ocorrer primeiro.

**Cancelar subscrição:** Responda com "remove" a qualquer email que enviamos, ou utilize o link List-Unsubscribe que o seu cliente de email exibe (Gmail e Outlook exibem-no ao lado do endereço De).

**Os seus direitos:** Acesso, retificação, apagamento, restrição, portabilidade e direito de retirar o consentimento. Envie um email para [support@sweeptrack.pro](mailto:support@sweeptrack.pro) para exercer qualquer um destes.

### 4.2 Análises do Website

O Website utiliza:

- **Vercel Analytics** — análises respeitadoras da privacidade que não utilizam cookies e não armazenam endereços IP individuais. Mede apenas visualizações de página agregadas.
- **Vercel Speed Insights** — medição dos Core Web Vitals (tempo de carregamento da página, deslocamento de layout, atrasos de interação) numa base agregada.

Ambas as ferramentas são operadas pela Vercel Inc. e sujeitas à [Política de Privacidade da Vercel](https://vercel.com/legal/privacy-policy). Não recolhem informações de identificação pessoal e não criam perfis de utilizador.

### 4.3 Cookies

O Website não define cookies de primeira parte para rastreio, publicidade ou criação de perfis. Vercel Analytics é sem cookies por design. Uma preferência de idioma, se a alterar, é armazenada no `localStorage` do seu navegador (não é um cookie) e só é legível pelo seu próprio navegador.

### 4.4 Alojamento e registos do servidor

O Website é alojado pela Vercel Inc. A Vercel pode registar automaticamente metadados de pedidos padrão (endereço IP, user agent, caminho do pedido, marca temporal) para fins operacionais, de desempenho e de segurança. Estes registos são conservados de acordo com as políticas padrão da Vercel e não são utilizados por nós para rastreio ou criação de perfis de indivíduos.

### 4.5 Os seus direitos para dados do Website

Os mesmos direitos GDPR, UK GDPR, australianos, canadianos, CCPA, LGPD e NZ Privacy Act descritos na Secção 10 aplicam-se igualmente aos seus dados recolhidos pelo Website. Para exercer qualquer direito relativamente ao seu email da lista de espera, contacte [support@sweeptrack.pro](mailto:support@sweeptrack.pro). Responderemos no prazo de 30 dias.

## 5. Base legal para o tratamento (GDPR)

- **Dados GPS/sessão, registos de achados, entradas do cofre:** Consentimento (Art. 6(1)(a)) — inicia ativamente estas ações
- **Chamadas API (meteo, geocodificação, mosaicos de mapa):** Interesse legítimo (Art. 6(1)(f)) — necessário para a funcionalidade básica
- **Cópia de segurança Google Drive:** Consentimento (Art. 6(1)(a)) — ativa e autentica explicitamente
- **Verificação da compra Pro:** Execução do contrato (Art. 6(1)(b)) — necessária para fornecer as funcionalidades que pagou
- **Firebase Analytics e Crashlytics (opcional):** Consentimento (Art. 6(1)(a)) — ativado através do pedido na primeira execução ou nos Ajustes, revogável a qualquer momento
- **Partilha de localização do Grupo em Direto (opcional):** Consentimento (Art. 6(1)(a)) — cria ou adere ativamente a um grupo, com uma notificação em primeiro plano apresentada enquanto a partilha estiver ativa; retire-o saindo do grupo ou fechando a funcionalidade
- **Comentários na aplicação (opcional):** Consentimento (Art. 6(1)(a)) — enviados apenas quando submete o formulário de comentários
- **Email da lista de espera (Website):** Consentimento (Art. 6(1)(a)) — ver Secção 4.1

Pode retirar o consentimento a qualquer momento parando a atividade relevante, desinstalando a Aplicação ou cancelando a subscrição dos emails do Website.

## 6. Como utilizamos os seus dados

Quase todo o processamento de dados da Aplicação ocorre **localmente no seu dispositivo**. Utilizamos os dados da Aplicação para fornecer as funcionalidades da Aplicação: apresentação do mapa, rastreio de sessões, registo de achados, gestão de permissões, dados meteorológicos/de marés, exportações, cópia de segurança e verificação da compra Pro. Os dados saem do seu dispositivo apenas para as funções iniciadas por si nas Secções 3.2 e 3.3 (APIs em tempo real, cópia de segurança opcional, diagnósticos opcionais, comentários opcionais).

Os dados do Website (o seu email da lista de espera) são utilizados apenas para enviar as comunicações de lançamento e pré-lançamento descritas na Secção 4.

## 7. Armazenamento e segurança dos dados

**Dados da Aplicação:**

- Os dados de sessão e achados são armazenados numa base de dados Room (SQLite) no armazenamento privado isolado da Aplicação no seu dispositivo — protegidos pelo modelo de isolamento de aplicações do Android e pela encriptação de dados do utilizador em repouso do dispositivo
- Em dispositivos compatíveis, as preferências sensíveis e os dados do cofre de permissões utilizam o EncryptedSharedPreferences (AES-256) do Android, suportado pelo Android Keystore. Se o Keystore ou o EncryptedSharedPreferences não estiverem disponíveis num dispositivo, a Aplicação recorre ao armazenamento privado da aplicação (isolado) e apresenta um aviso persistente na aplicação de que esses dados não são encriptados separadamente nesse dispositivo
- Os ficheiros multimédia são armazenados no armazenamento interno privado da Aplicação, inacessível a outras aplicações
- A cópia de segurança em nuvem do Android está **desativada** (`android:allowBackup="false"`) para evitar a exposição não intencional de dados
- As cópias de segurança Google Drive são transmitidas através de HTTPS/TLS e armazenadas exclusivamente na sua própria conta. Pode opcionalmente proteger uma cópia de segurança com uma frase-passe, que encripta o arquivo (AES-256-GCM) no seu dispositivo antes do carregamento, para que não possa ser lido sem a sua frase-passe
- Os comentários opcionais na aplicação que submeter são transmitidos através de HTTPS/TLS para uma Edge Function do Supabase (região UE)

Para a Aplicação, não operamos servidores que armazenem os seus dados de deteção guardados. A única exceção é a funcionalidade opcional Grupo em Direto (Secção 3.5), que mantém dados de localização de grupo transitórios, de expiração automática, na Firebase da Google enquanto estiver num grupo.

**Dados do Website:** Os emails da lista de espera são armazenados numa base de dados Supabase Postgres alojada na UE (Irlanda). As ligações são encriptadas (TLS). O acesso é restrito a fins administrativos apenas. O email de saída é enviado via Resend (UE, Irlanda) através de TLS. Ver Secção 4.

## 8. Conservação de dados

**Dados da Aplicação:** Os dados locais são conservados até decidir eliminá-los. Pode eliminar itens individuais dentro da Aplicação, limpar todos os dados através das Definições Android ou desinstalar a Aplicação. As cópias de segurança Google Drive persistem até as eliminar manualmente da sua conta.

**Dados do Website:** Os emails da lista de espera são conservados até cancelar a subscrição, ou 12 meses após o lançamento público, o que ocorrer primeiro. Depois disso, os endereços são eliminados da base de dados Supabase.

## 9. Partilha e divulgação de dados

Não vendemos, alugamos nem trocamos os seus dados pessoais. Pode optar por partilhar dados da Aplicação através de exportações (GPX, KML, CSV, JSON), cartões de partilha de sessão, cópia de segurança Google Drive ou partilha de localização em direto num grupo Radar (Secção 3.5) — todos iniciados pelo utilizador. Se submeter comentários na aplicação, estes são processados em nosso nome pela Supabase (ver Secção 3.3). Os dados da lista de espera do Website são processados apenas pelos nossos subcontratantes nomeados (Supabase, Resend) para os fins descritos na Secção 4.

## 10. Os seus direitos (GDPR e internacionais)

### Direitos GDPR (Residentes UE/EEE)

- **Acesso** — os seus dados da Aplicação são totalmente acessíveis no seu dispositivo; para dados do Website, envie email para [support@sweeptrack.pro](mailto:support@sweeptrack.pro)
- **Retificação** — edite todos os registos diretamente na Aplicação, ou envie-nos um email para correções de dados do Website
- **Apagamento** — elimine através da eliminação na aplicação ou desinstalação; para dados do Website, cancele a subscrição ou envie-nos um email
- **Restrição** — controle todo o processamento iniciando/parando funcionalidades
- **Portabilidade de Dados** — exporte os dados da Aplicação via GPX, KML, CSV, JSON
- **Oposição** — pare qualquer funcionalidade a qualquer momento
- **Retirada do Consentimento** — a qualquer momento sem afetar o processamento anterior

### Reino Unido (UK GDPR)

Os seus direitos ao abrigo do UK GDPR e da Data Protection Act 2018 são equivalentes aos direitos GDPR acima. Pode contactar o [ICO](https://ico.org.uk).

### Austrália (Privacy Act 1988)

Tem direitos ao abrigo dos Australian Privacy Principles (APPs), incluindo o acesso e a correção. Pode contactar o [OAIC](https://www.oaic.gov.au).

### Canadá (PIPEDA)

Tem direitos ao abrigo do PIPEDA e da legislação provincial aplicável de privacidade, incluindo o acesso, a correção e a retirada do consentimento. Pode contactar o [Gabinete do Comissário de Privacidade do Canadá](https://www.priv.gc.ca).

### Residentes da Califórnia (CCPA/CPRA)

**Não** vendemos nem partilhamos quaisquer informações pessoais. Não utilizamos dados para publicidade comportamental entre contextos. Tem direitos de saber, eliminar, limitar a utilização de dados sensíveis e de não discriminação.

### Residentes brasileiros (LGPD)

Aplicam-se direitos equivalentes ao abrigo da Lei Geral de Proteção de Dados. Pode contactar a [ANPD](https://www.gov.br/anpd).

### Nova Zelândia (Privacy Act 2020)

Tem direitos ao abrigo do Privacy Act 2020, incluindo o acesso e a correção. Pode contactar o [Comissário de Privacidade NZ](https://www.privacy.org.nz).

### Outras jurisdições

Independentemente da sua localização, tem controlo total sobre os seus dados. Onde a lei local conceder direitos adicionais de privacidade que não possam ser renunciados por contrato, esses direitos aplicam-se.

## 11. Privacidade das crianças

Nem a Aplicação nem o Website são direcionados a crianças menores de 18 anos. O utilizador-alvo da Aplicação é um detectorista adulto; muitas funcionalidades (cofre de permissões, acordos com proprietários de terrenos, assinaturas digitais, compras) requerem o estatuto legal de adulto na maioria das jurisdições. Não recolhemos conscientemente informações pessoais de crianças menores de 18 anos. Se acredita que uma criança utilizou a Aplicação ou o Website, pode eliminar os seus dados limpando os dados da Aplicação, desinstalando ou cancelando a subscrição da lista de espera.

## 12. Permissões explicadas (Aplicação)

- **ACCESS_FINE_LOCATION** — GPS para rastreio de percurso durante as sessões e, enquanto estiver num grupo Radar, para partilhar a sua posição com esse grupo
- **ACCESS_COARSE_LOCATION** — localização aproximada como alternativa quando o GPS preciso não está disponível
- **FOREGROUND_SERVICE / FOREGROUND_SERVICE_LOCATION** — mantém o rastreador GPS a funcionar como um serviço em primeiro plano, para que o rastreio (e a partilha do Radar, enquanto estiver num grupo) continue com o ecrã desligado
- **CAMERA** — capturar fotos e vídeos para registo de achados, e ler o código QR de um grupo Radar
- **RECORD_AUDIO** — gravar notas áudio para achados
- **READ/WRITE_CALENDAR** — escreve os lembretes de validade das permissões do cofre no calendário local do seu dispositivo. Se tiver ativada a sincronização com um calendário na nuvem no Android (por exemplo, sincronização do Google Calendar), esses lembretes serão sincronizados com a sua conta juntamente com o resto do seu calendário — essa sincronização é controlada pelas suas definições Android, não pela Aplicação
- **INTERNET** — meteo, geocodificação, marés, mapas e transferências de mapas offline, a compra Pro, Radar, cópia de segurança no Google Drive, e diagnósticos e comentários opcionais
- **ACCESS_NETWORK_STATE** — detetar o estado offline antes de efetuar chamadas de rede
- **REQUEST_IGNORE_BATTERY_OPTIMIZATIONS** — pedir ao Android que não termine o rastreador GPS durante sessões prolongadas, nem a partilha do Radar com o ecrã desligado. O Android mostra o seu próprio pedido, e pode recusar
- **POST_NOTIFICATIONS** — a notificação de rastreio GPS e os alertas do guarda perimetral
- **VIBRATE** — alertas de limite do guarda perimetral e o feedback tátil da Aplicação
- **com.android.vending.BILLING** — a compra única do Pro através do Google Play
- **WAKE_LOCK** — declarada por bibliotecas que a Aplicação utiliza (Google Play Services, Firebase, o agendador de tarefas em segundo plano do Android) para concluir tarefas curtas em segundo plano
- **USE_BIOMETRIC / USE_FINGERPRINT** — declaradas por uma biblioteca incluída na Aplicação; a própria Aplicação nunca pede a sua impressão digital nem o seu rosto
- **ACCESS_ADSERVICES_ATTRIBUTION** — declarada pela biblioteca Firebase Analytics da Google; a Aplicação não mostra anúncios, e a permissão do ID de publicidade (AD_ID) foi removida da Aplicação
- **Install referrer (BIND_GET_INSTALL_REFERRER_SERVICE)** e **READ_GSERVICES** — declaradas por bibliotecas da Google que a Aplicação utiliza (Firebase, Google Play Services)

Pode revogar qualquer permissão a qualquer momento através das Definições Android.

## 13. Cookies e rastreio

**A Aplicação** não utiliza cookies, web beacons, etiquetas pixel, impressões digitais de dispositivo ou quaisquer outras tecnologias de rastreio. **O Website** não define cookies de primeira parte; ver Secção 4.3 para divulgação completa dos cookies do Website.

## 14. Transferências internacionais de dados

**Dados da Aplicação:** Uma vez que todos os dados de deteção são armazenados localmente no seu dispositivo, não ocorrem transferências internacionais dos seus dados de deteção sob o nosso controlo. As chamadas API a terceiros (Secção 3.2), a cópia de segurança opcional no Google Drive, os diagnósticos opcionais do Firebase, a partilha de localização opcional do Grupo em Direto (Secção 3.5, através da Firebase da Google) e os comentários opcionais podem ser processados nas jurisdições onde esses serviços operam.

**Dados do Website:** Os emails da lista de espera são armazenados na UE (Irlanda) pela Supabase e processados pelo Resend (UE, Irlanda). Se aceder ao Website a partir de fora da UE, o seu email é transferido para a UE para processamento.

## 15. Notificação de violação de dados

**Aplicação:** Os seus dados de deteção guardados são armazenados no seu dispositivo, não em servidores que operemos, pelo que não ficam expostos por uma violação da nossa infraestrutura. A única exceção é a funcionalidade opcional Grupo em Direto (Secção 3.5): enquanto estiver num grupo, a sua localização em direto é mantida transitoriamente na Firebase da Google, com acesso restrito por regras do lado do servidor aos membros desse grupo. Se tomarmos conhecimento de uma vulnerabilidade na Aplicação, lançaremos uma atualização e notificaremos os utilizadores através da Aplicação ou do site. Os comentários opcionais que submeter são detidos pelo nosso subcontratante Supabase ao abrigo dos seus próprios protocolos de notificação de violações.

**Website:** Os nossos subcontratantes (Supabase, Resend) mantêm os seus próprios protocolos de notificação de violações. No caso improvável de uma violação que afete o seu email da lista de espera, notificá-lo-emos a si e à autoridade de controlo competente (ANSPDCP) no prazo de 72 horas, conforme exigido pelo GDPR.

## 16. Alterações a esta política

Podemos atualizar esta Política de Privacidade para refletir alterações na funcionalidade ou nas leis aplicáveis. A data "Última atualização" será revista. As alterações materiais serão comunicadas através da Aplicação ou do site.

## 17. Políticas de privacidade de terceiros

- [Google (Maps, Drive, Sign-In, geocodificador da plataforma)](https://policies.google.com/privacy)
- [Firebase (Analytics e Crashlytics — apenas opt-in)](https://firebase.google.com/support/privacy)
- [RevenueCat](https://www.revenuecat.com/privacy)
- [Open-Meteo](https://open-meteo.com/en/terms)
- [USGS The National Map](https://www.usgs.gov/privacy-policies) (transferências de mapas offline nos Estados Unidos)
- [Esri/ArcGIS](https://www.esri.com/en-us/privacy/overview)
- [eHarta / geo-spatial.org](https://www.geo-spatial.org)
- [Cloudflare](https://www.cloudflare.com/privacypolicy/) (proxy de mosaicos de mapas históricos)
- [NOAA](https://www.noaa.gov/privacy-policy)
- [Vercel](https://vercel.com/legal/privacy-policy) (Alojamento Website + análises)
- [Supabase](https://supabase.com/privacy) (Base de dados Website + comentários na aplicação)
- [Resend](https://resend.com/legal/privacy-policy) (Email Website)

## 18. Contacte-nos

**Coc Lorand-Adrian P.F.A.** (operando como Loriba)  
CUI: 41299288 · Reg. F24/646/2019  
Email: [support@sweeptrack.pro](mailto:support@sweeptrack.pro)  
Website: [https://sweeptrack.pro](https://sweeptrack.pro)

Para consultas relacionadas com GDPR, também pode contactar a ANSPDCP (Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal) em [dataprotection.ro](https://www.dataprotection.ro).

---

Esta Política de Privacidade entra em vigor a 12 de maio de 2026 e aplica-se a todas as versões do SweepTrack Pro.
