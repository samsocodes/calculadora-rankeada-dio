## Calculadora de Partidas Rankeadas

Projeto desenvolvido para o desafio do Bootcamp "Blip - Logica de Programação com JavaScript" DIO que calcula o saldo e nível de um jogador baseado em vitórias e derrotas.

## Desafio

O desafio proposto consiste em criar uma função que recebe como parâmetro a quantidade de vitórias e derrotas de um jogador, calcula o saldo de Rankeadas (vitórias - derrotas) e determina o nível do jogador com base na quantidade de vitórias.

Requisitos obrigatórios:

· ✅ Variáveis - Para armazenar dados
· ✅ Operadores - Para cálculos e comparações
· ✅ Laços de repetição - Para testar múltiplos casos
· ✅ Estruturas de decisões - Para determinar o nível
· ✅ Funções - Para organizar a lógica do programa

Regras de classificação por nível:

· Ferro - Vitórias < 10
· Bronze - 11 ≤ Vitórias ≤ 20
· Prata - 21 ≤ Vitórias ≤ 50
· Ouro - 51 ≤ Vitórias ≤ 80
· Diamante - 81 ≤ Vitórias ≤ 90
· Lendário - 91 ≤ Vitórias ≤ 100
· Imortal - Vitórias ≥ 101

## Lógica da Solução

1. Estrutura Principal

A solução é dividida em três funções principais:

· calcularRank(): Calcula saldo e determina nível
· exibirRank(): Exibe resultado formatado
· testarVariosCasos(): Testa múltiplos cenários automaticamente

2. Cálculo do Saldo

```javascript
let saldoVitorias = vitorias - derrotas;
```

A diferença entre vitórias e derrotas determina o saldo do jogador, representando seu desempenho líquido.

3. Determinação do Nível

A lógica utiliza uma cadeia de if-else if para verificar em qual faixa de vitórias o jogador se encontra:

```javascript
if (vitorias < 10) {
    nivel = "Ferro";
} else if (vitorias >= 11 && vitorias <= 20) {
    nivel = "Bronze";
}
// ... continua para outros níveis
```

Observação importante: A lógica considera apenas o número de vitórias para determinar o nível, não o saldo. O saldo é calculado apenas para exibição, conforme especificado no desafio.

4. Tratamento de Caso Especial

Notou-se que há uma lacuna na especificação: o que acontece com exatamente 10 vitórias? A solução trata esse caso no else final, atribuindo "Ferro".

5. Testes Automatizados

A função testarVariosCasos() demonstra:

· Uso de array de objetos para armazenar casos de teste
· Laço for para iterar sobre todos os casos
· Verificação de todos os níveis possíveis

## Aprendizados

· Manipulação de variáveis e operadores matemáticos
· Controle de fluxo com estruturas condicionais
· Uso de funções para modularização
· Laços de repetição para automação de testes
· Boas práticas de organização de código
