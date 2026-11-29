# Sistema de Compras

Sistema web para o setor de compras, com dois módulos:

- **Requisição de Compras**: o solicitante pede materiais, a requisição passa por aprovação (as emergenciais vão para o gestor) e segue para o setor de compras.
- **Leilão Reverso**: o setor de compras transforma requisições aprovadas em leilões, no formato inglês aberto ou fechado com rodadas. Os fornecedores dão lances por um portal com link exclusivo, e o sistema gera a ata de resultado em PDF com assinatura eletrônica.

## Funcionalidades

- Login com senha em cada módulo, com os perfis Administrador, Master e Usuário e uma matriz de acesso editável
- Cadastro de materiais por grupo, com Certificado de Aprovação (CA) para EPIs
- Histórico de preços por material; o último preço é sugerido como preço teto
- Gráfico do valor total por fornecedor
- Assinatura eletrônica do vencedor e do comprador, com código de verificação
- Integração com o módulo SST para importar funcionários (somente leitura), com situação ativo/inativo definida no sistema de compras
- Tema claro e escuro, e modo tela cheia

## Como usar

Abra o `index.html` no navegador ou acesse a versão publicada no GitHub Pages. No primeiro acesso, o sistema pede para criar o usuário Administrador.

Os dados ficam salvos no navegador (localStorage). Para que vários computadores compartilhem os mesmos dados e os e-mails saiam automaticamente, o sistema precisa de um servidor com banco de dados.

---

© Partner Sistemas Modulares. Todos os direitos reservados.
