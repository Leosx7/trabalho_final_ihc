# AcadOrganiza

Projeto de Interação Humano-Computador de Isaac Borges Laranjeira, Leonardo José Alencar de Carvalho, Osvaldo Cavalcante dos Santos e Paulo Gabriel Pereira e Silva, do curso de Análise e Desenvolvimento de Sistemas do IFPI.

## Usar a aplicação

Baixe [index.html](index.html) pelo botão de download do GitHub e abra o arquivo no navegador. Ele funciona sem instalação, cadastro ou conexão com a internet. Os dados ficam no navegador e no dispositivo utilizados.

Use **Nova atividade** para registrar o título, a disciplina, o tipo e o prazo. A agenda ordena as entregas por data. Busque pelo título ou pela disciplina, combine os filtros e use **Concluir** ou **Reabrir** para atualizar a situação. A exclusão pede confirmação.

## Material acadêmico

- [Relatório de IHC e questionário de sete perguntas](docs/AcadOrganiza_IHC.pdf)
- [Quatro protótipos editáveis no Inkscape](prototipos/)
- [Planilha com a resposta anonimizada e tabulação](docs/Coleta_anonima.xlsx)
- [Roteiro de teste e ficha para cada participante](docs/Roteiro_de_usabilidade.pdf)
- [Vídeo de demonstração](evidencias/demonstracao.mp4)

Os cinco perfis do relatório são hipóteses de projeto. Os itens cadastrados no vídeo são exemplos. A coleta exploratória reúne a resposta de um estudante do IFPI. O relatório apresenta o gráfico dessa resposta e, separadamente, um gráfico técnico do funcionamento da agenda. As sessões de usabilidade com participantes ainda não foram realizadas.

## Verificação técnica

O [teste de navegador](tests/demonstracao.cjs) percorre cadastro, edição de prazo, filtros, conclusão, recarga, cancelamento de exclusão, exclusão definitiva e reabertura. Também verifica a largura de 360 px e o fechamento do formulário com Escape. Para reproduzir na raiz do repositório, com Node.js e npm:

```sh
npm install --no-save playwright@1.56.1
npx playwright install --with-deps chromium
mkdir -p evidencias
node tests/demonstracao.cjs
```
