<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { ArrowRight, ArrowUpRight, Check, CircleCheck, Mail, MessageCircle, Send } from 'lucide-vue-next'
import { cleanContactName, formatContactPhone, phoneCaret, phoneDigitPositions, phoneDigits } from '~/utils/contactFormFields'

defineProps<{ telegramUrl: string; maxUrl: string }>()

const channels = [
  { label: 'Telegram', icon: Send },
  { label: 'MAX', icon: MessageCircle },
  { label: 'Email', icon: Mail },
]
const services = [
  'Комплексный маркетинг', 'Создание сайта', 'SEO', 'Яндекс Директ',
  'Реклама ВКонтакте', 'Контент и соцсети', 'Чат-боты и автоматизация',
]
const form = reactive({
  name: '', phone: '+7', channel: 'Telegram', email: '', services: [] as string[], website: '', consent: false,
})
const byEmail = computed(() => form.channel === 'Email')
const { status, errorMessage, isLoading, markInteraction, submit } = useFormSubmit()
const validation = ref('')
const reply = ref('')

function clearError() {
  validation.value = ''
  if (status.value === 'error') status.value = 'idle'
}

function updateName(event: Event) {
  if (event instanceof InputEvent && event.isComposing) return
  const input = event.target as HTMLInputElement
  const caret = cleanContactName(input.value.slice(0, input.selectionStart ?? input.value.length)).length
  const value = cleanContactName(input.value)
  input.value = value
  form.name = value
  input.setSelectionRange(caret, caret)
}

function setPhone(input: HTMLInputElement, digits: string, caret: number) {
  const value = formatContactPhone(digits)
  input.value = value
  form.phone = value
  const position = phoneCaret(value, caret)
  input.setSelectionRange(position, position)
}

function updatePhone(event: Event) {
  const input = event.target as HTMLInputElement
  const before = input.value.slice(0, input.selectionStart ?? input.value.length)
  setPhone(input, phoneDigits(input.value), phoneDigits(before).length)
}

function deletePhoneDigit(event: InputEvent) {
  if (event.inputType !== 'deleteContentBackward' && event.inputType !== 'deleteContentForward') return
  const input = event.target as HTMLInputElement
  const start = input.selectionStart ?? 0
  if (start !== input.selectionEnd) return
  event.preventDefault()
  const positions = phoneDigitPositions(input.value)
  const backward = event.inputType === 'deleteContentBackward'
  const index = backward ? positions.findLastIndex((position) => position < start) : positions.findIndex((position) => position >= start)
  if (index < 0) return
  const digits = phoneDigits(input.value).split('')
  digits.splice(index, 1)
  setPhone(input, digits.join(''), index)
}

function pastePhone(event: ClipboardEvent) {
  const text = event.clipboardData?.getData('text') || ''
  const digits = text.replace(/\D/g, '')
  if (digits.length !== 10 && !(digits.length === 11 && /^[78]/.test(digits))) return
  event.preventDefault()
  setPhone(event.target as HTMLInputElement, phoneDigits(text), 10)
}

async function handleSubmit() {
  if (isLoading.value) return
  const phone = form.phone.trim()
  if (!/\p{L}/u.test(form.name) || !form.consent) {
    validation.value = 'Укажите, как к вам обращаться, и подтвердите согласие.'
    return
  }
  if (!/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(phone)) {
    validation.value = 'Введите номер полностью в формате +7 (999) 123-45-67.'
    return
  }
  if (byEmail.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    validation.value = 'Проверьте адрес электронной почты.'
    return
  }
  if (!form.services.length) {
    validation.value = 'Выберите хотя бы одну услугу.'
    return
  }
  validation.value = ''
  reply.value = byEmail.value ? 'Я напишу вам на почту.' : `Я напишу вам в ${form.channel}.`
  await submit({
    name: form.name.trim(),
    contact: phone,
    message: [
      `Связаться через: ${form.channel}`,
      ...(byEmail.value ? [`Email: ${form.email.trim()}`] : []),
      `Услуги: ${form.services.join(', ')}`,
    ].join('\n'),
    website: form.website,
  })
}
</script>

<template>
  <section class="enquiry">
    <div class="intro-copy">
      <h2>Обсудим ваш проект?</h2>
      <p>Выберите, что вас интересует. Я свяжусь с вами, чтобы обсудить задачу, сроки и бюджет.</p>
      <svg class="sketch" viewBox="0 0 220 84" fill="none" aria-hidden="true">
        <path d="M5 9C33 62 107 75 119 35C128 3 63 18 98 50C119 70 170 66 212 32M180 31Q201 30 214 29Q208 43 201 59" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>
    <div class="sheet">
      <div v-if="status === 'success'" class="confirmation" role="status">
        <CircleCheck :size="44" aria-hidden="true" />
        <h3>Спасибо за заявку!</h3>
        <p>{{ reply }}</p>
      </div>
      <form v-else aria-label="Заявка на услуги" :aria-busy="isLoading"
        @submit.prevent="handleSubmit" @focusin="markInteraction" @keydown="markInteraction"
        @pointerdown="markInteraction" @input="clearError">
        <fieldset :disabled="isLoading" class="fields">
          <div class="pair">
            <label class="field">Как к вам обращаться?
              <input :value="form.name" name="name" type="text" autocomplete="name" placeholder="Имя и фамилия" required maxlength="150"
                @input="updateName" @compositionend="updateName" />
            </label>
            <label class="field">Номер телефона
              <input :value="form.phone" name="phone" type="tel" inputmode="tel" autocomplete="tel"
                placeholder="+7 (999) 123-45-67" required maxlength="26"
                @input="updatePhone" @beforeinput="deletePhoneDigit" @paste="pastePhone" />
            </label>
          </div>
          <fieldset>
            <legend>Как удобнее связаться?</legend>
            <div class="channels">
              <label v-for="channel in channels" :key="channel.label" class="option">
                <input v-model="form.channel" name="channel" type="radio" :value="channel.label" />
                <span><component :is="channel.icon" :size="17" aria-hidden="true" />{{ channel.label }}</span>
              </label>
            </div>
          </fieldset>
          <label v-if="byEmail" class="field">Электронная почта
            <input v-model="form.email" type="email" name="email" autocomplete="email" placeholder="name@example.ru" maxlength="254" required />
          </label>
          <fieldset>
            <legend>Что вас интересует? <small>Можно выбрать несколько</small></legend>
            <div class="interests">
              <label v-for="service in services" :key="service" class="option">
                <input v-model="form.services" type="checkbox" name="services" :value="service" />
                <span><Check v-if="form.services.includes(service)" :size="15" aria-hidden="true" />{{ service }}</span>
              </label>
            </div>
          </fieldset>
          <input v-model="form.website" class="trap" aria-hidden="true" name="website" tabindex="-1" autocomplete="off" />
          <label class="consent">
            <input v-model="form.consent" type="checkbox" required />
            <span>Даю согласие на обработку персональных данных в соответствии с
              <a href="/privacy/" target="_blank" rel="noopener noreferrer">политикой конфиденциальности</a></span>
          </label>
          <p v-if="validation || status === 'error'" class="error" role="alert">{{ validation || errorMessage }}</p>
          <button type="submit" :disabled="isLoading">
            {{ isLoading ? 'Отправляю…' : 'Отправить заявку' }} <ArrowRight :size="20" aria-hidden="true" />
          </button>
        </fieldset>
      </form>
    </div>
    <div class="direct">
      <p>Или напишите мне напрямую</p>
      <div>
        <a :href="telegramUrl">Telegram <ArrowUpRight :size="17" aria-hidden="true" /></a>
        <a :href="maxUrl">MAX <ArrowUpRight :size="17" aria-hidden="true" /></a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.enquiry {
  --orange: #d44100;
  --black: #171715;
  display: grid;
  grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
  grid-template-rows: 1fr auto;
  gap: 30px clamp(24px, 4vw, 58px);
  width: min(1180px, 100%);
  margin: 0 auto 60px;
  padding: clamp(24px, 3.4vw, 44px);
  border-radius: 24px;
  background: var(--orange);
  color: #fff;
  text-align: left;
  font: 16px/1.45 Manrope, Arial, sans-serif;
  scroll-margin-top: 90px;
}
.intro-copy h2 {
  margin: 6px 0 20px;
  font-size: clamp(42px, 4.65vw, 66px);
  letter-spacing: -.055em;
  line-height: 1.03;
  font-weight: 800;
  text-wrap: balance;
}
.enquiry p { margin: 0 }
:global(.service-guide) .enquiry .intro-copy h2 { margin: 6px 0 20px; font-size: clamp(42px, 4.65vw, 66px); line-height: 1.03 }
:global(.service-guide) .enquiry .intro-copy p { font-size: clamp(16px, 1.35vw, 19px); line-height: 1.55 }
.intro-copy p { max-width: 35ch; font-size: clamp(16px, 1.35vw, 19px); line-height: 1.55; text-wrap: pretty }
.sketch { display: block; width: 48%; margin: 8% 2% 0 auto; transform: rotate(7deg) }
.direct p { font-size: 15px; font-weight: 600 }
.direct div { display: flex; gap: 10px; margin-top: 13px }
.direct a, .fields button {
  display: inline-flex; align-items: center; justify-content: center; gap: 9px;
  border-radius: 30px; padding: 12px 20px; font-size: 15px; font-weight: 700;
}
.direct a { color: white; text-decoration: none; border: 1px solid #ffffffab }
.direct a:hover { background: white; color: var(--black) }
.sheet {
  grid-area: 1 / 2 / 3 / 3; min-width: 0; align-self: stretch; background: white;
  color: var(--black); border-radius: 18px; padding: clamp(22px, 2.4vw, 34px);
}
fieldset { min-width: 0; padding: 0; margin: 0; border: 0 }
.fields { display: grid; gap: 21px }
.field, legend { font-size: 15px; font-weight: 750; letter-spacing: -.02em }
legend { margin-bottom: 9px; padding: 0 }
legend small { display: inline-block; font-size: 12px; color: #696964; font-weight: 500; margin-left: 6px; letter-spacing: 0 }
.pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px }
.field { display: grid; gap: 8px; min-width: 0 }
.field input {
  background: #fff; padding: 12px 14px; width: 100%; min-width: 0; border: 1px solid #c9c9c4;
  border-radius: 10px; font: 500 16px/1.4 Manrope, Arial, sans-serif; letter-spacing: normal;
}
.field input::placeholder { color: #777771 }
.channels { display: grid; grid-template-columns: 1.2fr 1fr 1fr; gap: 4px; background: #f2f2ef; padding: 4px; border-radius: 13px }
.option { position: relative; cursor: pointer }
.option input { position: absolute; inset: 0; opacity: 0; width: 100%; height: 100%; cursor: inherit; margin: 0 }
.option span { display: flex; align-items: center; justify-content: center; gap: 7px; font-weight: 650; font-size: 14px; letter-spacing: -.015em }
.channels span { min-height: 42px; border-radius: 10px }
.channels input:checked + span { background: var(--black); color: white }
.interests { display: flex; flex-wrap: wrap; gap: 8px }
.interests span { padding: 8px 14px; min-height: 40px; border-radius: 24px; border: 1px solid #d6d6d0; font-size: 13px }
.interests input:checked + span { padding-inline: 5px; gap: 3px; border-color: var(--orange); background: #fff3ec; color: #aa3500 }
.option input:focus-visible + span, .field input:focus, .sheet :is(button,a,.consent input):focus-visible {
  outline: 2px solid var(--orange); outline-offset: 2px
}
.direct a:focus-visible { outline: 2px solid white; outline-offset: 3px }
.consent { display: flex; align-items: flex-start; gap: 10px; color: #555550; font-size: 13px; cursor: pointer }
.consent input { margin-top: 2px; width: 18px; height: 18px; accent-color: var(--orange); flex: none }
.consent a { color: var(--black); text-decoration: underline; text-underline-offset: 3px }
.fields button { background: var(--black); color: white; min-height: 54px; cursor: pointer; font-size: 16px }
.fields button:disabled { opacity: .65; cursor: wait }
.trap { position: absolute; left: -9999px; opacity: 0; pointer-events: none }
.error { color: #ac2400; font-size: 14px }
.confirmation { display: grid; align-content: center; justify-items: center; gap: 12px; height: 100%; min-height: 240px; text-align: center }
.confirmation svg { color: var(--orange) }
.confirmation h3 { font-size: 26px; font-weight: 800; letter-spacing: -.035em }
@media (hover: hover) {
  .interests .option:hover span { border-color: var(--orange) }
  .channels .option:hover input:not(:checked) + span { background: #e5e5e0 }
  .fields button:enabled:hover { background: var(--orange) }
}
@media (max-width: 1000px) {
  .pair { grid-template-columns: 1fr }
  .fields { gap: 17px }
}
@media (max-width: 800px) {
  .enquiry { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto; gap: 22px; padding: 24px; margin-bottom: 36px }
  .sheet { grid-area: auto }
  .sketch { display: none }
  .intro-copy h2, :global(.service-guide) .enquiry .intro-copy h2 { font-size: clamp(30px, 6vw, 42px); margin: 0 0 12px }
  .intro-copy p { max-width: 48ch; font-size: 15px }
  .direct { text-align: center }
  .direct div { justify-content: center }
}
@media (max-width: 540px) {
  .enquiry { padding: 22px 10px; gap: 18px; border-radius: 20px }
  .intro-copy { padding: 0 8px }
  .sheet { padding: 20px 14px; border-radius: 14px }
  .channels span { font-size: 13px; gap: 5px }
  .interests { gap: 6px }
  .option span { min-height: 44px }
  .interests span { padding-block: 8px; font-size: 14px }
  legend small { display: block; margin: 2px 0 0 }
  .direct a { padding-inline: 16px }
}
@media (max-width: 380px) {
  .channels svg { display: none }
  .direct a { padding-inline: 12px }
}
</style>
