/*スライド数に関係するかと思ったけど中身変えても変わらず。後回し*/
new Vue({
  el: '#carousel3d',
  data: {
    slides: 6
  },
  components: {
    'carousel-3d': window['carousel-3d'].Carousel3d,
    'slide': window['carousel-3d'].Slide
  }
})
