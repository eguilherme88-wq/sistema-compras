# Sistema de Compras

Sistema web para o setor de compras, com dois módulos:

- **Requisição de Compras**: o solicitante pede materiais, a requisição passa por aprovação (as emergenciais vão para o gestor) e segue para o setor de compras.
- **Leilão Reverso**: o setor de compras transforma requisições aprovadas em leilões, no formato inglês aberto ou fechado com rodadas. Os fornecedores dão lances por um portal com link exclusivo, e o sistema gera a ata de resultado em PDF com assinatura eletrônica.

## Funcionalidades

- Requisição por categorias, com busca de material e escolha de tamanho (botinas e materiais com numeração)
- Calendário mensal de compras (Admin e Master): para cada semana do mês, as categorias liberadas; o modelo vale para todos os meses, e categorias fora da semana só entram como emergenciais
- Login com senha em cada módulo, com os perfis Administrador, Master e Usuário e uma matriz de acesso editável
- Cadastro de materiais por grupo, com Certificado de Aprovação (CA) para EPIs
- Histórico de preços por material; o último preço é sugerido como preço teto
- Gráfico do valor total por fornecedor
- Assinatura eletrônica do vencedor e do comprador, com código de verificação
- Integração com o módulo SST para importar funcionários (somente leitura), com situação ativo/inativo definida no sistema de compras
- Tema claro e escuro, e modo tela cheia

## Instalar como app (Windows, Linux, Android, iPhone e iPad)

Endereço: **https://eguilherme88-wq.github.io/sistema-compras/**

- **Windows e Linux**: abra no Chrome ou no Edge e clique em **Instalar app** (no próprio sistema ou no ícone ⊕ da barra de endereço). O app aparece no Menu Iniciar ou no menu de aplicativos.
- **Android (celular e tablet)**: abra no Chrome e toque em **Instalar app**.
- **iPhone e iPad**: abra no Safari, toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.

O app funciona sem internet depois de aberto uma vez, e as atualizações chegam sozinhas.

### Convivência com outros apps

O Partner Compras é instalado separado do **SST Modular** e de outros apps do mesmo domínio:

- escopo e identidade próprios (`/sistema-compras/`), com nome e ícones exclusivos;
- service worker `sw.js` limitado ao próprio escopo, com caches de prefixo `partner-compras-`, apagando só os próprios caches;
- dados no navegador com chaves de prefixo `leilaoReverso_`, sem apagar nem ler as chaves de outros apps.

## Como usar

Abra o `index.html` no navegador, acesse a versão publicada no GitHub Pages ou instale o app. No primeiro acesso, o sistema pede para criar o usuário Administrador.

Os dados ficam salvos no navegador (localStorage). Para que vários computadores compartilhem os mesmos dados e os e-mails saiam automaticamente, o sistema precisa de um servidor com banco de dados.

---

© Partner Sistemas Modulares. Todos os direitos reservados.

## Dados na nuvem (Firebase `partner-compras`)

Quando aberto pelo endereço publicado (https://eguilherme88-wq.github.io/sistema-compras/), o sistema guarda tudo no
Firestore do projeto **partner-compras** e funciona em qualquer aparelho:

- **Equipe da empresa**: entra com a **matrícula** (lista de funcionários do SST) e senha. O primeiro acesso cria o Administrador,
  que depois cadastra os demais usuários escolhendo o funcionário. Funcionário inativo não entra.
- **Fornecedor**: abre o link do convite no próprio celular ou computador, sem cadastro. Vê só o leilão dele, sem os nomes dos
  concorrentes; propostas lacradas só aparecem depois do fim de cada rodada. O horário dos lances é o do servidor.
- Regras de segurança: `firestore.rules` (publicadas no console do Firebase).
- O arquivo `.html` baixado e aberto no computador continua funcionando no modo local (dados só naquele navegador).

## Empresas (um projeto Firebase por empresa)

| Endereço | Empresa | Projeto Firebase |
|---|---|---|
| `/sistema-compras/` | Partner | `partner-compras` |
| `/sistema-compras/essencis/` | Catarinense Engenharia Ambiental (Essencis) | `partner-compras-essencis` (conta essencisjoinville@gmail.com) |

A pasta de cada empresa tem só um `index.html` que carrega o app principal e um `manifest.webmanifest` próprio
(app instalável separado). A configuração do Firebase de cada empresa fica em `EMPRESAS`, no início do script do `index.html`.
Para uma nova empresa: criar o projeto (Firestore + Authentication e-mail/senha e anônimo + domínio `eguilherme88-wq.github.io`),
publicar `firestore.rules`, adicionar a entrada em `EMPRESAS` e copiar a pasta `essencis/` com o novo nome.

## Material crítico e homologação de fornecedores

- Em **Grupos**, marque **⚠ Grupo crítico**: todos os materiais e serviços do grupo passam a ser críticos. O item aparece com o selo *crítico* na requisição (tela, aprovação e PDF), na lista de compras pendentes e em todas as telas de compra.
- **Serviços**: cadastro próprio (menu *Serviços*), com grupo, código, descrição, unidade e escopo. Entram nas requisições, leilões, cotações e pedidos como os materiais.
- Item de grupo crítico só pode ser comprado de fornecedor **homologado** (ou homologado com restrição) **dentro da validade**. O bloqueio vale para leilão (publicação), cotação (escolha e aprovação), pequeno valor, pedido direto por contrato e compra direta.
- **De onde vem a homologação**: com a integração ligada, do app *Homologação de fornecedores críticos*, pelo CNPJ. No app Homologação, gere a chave em *Configurações › Integração com o Sistema de Compras* e cole no Compras em *Configurações › Integração com a Homologação*. A lista é relida a cada 10 minutos ou pelo botão *Sincronizar agora*. Sem a integração, vale a situação e a validade informadas no cadastro de cada fornecedor.
