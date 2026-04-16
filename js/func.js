 $(function(){

      // Adiciona classe
      $('.box1').addClass('minhaclasse');

      // Remove classe
      $('.box1').removeClass('minhaclasse');

      // Navegação no DOM
      var el = $('.box1').find('.child1').find('.child2');

      // Altera CSS
      el.css('color', 'green');

      // Manipula atributo
      $('minhatag').attr('meuattr', 'outrovalor');

      // Exibe valor do atributo
      alert($('minhatag').attr('meuattr'));

    });
