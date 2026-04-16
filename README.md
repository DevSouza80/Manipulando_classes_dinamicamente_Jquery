# 📘 Manipulação de Classes Dinamicamente com jQuery

Este projeto demonstra como manipular classes, atributos e elementos no DOM utilizando jQuery de forma simples e prática.

---

## 📌 Código Base

```javascript
$(function(){

  $('.box1').addClass('minhaclasse');

  //$('.minhaclasse').remove();

  $('.box1').removeClass('minhaclasse');

  var el = $('.box1').find('.child1').find('.child2');

  el.css('color','green');

  $('minhatag').attr('meuattr','outrovalor');

  alert($('minhatag').attr('meuattr'));

});
```

---

## 🧠 O que este código faz?

O código é executado assim que o DOM da página é carregado, graças ao uso do:

```javascript
$(function(){ ... })
```

Isso garante que todos os elementos já estejam disponíveis para manipulação.

---

## 🔧 Manipulação de Classes

### ➕ Adicionando uma classe

```javascript
$('.box1').addClass('minhaclasse');
```

* Adiciona a classe `minhaclasse` ao elemento com classe `.box1`
* Muito usado para aplicar estilos dinâmicos

---

### ➖ Removendo uma classe

```javascript
$('.box1').removeClass('minhaclasse');
```

* Remove a classe previamente adicionada
* Útil para alternar estados (ex: ativo/inativo)

---

### ❌ Removendo elemento (comentado no código)

```javascript
//$('.minhaclasse').remove();
```

* Remove completamente o elemento do DOM
* ⚠️ Cuidado: essa ação não pode ser desfeita facilmente

---

## 🔍 Navegação entre elementos (find)

```javascript
var el = $('.box1').find('.child1').find('.child2');
```

* Busca elementos filhos dentro de `.box1`
* Primeiro `.child1`, depois `.child2`
* Retorna o elemento final encontrado

💡 Equivalente simplificado:

```javascript
var el = $('.box1 .child1 .child2');
```

---

## 🎨 Alterando CSS dinamicamente

```javascript
el.css('color','green');
```

* Altera a cor do texto para verde
* Pode ser usado para qualquer propriedade CSS

---

## 🏷️ Manipulação de atributos

### ➕ Adicionando/modificando atributo

```javascript
$('minhatag').attr('meuattr','outrovalor');
```

* Define o atributo `meuattr` com valor `outrovalor`

---

### 👀 Lendo atributo

```javascript
alert($('minhatag').attr('meuattr'));
```

* Exibe o valor do atributo em um alerta

---

## ⚠️ Observações importantes

* `minhatag` deve ser uma tag HTML válida ou um seletor correto
* Sempre use `.` para classes e `#` para IDs
* Evite manipular o DOM excessivamente para não impactar performance

---

## 🚀 Possíveis melhorias

* Usar `.toggleClass()` para alternar classes automaticamente
* Adicionar eventos (`click`, `hover`)
* Substituir `alert` por interfaces mais modernas

---

## 📚 Conclusão

Este exemplo mostra conceitos fundamentais do jQuery:

* Manipulação de classes
* Navegação no DOM
* Alteração de estilos
* Manipulação de atributos

Esses conceitos são essenciais para criar interações dinâmicas em páginas web.

---

💡 Dica: Apesar do jQuery ainda ser útil, hoje em dia muitos projetos utilizam JavaScript puro (Vanilla JS) ou frameworks modernos como React.
