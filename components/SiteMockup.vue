<script setup>
defineProps({
  type: { type: String, default: 'landing' },
  title: { type: String, default: 'Сайт компании' },
})
</script>

<template>
  <div class="mock-browser" :class="`mock-${type}`" aria-hidden="true">
    <div class="mock-toolbar"><i></i><i></i><i></i><span></span><b>●</b></div>
    <div class="mock-page">
      <header class="mock-nav"><b>{{ title }}</b><span></span><span></span><span></span><i></i></header>
      <div class="mock-hero">
        <div><b></b><b></b><small></small><i></i></div>
        <span class="mock-hero-image"></span>
      </div>
      <div class="mock-badges"><i></i><i></i><i></i></div>
      <div v-if="type === 'shop'" class="mock-products"><i v-for="n in 6" :key="n"><b></b><span></span><small></small></i></div>
      <div v-else class="mock-sections">
        <div><i></i><span></span><span></span><b></b></div>
        <div><i></i><span></span><span></span><b></b></div>
      </div>
      <footer class="mock-footer"><i></i><i></i><i></i></footer>
    </div>
  </div>
</template>

<style scoped>
.mock-browser{width:100%;height:100%;overflow:hidden;border:1px solid #96958e;border-radius:5px;background:#fff;color:#222;box-shadow:0 6px 16px rgba(20,20,18,.05)}
.mock-toolbar{height:15px;display:flex;align-items:center;gap:3px;padding:0 5px;border-bottom:1px solid #ddd;background:#f8f8f6}
.mock-toolbar i{width:3px;height:3px;border:1px solid #999;border-radius:50%}.mock-toolbar span{height:5px;flex:1;margin:0 5px;border:1px solid #d6d6d2;border-radius:3px}.mock-toolbar b{font-size:4px;color:#777}
.mock-page{height:calc(100% - 15px);padding:7% 8%;display:flex;flex-direction:column;gap:7%;overflow:hidden}
.mock-nav{height:8%;display:flex;align-items:center;gap:5%;flex:none;border-bottom:1px solid #e4e3df;font-size:clamp(3px,.5vw,7px)}.mock-nav b{font-weight:700;margin-right:auto}.mock-nav span{width:9%;height:2px;background:#c9c8c3}.mock-nav i{width:12%;height:7px;background:#171717}
.mock-hero{height:30%;display:grid;grid-template-columns:1fr .8fr;gap:8%;align-items:center;flex:none}.mock-hero>div{display:flex;flex-direction:column;gap:5px}.mock-hero>div>b{height:5px;background:#282825}.mock-hero>div>b:nth-child(2){width:74%}.mock-hero>div>small{width:85%;height:11px;margin-top:3px;background:repeating-linear-gradient(to bottom,#d1d0ca 0 1px,transparent 1px 4px)}.mock-hero>div>i{width:38%;height:8px;margin-top:5px;background:#222}.mock-hero-image{height:82%;background:linear-gradient(135deg,#efeee9,#d8d7d0);border:1px solid #deddd7}
.mock-badges{height:7%;display:flex;gap:6%;align-items:center;flex:none;border-top:1px solid #ecebe7;border-bottom:1px solid #ecebe7}.mock-badges i{height:3px;flex:1;background:#c8c7c1}
.mock-sections{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:8%}.mock-sections>div{display:flex;flex-direction:column;gap:5px}.mock-sections i{height:32%;background:#eeede8}.mock-sections span{height:3px;background:#d1d0ca}.mock-sections span:last-of-type{width:70%}.mock-sections b{height:6px;width:35%;margin-top:3px;background:#333}
.mock-products{flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:5%}.mock-products i{display:flex;flex-direction:column;gap:3px}.mock-products i>b{height:55%;background:#eeede8;border:1px solid #e0dfd9}.mock-products i>span{height:3px;background:#aaa}.mock-products i>small{height:3px;width:55%;background:#d2d1ca}
.mock-footer{height:12%;display:flex;gap:10%;align-items:center;padding:0 5%;flex:none;background:#272725}.mock-footer i{height:3px;flex:1;background:#aaa}
</style>
