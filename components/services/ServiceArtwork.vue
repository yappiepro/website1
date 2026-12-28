<script setup>
defineProps({ kind: { type: String, required: true } })
</script>

<template>
  <svg viewBox="0 0 360 236" fill="none" stroke="#181714" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path stroke="white" opacity=".6" stroke-dasharray="3 6" stroke-width="1" d="M7 162 288 22M74 218 353 79M9 85 290 225M80 17 350 152M65 41v145M295 45v150"/>
    <g :key="kind" class="drawing">
      <g v-if="kind === 'site'" transform="matrix(1 -.16 0 1 4 25)">
        <rect x="68" y="52" width="216" height="144" rx="9" fill="#171715"/>
        <rect x="60" y="43" width="216" height="144" rx="9" fill="white"/>
        <path d="M60 69H276M73 56h2m8 0h2m8 0h2M80 94h71M80 105h52M80 126h34M80 135h56"/>
        <rect x="80" y="151" width="47" height="14" rx="7" fill="#171715"/>
        <rect x="168" y="86" width="90" height="80" fill="#ff6827"/>
        <circle cx="191" cy="107" r="9" fill="white"/><path d="m168 150 26-22 15 13 25-32 24 30v27h-90z" fill="#171715"/>
        <path d="m222 147 61 39-26 4 20 32-16 7-18-33-16 18z" fill="#171715"/>
        <path d="m217 141 61 39-26 4 20 32-16 7-18-33-16 18z" fill="white"/>
      </g>
      <g v-else-if="kind === 'post'" transform="rotate(-10 180 120)">
        <rect x="115" y="32" width="142" height="186" rx="9" fill="#171715" transform="rotate(18 180 120)"/>
        <rect x="111" y="27" width="142" height="186" rx="9" fill="white" transform="rotate(12 180 120)"/>
        <rect x="102" y="20" width="142" height="186" rx="9" fill="white"/>
        <circle cx="127" cy="44" r="10" fill="#171715"/>
        <path d="M146 41h57m-57 8h32M117 154h104m-104 10h86m-86 10h96m-96 10h55"/>
        <path d="M117 65h112v76H117z" fill="#ff6827"/>
        <path d="m142 112 22-12 30-22v49l-30-10-22 2z" fill="white"/>
        <path d="m151 119 6 13h8l-5-14M164 100v17M202 93l8-6m-7 16h12m-13 9 9 5"/>
      </g>
      <g v-else-if="kind === 'search'" transform="rotate(-8 180 125)">
        <rect x="52" y="47" width="223" height="145" rx="12" fill="#171715"/>
        <rect x="45" y="40" width="223" height="145" rx="12" fill="white"/>
        <rect x="61" y="56" width="190" height="28" rx="14" fill="#ff6827"/>
        <circle cx="79" cy="69" r="6" fill="white"/><path d="m84 74 5 5M63 105h65m-65 10h87m-87 8h64m-64 20h57m-57 10h89m-89 8h73"/>
        <path d="m241 154 52 52q10 10 20-1t-2-19l-54-50" fill="#171715"/>
        <circle cx="211" cy="110" r="57" fill="#171715"/><circle cx="206" cy="105" r="57" fill="white"/>
        <circle cx="206" cy="105" r="46" fill="#ffede3"/>
        <path stroke-width="5" d="M179 95h51m-51 13h58m-58 13h32"/>
      </g>
      <g v-else-if="kind === 'target'">
        <g transform="matrix(.86 -.22 0 1 22 37)">
          <circle cx="167" cy="120" r="91" fill="#171715"/>
          <circle v-for="r in [91,71,51,31,11]" :key="r" cx="151" cy="116" :r="r" :fill="r % 40 === 11 ? 'white' : '#ff6827'"/>
        </g>
        <path d="m153 120 111-72 9 10z" fill="#171715"/>
        <path d="m153 120 110-72 12-29 34-15-13 32 31 4-36 19-28-11" fill="white"/>
        <path d="m263 48 33-12"/>
      </g>
      <g v-else-if="kind === 'flow'">
        <path d="M180 80v38m-99 36v-36h198v36m-99-36v36" stroke-width="4"/>
        <circle cx="180" cy="118" r="6" fill="white"/>
        <g v-for="([x,y],i) in [[180,51],[81,170],[180,170],[279,170]]" :key="x+y" :transform="'translate('+x+' '+y+')'">
          <path d="m-40 1 40-20 40 20v17L0 38l-40-20z" fill="#171715"/>
          <path d="M-40 0 0-20 40 0 0 20z" fill="white"/>
          <path d="m-40 0 40 20v13l-40-20z" fill="#ff6827"/>
          <path v-if="i===0" d="m-11 0 8 5L12-5" stroke-width="4"/>
          <ellipse v-else rx="10" ry="5" fill="#171715"/>
        </g>
      </g>
      <g v-else-if="kind === 'chat'">
        <g transform="matrix(1 -.17 0 1 0 30)">
          <path d="M64 42h155q14 0 14 14v68q0 14-14 14h-92l-32 24v-24H64q-14 0-14-14V56q0-14 14-14" fill="#171715"/>
          <path d="M58 34h155q14 0 14 14v68q0 14-14 14h-92l-32 24v-24H58q-14 0-14-14V48q0-14 14-14" fill="white"/>
          <path d="M72 62h125M72 77h102M72 92h53"/>
        </g>
        <g transform="rotate(9 225 150)">
          <path d="M152 109h139q14 0 14 14v54q0 14-14 14h-14v25l-36-25h-89q-14 0-14-14v-54q0-14 14-14" fill="#171715"/>
          <path d="M146 101h139q14 0 14 14v54q0 14-14 14h-14v25l-36-25h-89q-14 0-14-14v-54q0-14 14-14" fill="white"/>
          <circle v-for="x in [182,215,248]" :key="x" :cx="x" cy="142" r="8" fill="#ff6827"/>
        </g>
      </g>
      <g v-else-if="kind === 'audit'" transform="rotate(-9 180 118)" fill="white">
        <rect x="114" y="30" width="147" height="188" rx="10" fill="#171715"/>
        <rect x="105" y="22" width="147" height="188" rx="10"/>
        <rect x="144" y="10" width="68" height="30" rx="6" fill="#ff6827"/>
        <g v-for="y in [70,115,160]" :key="y" :transform="'translate(125 '+y+')'">
          <rect width="22" height="22" rx="4"/><path d="m5 7 9 10 15-24" stroke="#d44100" stroke-width="5" fill="none"/>
          <path d="M43 5h60m-60 12h42"/>
        </g>
      </g>
      <g v-else-if="kind === 'profile'" transform="rotate(8 180 120)">
        <rect x="78" y="53" width="220" height="145" rx="12" fill="#171715"/>
        <rect x="70" y="44" width="220" height="145" rx="12" fill="white"/>
        <circle cx="133" cy="98" r="26" fill="#ff6827"/>
        <path d="M90 165a43 35 0 0 1 86 0z" fill="#171715"/>
        <path d="M195 93h68m-68 14h52m-52 14h64m-64 27h30" stroke-width="4"/>
      </g>
      <g v-else-if="kind === 'vk'" transform="rotate(-10 180 120)">
        <path d="M99 117h35l16 92h-33z" fill="#171715"/>
        <path d="M85 92h66l92-61v162l-92-51H85q-25-25 0-50" fill="white"/>
        <ellipse cx="243" cy="112" rx="29" ry="81" fill="#ff6827"/>
        <ellipse cx="243" cy="112" rx="13" ry="39" fill="#171715"/>
        <path d="M151 92v50m-61-32h32M289 80l19-17m-17 49h30m-32 31 19 16" stroke-width="4"/>
      </g>
      <g v-else-if="kind === 'funnel'">
        <g v-for="(w,i) in [115,83,51]" :key="w" :transform="'translate(180 '+(40+i*65)+')'">
          <path :d="'M-'+w+' 0h'+(2*w)+'l-28 43q-'+(w-28)+' 24 -'+(2*w-56)+' 0z'" :fill="['white','#ff6827','#171715'][i]"/>
          <ellipse :rx="w" ry="18" fill="white"/>
        </g>
      </g>
      <g v-else-if="kind === 'gear'" transform="translate(180 118)">
        <g v-for="(color,i) in ['#171715','white']" :key="color" :transform="i ? 'translate(-6 -6)' : 'translate(4 4)'">
          <path :fill="color" :d="Array.from({ length:40 },(_,n) => {
            const angle = n * Math.PI / 20
            const radius = n % 4 &lt; 2 ? 99 : 76
            return (n ? 'L' : 'M') + Math.cos(angle)*radius + ' ' + Math.sin(angle)*radius
          }).join(' ') + 'Z'"/>
        </g>
        <circle cx="-6" cy="-6" r="46" fill="#ff6827"/>
        <path d="m-31-5 17 18 32-37" stroke-width="7"/>
      </g>
      <g v-else-if="kind === 'local'">
        <path d="m44 189 42-96 67 19 61-19 76 18 29 94-96-19-76 25z" fill="white"/>
        <path d="m147 211 6-99m70 74-9-93M72 126l155 38 68-32"/>
        <path d="M184 171Q81 16 184 12q103 4 0 159" fill="#ff6827"/>
        <circle cx="184" cy="66" r="24" fill="white"/>
      </g>
      <g v-else>
        <g v-for="(h,i) in [36,64,100,152]" :key="h" :transform="'translate('+(81+i*62)+' '+(194-i*6)+')'">
          <path :d="'M-24 0v-'+h+'l24-12 24 12V0L0 12z'" fill="#171715"/>
          <path :d="'M-24 0v-'+h+'l24 12V12z'" fill="white"/>
          <path :d="'M-24 -'+h+'l24-12 24 12-24 12z'" fill="#ff9e61"/>
        </g>
        <path d="m50 119 61-61 24 16 79-64-7 43-10-15-61 58-26-18-48 54z" fill="white"/>
      </g>
    </g>
  </svg>
</template>
