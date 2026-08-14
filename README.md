# Comparador de Personagens

Script simples em JavaScript que cria uma lista de personagens e compara os atributos de cada um contra todos os outros.

## Como a comparação funciona
 
Para cada par de personagens, o script olha três atributos — velocidade, força e resistência — e, um por um, pergunta "quem tem o número maior aqui?".
 
Para cada atributo, existem só três resultados possíveis:
- Se o valor de um personagem é maior que o do outro → ele "vence" naquele atributo
- Se é o valor do outro que é maior → o outro vence
- Se os dois têm o mesmo valor → é empate
Isso se repete três vezes por par (uma vez pra cada atributo), então cada comparação entre dois personagens gera três resultados independentes — um personagem pode ser mais veloz, mas menos forte, por exemplo. Não existe um "vencedor geral" calculado automaticamente; é uma comparação atributo por atributo, isolada.
 
Por exemplo, comparando Peter Parker (velocidade 90, força 40, resistência 30) com Bruce Banner/Hulk (velocidade 30, força 90, resistência 70):
 
- **Velocidade**: Peter Parker vence (90 > 30)
- **Força**: Hulk vence (90 > 40)
- **Resistência**: Hulk vence (70 > 30)

## Executando

```bash
node nome_do_arquivo.js
```

O resultado aparece no console, com uma seção de descrição seguida de uma seção de comparação para cada par de personagens.