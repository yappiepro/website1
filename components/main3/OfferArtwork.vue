<script setup>
defineProps({ industry: { type: Number, required: true } })
</script>

<template>
  <div class="artwork" aria-hidden="true">
    <svg viewBox="0 0 400 320" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
      <g :key="industry" class="drawing">
        <!-- Аксонометрия дома -->
        <g v-if="industry === 0">
          <path d="M22 215 204 306M198 309 381 217M24 148 344 308M60 295 370 140M85 65V272M311 35V264" class="guide"/>
          <path fill="currentColor" d="m85 222 116 58 146-73-116-58z"/>
          <path fill="white" d="m85 211 116 58v-96l-58-90-58 32z"/>
          <path fill="white" d="m201 269 110-55v-96l-110 55z"/>
          <path fill="currentColor" d="m77 119 66-39 110-55-66 39z"/>
          <path fill="white" d="m143 80 110-55 67 96-110 55z"/>
          <path v-for="i in 9" :key="i" :d="'M'+(143+11*i)+' '+(80-5.5*i)+'l67 96'" stroke-width="1"/>
          <path d="m77 119 66-39 67 96 110-55" stroke-width="5"/>
          <path fill="currentColor" d="m100 218 29 15v-66l-29-15zM144 203l42 21v-43l-42-21zM218 191l76-38v69l-76 38z"/>
          <path stroke="white" d="M243 180v67m26-80v67m-104-62v40"/>
          <circle cx="123" cy="199" r="2" fill="white" stroke="none"/>
          <path d="m78 233 116 58m18-6 108-54m-242-4v12m116 46v12m18-18v12m108-66v12" stroke-width="1.5"/>
        </g>
        <!-- Договор с правками -->
        <g v-else-if="industry === 1">
          <path class="guide" d="M16 87 310 14M34 300 383 213M100 48l63 252M274 8l61 244"/>
          <g transform="rotate(-14 200 160)">
            <path fill="currentColor" d="M118 56h183v228H118z"/>
            <path fill="white" d="M105 41h141l42 42v186H105z"/>
            <path fill="var(--coral)" d="M246 41v42h42z"/>
            <path stroke-width="8" d="M129 80h80"/>
            <path d="M129 109h133m-133 13h133m-133 13h74m-74 36h133m-133 13h80m-80 55h68"/>
            <path stroke="var(--coral)" stroke-width="8" d="M129 151h124"/>
            <path d="M132 232q53-71 21-10t20-4q-6 15 15 6"/>
          </g>
          <g transform="translate(314 86) rotate(34)">
            <path fill="white" d="M0 0h24v139l-12 30-12-30z"/><path fill="currentColor" d="M10 0h14v139H10zM8 158l4 11 4-11z"/><path d="M0 139h24"/>
          </g>
        </g>
        <!-- Три детали из одной серии -->
        <g v-else-if="industry === 2">
          <path class="guide" d="M28 140 270 19M75 274 356 134M96 167l258 129M34 58l274 137M208 9v299"/>
          <g v-for="y in [218,148,78]" :key="y" :transform="'translate(200 '+y+')'">
            <path fill="currentColor" d="M-104 0v30l104 48 104-48V0z"/>
            <path fill="white" d="M-104 0 0 48v30l-104-48zM-104 0 0-48 104 0 0 48z"/>
            <ellipse rx="46" ry="22" fill="currentColor"/>
            <path d="M-40 11q40-23 80 0" fill="white"/>
            <ellipse v-for="x in [-73,73]" :key="x" :cx="x" rx="8" ry="4" fill="currentColor"/>
            <path d="m-91 15 78 36m-78-28 78 36" stroke-width="1"/>
          </g>
        </g>
        <!-- Разбор переписки -->
        <g v-else>
          <path class="guide" d="M30 80h342M30 244h342M81 22v270M322 26v272M24 265 375 68"/>
          <path fill="currentColor" d="M62 64h216v118H136l-46 36v-36H62z"/>
          <path fill="white" d="M51 52h216v118H125l-46 36v-36H51z"/>
          <path d="M78 83h152M78 104h119M78 125h65" stroke-width="6"/>
          <path fill="currentColor" d="M158 144h198v100h-30v39l-46-39H158z"/>
          <path fill="white" d="M148 134h198v100h-30v39l-46-39H148z"/>
          <circle v-for="x in [201,246,291]" :key="x" :cx="x" cy="185" r="11" fill="var(--coral)"/>
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.artwork { --coral:#ff631f; display:grid; place-items:center; background:var(--coral); border-radius:12px; height:100%; min-height:310px; position:relative }
svg { position:absolute; width:100%; height:100%; max-height:400px }
.guide { stroke-width:1; stroke-dasharray:4 4; opacity:.5 }
@media(max-width:760px) { .artwork { height:clamp(170px,46vw,230px); min-height:0 } }
@media(prefers-reduced-motion:no-preference) {
  .drawing { animation:draw .28s cubic-bezier(.2,.8,.2,1) }
  @keyframes draw { from { opacity:.4; transform:translateY(10px) } }
}
</style>
