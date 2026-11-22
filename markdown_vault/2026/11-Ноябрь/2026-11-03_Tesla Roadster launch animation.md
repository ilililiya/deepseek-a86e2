---
id: "a793a0b2-9613-4a9a-b4d4-d43ef8897f84"
title: "Tesla Roadster launch animation"
date: "2026-11-03T21:24:27.037Z"
updated: "2026-11-04T06:16:18.268Z"
messages: 2
pinned: false
has_files: false
thinking_seconds: 99.3
tokens: 4842
tags:
  - deepseek-archive
  - year-2026
---

# Tesla Roadster launch animation

📅 **Дата создания:** 3 ноября 2026, 21:24  
💬 **Сообщений:** 2 | ⏱ **Ход мыслей:** 99 сек. | 🔢 **Токенов:** 4,842

> [!TIP]
> ### 🤖 Перенос этого диалога в другую нейросеть (ChatGPT / Claude / Gemini)
> Чтобы новая нейросеть знала всю предысторию этого разговора, скопируйте текст из блока ниже и отправьте в неё первым сообщением:
>
> <details>
> <summary><b>📋 Нажмите, чтобы развернуть готовый промпт для нейросети</b></summary>
>
> ```text
> Ты — продвинутый AI-ассистент. Ниже приведена полная история предыдущего диалога пользователя с DeepSeek.
> Пожалуйста, внимательно изучи этот контекст (поставленную задачу, ход обсуждения, принятые решения и текущее состояние).
> Будь готов продолжить беседу с этого места, отвечать на вопросы по ней или помогать в дальнейшей реализации проекта.
> 
> === ПАСПОРТ ДИАЛОГА ===
> Тема: Tesla Roadster launch animation
> Дата: 3 ноября 2026, 21:24
> Всего сообщений: 2
> 
> === ИСТОРИЯ ПЕРЕПИСКИ ===
> 
> [ПОЛЬЗОВАТЕЛЬ - 4 ноября 2026, 06:14]:
> make a 15 second apple style launch animation for the flying Tesla Roadster, bold text, smooth motion, dramatic reveal
> 
> [АССИСТЕНТ (DeepSeek) - 4 ноября 2026, 06:14]:
> Here's a 15-second Apple-style launch animation for the flying Tesla Roadster, built with HTML/CSS/SVG for smooth motion and a dramatic reveal.
> ```html
> <!DOCTYPE html>
> <html lang="en">
> <head>
> <meta charset="utf-8">
> <meta name="viewport" content="width=device-width,initial-scale=1">
> <title>ROADSTER — Launch</title>
> <style>
>   *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
>   html,body{height:100%;background:#000;overflow:hidden}
>   body{
>     font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Inter,"Segoe UI",Arial,sans-serif;
>     -webkit-font-smoothing:antialiased;color:#f5f5f7;
>   }
> 
>   /* ============ STAGE ============ */
>   .stage{
>     position:relative;width:100vw;height:100vh;overflow:hidden;
>     background:radial-gradient(ellipse 65% 50% at 50% 48%,#0a111d 0%,#04070d 45%,#000 80%);
>   }
> 
>   /* ============ STARFIELD ============ */
>   .stars{position:absolute;inset:0;opacity:0;animation:starsIn 2.6s ease 2.4s forwards}
>   .star{position:absolute;border-radius:50%;background:#fff;animation:twinkle 4s ease-in-out infinite}
>   @keyframes starsIn{to{opacity:1}}
>   @keyframes twinkle{0%,100%{opacity:.12}50%{opacity:.9}}
> 
>   /* ============ HORIZON LINE ============ */
>   .horizon{
>     position:absolute;left:50%;top:62%;width:min(1180px,94vw);height:1px;
>     transform:translate(-50%,-50%) scaleX(0);opacity:0;
>     background:linear-gradient(90deg,transparent,rgba(90,160,255,.5),rgba(255,255,255,.95),rgba(90,160,255,.5),transparent);
>     box-shadow:0 0 30px rgba(90,160,255,.45),0 0 90px rgba(50,110,255,.28);
>     animation:lineIn 2s cubic-bezier(.16,1,.3,1) .15s forwards,
>               lineOut 3.2s ease 8.4s forwards;
>   }
>   @keyframes lineIn{
>     0%{opacity:0;transform:translate(-50%,-50%) scaleX(0)}
>     35%{opacity:1}
>     100%{opacity:.85;transform:translate(-50%,-50%) scaleX(1)}
>   }
>   @keyframes lineOut{to{opacity:.12;transform:translate(-50%,-50%) scaleX(1.7)}}
> 
>   /* ============ AMBIENT GLOW ============ */
>   .glow{
>     position:absolute;left:50%;top:46%;width:min(1200px,120vw);height:min(560px,60vw);
>     transform:translate(-50%,-50%);pointer-events:none;opacity:0;
>     background:radial-gradient(ellipse at center,rgba(120,180,255,.28) 0%,rgba(50,110,230,.12) 38%,transparent 72%);
>     filter:blur(24px);
>     animation:glowIn 3.4s ease 1.1s forwards;
>   }
>   @keyframes glowIn{to{opacity:1}}
> 
>   /* ============ CAR ============ */
>   .car-wrap{
>     position:absolute;left:50%;top:44%;
>     width:min(1100px,92vw,140vh);
>     transform:translate(-50%,-50%);
>   }
>   .car-rise{
>     opacity:0;transform:translateY(8vh) scale(.93);filter:blur(12px);
>     animation:carRise 2.8s cubic-bezier(.16,1,.3,1) 1.75s forwards;
>     will-change:transform,opacity,filter;
>   }
>   @keyframes carRise{
>     0%{opacity:0;transform:translateY(8vh) scale(.93);filter:blur(12px)}
>     60%{opacity:1}
>     100%{opacity:1;transform:translateY(0) scale(1);filter:blur(0)}
>   }
>   .car-push{animation:pushIn 5s cubic-bezier(.4,0,.2,1) 9.5s forwards}
>   @keyframes pushIn{from{transform:scale(1)}to{transform:scale(1.12)}}
> 
>   .car-float{animation:float 6s ease-in-out 4s infinite}
>   @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
> 
>   .car{display:block;width:100%;height:auto;overflow:visible}
> 
>   /* light sweep across the body */
>   .sweep{
>     animation:sweep 2.2s cubic-bezier(.45,0,.25,1) 3.2s forwards,
>               sweep 2.2s cubic-bezier(.45,0,.25,1) 11.6s forwards;
>   }
>   @keyframes sweep{from{transform:translateX(0)}to{transform:translateX(1800px)}}
> 
>   /* ============ TYPE ============ */
>   .copy{
>     position:absolute;left:0;right:0;bottom:6vh;
>     text-align:center;pointer-events:none;
>   }
> 
>   .title{
>     font-size:clamp(2.4rem,9.5vw,9rem);
>     font-weight:800;line-height:.95;text-transform:uppercase;
>     letter-spacing:.13em;color:#fff;white-space:nowrap;
>     text-shadow:0 0 70px rgba(120,180,255,.45);
>     opacity:0;clip-path:inset(0 100% 0 0);
>     animation:titleIn 2.4s cubic-bezier(.16,1,.3,1) 6.6s forwards;
>   }
>   @keyframes titleIn{
>     0%{opacity:0;clip-path:inset(0 100% 0 0);letter-spacing:.55em;transform:translateY(.12em) scale(1.04)}
>     25%{opacity:1}
>     100%{opacity:1;clip-path:inset(-40% -8% -40% 0);letter-spacing:.13em;transform:translateY(0) scale(1)}
>   }
> 
>   .subtitle{
>     margin-top:1.1em;
>     font-size:clamp(.78rem,1.5vw,1.15rem);
>     font-weight:300;letter-spacing:.3em;text-transform:uppercase;
>     color:#cdd2da;opacity:0;transform:translateY(14px);
>     animation:copyIn 1.8s cubic-bezier(.16,1,.3,1) 9.4s forwards;
>   }
>   .spec{
>     margin-top:1.9em;
>     font-size:clamp(.56rem,.95vw,.76rem);
>     font-weight:400;letter-spacing:.34em;text-transform:uppercase;
>     color:#727a86;opacity:0;transform:translateY(14px);
>     animation:copyIn 1.8s cubic-bezier(.16,1,.3,1) 10.6s forwards;
>   }
>   @keyframes copyIn{to{opacity:1;transform:translateY(0)}}
> 
>   /* ============ VIGNETTE / FLARE / VEIL ============ */
>   .vignette{
>     position:absolute;inset:0;pointer-events:none;
>     background:radial-gradient(ellipse at 50% 50%,transparent 45%,rgba(0,0,0,.6) 100%);
>   }
>   .flare{
>     position:absolute;left:50%;top:44%;width:min(900px,90vw);height:min(500px,50vw);
>     transform:translate(-50%,-50%);pointer-events:none;opacity:0;
>     background:radial-gradient(ellipse at center,rgba(210,235,255,.9) 0%,rgba(120,180,255,.35) 30%,transparent 70%);
>     filter:blur(20px);
>     animation:flare 1.5s ease-out 12.9s forwards;
>   }
>   @keyframes flare{0%{opacity:0;transform:translate(-50%,-50%) scale(.8)}30%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) scale(1.25)}}
> 
>   .veil{position:absolute;inset:0;background:#000;opacity:0;animation:veil 1.3s ease 13.5s forwards}
>   @keyframes veil{to{opacity:1}}
> 
>   .mark{
>     position:absolute;inset:0;display:grid;place-items:center;
>     opacity:0;pointer-events:none;
>     animation:markIn 1s cubic-bezier(.16,1,.3,1) 14s forwards;
>   }
>   .mark span{
>     font-size:clamp(.9rem,1.6vw,1.2rem);font-weight:500;
>     letter-spacing:.62em;text-indent:.62em;color:#e8eaee;
>   }
>   @keyframes markIn{from{opacity:0;transform:scale(1.05)}to{opacity:1;transform:scale(1)}}
> 
>   .replay{
>     position:absolute;right:24px;bottom:22px;z-index:60;
>     background:none;border:0;color:#5c6470;font:inherit;cursor:pointer;
>     font-size:11px;letter-spacing:.28em;text-transform:uppercase;
>     opacity:0;animation:fadeIn .5s ease 14.5s forwards;
>   }
>   .replay:hover{color:#f5f5f7}
>   @keyframes fadeIn{to{opacity:1}}
> </style>
> </head>
> <body>
> 
> <div class="stage">
> 
>   <div class="stars"></div>
>   <div class="glow"></div>
>   <div class="horizon"></div>
> 
>   <!-- ================= CAR ================= -->
>   <div class="car-wrap">
>     <div class="car-rise">
>       <div class="car-push">
>         <div class="car-float">
>           <svg class="car" viewBox="0 0 1200 420" xmlns="http://www.w3.org/2000/svg">
>             <defs>
>               <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
>                 <stop offset="0"   stop-color="#242b36"/>
>                 <stop offset=".35" stop-color="#0d1116"/>
>                 <stop offset="1"   stop-color="#04060a"/>
>               </linearGradient>
> 
>               <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0">
>                 <stop offset="0"   stop-color="#7fc4ff" stop-opacity=".05"/>
>                 <stop offset=".14" stop-color="#bfe4ff" stop-opacity=".9"/>
>                 <stop offset=".42" stop-color="#ffffff" stop-opacity="1"/>
>                 <stop offset=".72" stop-color="#a9d8ff" stop-opacity=".85"/>
>                 <stop offset="1"   stop-color="#4a9bff" stop-opacity=".08"/>
>               </linearGradient>
> 
>               <linearGradient id="wheelRim" x1="0" y1="0" x2="0" y2="1">
>                 <stop offset="0"   stop-color="#ffffff" stop-opacity=".85"/>
>                 <stop offset=".45" stop-color="#8fc8ff" stop-opacity=".22"/>
>                 <stop offset="1"   stop-color="#8fc8ff" stop-opacity="0"/>
>               </linearGradient>
> 
>               <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="0">
>                 <stop offset="0"   stop-color="#fff" stop-opacity="0"/>
>                 <stop offset=".5"  stop-color="#dff0ff" stop-opacity=".5"/>
>                 <stop offset="1"   stop-color="#fff" stop-opacity="0"/>
>               </linearGradient>
> 
>               <radialGradient id="ug" cx=".5" cy=".5" r=".5">
>                 <stop offset="0" stop-color="#5aa8ff" stop-opacity=".55"/>
>                 <stop offset="1" stop-color="#5aa8ff" stop-opacity="0"/>
>               </radialGradient>
> 
>               <filter id="bloom" x="-25%" y="-25%" width="150%" height="150%">
>                 <feGaussianBlur stdDeviation="7"/>
>               </filter>
> 
>               <clipPath id="bodyClip">
>                 <path d="M 118 302
>                          C 128 280 156 268 196 260
>                          L 420 236
>                          C 448 232 466 222 484 204
>                          C 540 150 616 126 702 128
>                          C 800 130 894 160 998 192
>                          C 1050 208 1092 224 1116 246
>                          C 1132 260 1138 282 1130 302
>                          C 1122 320 1104 326 1080 326
>                          L 1020 326
>                          A 70 70 0 0 0 880 326
>                          L 470 326
>                          A 70 70 0 0 0 330 326
>                          L 216 326
>                          C 166 326 132 318 118 302 Z"/>
>               </clipPath>
>             </defs>
> 
>             <!-- hover glow -->
>             <ellipse cx="600" cy="400" rx="430" ry="30" fill="url(#ug)"/>
> 
>             <!-- body -->
>             <path d="M 118 302
>                      C 128 280 156 268 196 260
>                      L 420 236
>                      C 448 232 466 222 484 204
>                      C 540 150 616 126 702 128
>                      C 800 130 894 160 998 192
>                      C 1050 208 1092 224 1116 246
>                      C 1132 260 1138 282 1130 302
>                      C 1122 320 1104 326 1080 326
>                      L 1020 326
>                      A 70 70 0 0 0 880 326
>                      L 470 326
>                      A 70 70 0 0 0 330 326
>                      L 216 326
>                      C 166 326 132 318 118 302 Z"
>                   fill="url(#body)"/>
> 
>             <!-- specular sweep -->
>             <g clip-path="url(#bodyClip)">
>               <rect class="sweep" x="-420" y="0" width="360" height="420" fill="url(#sweepGrad)"/>
>             </g>
> 
>             <!-- rim light -->
>             <path d="M 118 302
>                      C 128 280 156 268 196 260
>                      L 420 236
>                      C 448 232 466 222 484 204
>                      C 540 150 616 126 702 128
>                      C 800 130 894 160 998 192
>                      C 1050 208 1092 224 1116 246
>                      C 1132 260 1138 282 1130 302"
>                   fill="none" stroke="url(#rim)" stroke-width="9"
>                   opacity=".55" filter="url(#bloom)"/>
>             <path d="M 118 302
>                      C 128 280 156 268 196 260
>                      L 420 236
>                      C 448 232 466 222 484 204
>                      C 540 150 616 126 702 128
>                      C 800 130 894 160 998 192
>                      C 1050 208 1092 224 1116 246
>                      C 1132 260 1138 282 1130 302"
>                   fill="none" stroke="url(#rim)" stroke-width="2"/>
> 
>             <!-- wheels -->
>             <g>
>               <circle cx="400" cy="326" r="64" fill="#04060a" stroke="url(#wheelRim)" stroke-width="2.5"/>
>               <circle cx="400" cy="326" r="40" fill="none" stroke="#1b222b" stroke-width="1.2"/>
>               <circle cx="400" cy="326" r="8"  fill="#1b222b"/>
>             </g>
>             <g>
>               <circle cx="950" cy="326" r="64" fill="#04060a" stroke="url(#wheelRim)" stroke-width="2.5"/>
>               <circle cx="950" cy="326" r="40" fill="none" stroke="#1b222b" stroke-width="1.2"/>
>               <circle cx="950" cy="326" r="8"  fill="#1b222b"/>
>             </g>
>           </svg>
>         </div>
>       </div>
>     </div>
>   </div>
> 
>   <!-- ================= COPY ================= -->
>   <div class="copy">
>     <h1 class="title">Roadster</h1>
>     <p class="subtitle">Beyond the road.</p>
>     <p class="spec">1.9 s&nbsp;&nbsp;·&nbsp;&nbsp;0–100 km/h&nbsp;&nbsp;·&nbsp;&nbsp;1,000 km range</p>
>   </div>
> 
>   <div class="vignette"></div>
>   <div class="flare"></div>
>   <div class="veil"></div>
> 
>   <div class="mark"><span>Tesla</span></div>
> 
>   <button class="replay" type="button">Replay</button>
> </div>
> 
> <script>
>   /* ---- procedural starfield ---- */
>   const starsEl = document.querySelector('.stars');
>   for (let i = 0; i < 120; i++) {
>     const s = document.createElement('i');
>     s.className = 'star';
>     const size = (Math.random() * 1.7 + 0.5).toFixed(2);
>     s.style.cssText =
>       `left:${(Math.random() * 100).toFixed(2)}%;` +
>       `top:${(Math.random() * 100).toFixed(2)}%;` +
>       `width:${size}px;height:${size}px;` +
>       `animation-delay:${(Math.random() * 4).toFixed(2)}s;` +
>       `animation-duration:${(3 + Math.random() * 4).toFixed(2)}s;`;
>     starsEl.appendChild(s);
>   }
> 
>   /* ---- replay ---- */
>   document.querySelector('.replay').addEventListener('click', () => {
>     document.getAnimations().forEach(a => {
>       try { a.cancel(); a.play(); } catch (e) {}
>     });
>   });
> </script>
> </body>
> </html>
> ```
> ### Timeline & Visual Effects
> 
> The whole sequence is driven by CSS keyframes, so every beat lands exactly when intended.
> 
> - **Opening (0–4s):** A horizon line draws across the dark stage, a blue ambient glow fades in, and a procedural starfield populates the background.  
> - **Car reveal (2–5s):** The Roadster rises with a blur-to-sharp transition and settles into a gentle floating loop. A specular light sweep runs across the body at 3.2s.  
> - **Typographic entrance (6.6–12.4s):** The title “Roadster” wipes in with a clip-path reveal, followed by the subtitle and spec line fading up in sequence.  
> - **Finale (12.9–15s):** A soft flare blooms, the scene fades to black, and the Tesla wordmark appears. A replay button lets you restart the whole animation.
> ---
> 
> **Optimization Tip:** You can customize the car's paint colors by editing the `#body` and `#rim` linear gradients inside the SVG's `<defs>`. The star count is set by the `120` in the script; reduce or increase it for a denser or sparser sky.
> 
> === КОНЕЦ ИСТОРИИ ДИАЛОГА ===
> Контекст передан. Напиши, что ты ознакомился с предысторией, кратко перечисли суть задачи и спроси пользователя, чем продолжить работу.
> ```
> </details>

---

### 👤 Пользователь  `4 ноября 2026, 06:14`

make a 15 second apple style launch animation for the flying Tesla Roadster, bold text, smooth motion, dramatic reveal

---

### 🤖 DeepSeek  `4 ноября 2026, 06:14`

<details>
<summary>💭 <i>Ход мыслей (99 сек.)</i></summary>

The user wants a 15-second Apple-style launch animation for the flying Tesla Roadster. They want bold text, smooth motion, dramatic reveal. This is a creative coding request — likely they want HTML/CSS/JS animation they can run in a browser. Apple-style means: dark background, minimal, precise typography, slow reveals, silky easing, maybe a product reveal with light sweeps.

I should build a single self-contained HTML file with CSS animations (or a bit of JS for sequencing). 15 seconds total. Let me design a timeline.

Concept: "Roadster" — Tesla's flying Roadster (the one launched into space on Falcon Heavy). Apple-style product film:

Timeline (15s):
- 0.0–2.0s: Black screen. A single thin line of light draws horizontally. Subtle.
- 2.0–4.0s: Small text "On February 6, 2018, we launched a car into space." — maybe too much. Keep it minimal and bold.
- Actually Apple style: very few words, huge type.

Let me plan:

0–2s: Pure black, a thin glowing horizon line appears center, expands from center outward.
2–4.5s: The line becomes a light streak; silhouette of the Roadster rises into frame from behind the horizon with motion blur / scale.
4.5–7s: Camera "settles", the car floats, subtle drift, stars fade in. Rim light sweeps across body.
7–10s: Bold title "ROADSTER" wipes in with mask, letter-spacing easing in.
10–12.5s: Subtitle "Beyond the road." fades in with tracking.
12.5–15s: Whole thing: light flare, then everything fades to black except a small "Tesla" wordmark? Or end on the badge.

For the car itself — I can't use an image. I could draw a stylized silhouette of a Roadster in SVG. A side-profile silhouette of a Tesla Roadster (2020 concept) — low, sleek. I can craft an SVG path approximation. That could look decent as a dark silhouette with rim lighting gradients.

Alternatively, use a stylized abstract representation: since Apple style is minimal, a dark silhouette with a bright rim light reading as a car shape works well.

Let me draw a side profile SVG path. The Roadster 2.0 profile: very low nose, long hood, low roofline, fastback. In a viewBox like 0 0 1200 400.

Let me create a path for the car body silhouette (side view, facing left):

Start at rear bottom (right side), go around.

Coordinates in viewBox 0..1200 x, 0..400 y. Car sits with wheels near y=340.

Let me define:
- Front tip at x=120, y=290 (low nose)
- Hood rises to x=430, y=245 (base of windshield)
- Windshield rises to x=600, y=150 (roof peak)
- Roof flows back to x=830, y=175
- Rear deck to x=1080, y=230
- Rear tip x=1120, y=270
- Bottom back to rear wheel arch, front wheel arch.

I'll write a path with smooth curves. Also add wheels as dark circles with subtle rim highlight, wheel arches cut out.

Honestly, a decent silhouette: use a path with curves.

Let me write:

M 130 300
C 150 260, 200 245, 300 240      (nose up to hood)
L 430 236
C 470 232, 520 200, 590 168      (windshield)
C 650 145, 720 145, 790 160      (roof)
C 880 180, 980 205, 1055 225     (rear deck)
C 1090 235, 1110 255, 1115 285   (rear tip)
C 1118 305, 1105 315, 1080 316   (bottom of rear bumper)
L 1000 316
... wheel arch cut ...

This is getting fiddly. Simpler: draw body silhouette as one filled shape, then draw wheels as separate dark circles on top with a rim-light stroke on the top arc. Since the whole car is nearly black against black background with rim light, that reads fine.

Actually the rim light: I can use a stroked path along the top edge with a gradient stroke (white → transparent), giving that Apple "edge light" look. That's the key visual.

Let me do: 
1. Body fill: very dark gradient (#0b0d10 → #05060a).
2. Rim light: a path tracing the top contour with stroke-width 2-3, stroke = linear gradient white at front, fading.
3. Ground glow/reflection beneath.
4. Wheel circles with subtle radial gradient + rim arc.

Plus a rotating light sweep: a linear gradient overlay clipped to the car shape that moves across — that gives "liquid metal" Apple shine. Use SVG animate or CSS animation on a rect inside a clipPath.

Let me use CSS animations with delays for the timeline, and a JS restart button maybe. Keep it simple: pure CSS with animation-delay, total 15s, and maybe loop? They said 15 second launch animation — I'll make it play once, with a small "replay" affordance. Actually let's add a replay button that appears at the end, plus allow click anywhere to replay. Use JS to restart animations by re-adding class.

Let me write the structure:

```html
<div class="stage">
  <div class="stars"></div>
  <div class="horizon"></div>
  <div class="glow"></div>
  <div class="car-wrap">
    <svg class="car">...</svg>
  </div>
  <div class="title-wrap"><h1 class="title">ROADSTER</h1></div>
  <div class="subtitle-wrap"><p class="subtitle">Beyond the road.</p></div>
  <div class="end-line"></div>
</div>
```

Timeline in CSS with a single `--t` base? Better: use animation-delay per element and one shared duration.

Let me write specific keyframes.

Timeline:
- 0.0s: horizon line: scaleX 0→1 over 1.6s, cubic-bezier(0.16,1,0.3,1). Opacity 0→1 in 0.4s.
- 1.2s: glow behind car fades in over 2s.
- 1.6s: car rises: translateY(60px) → 0, scale 1.06→1, opacity 0→1, duration 2.4s, ease cubic-bezier(0.16,1,0.3,1). Also add subtle filter blur(12px)→0.
- 2.0s: stars fade in (twinkle).
- 3.0s: light sweep across car (2.2s) — maybe twice.
- 4.0s: horizon line fades to lower opacity / becomes ground reflection.
- 6.5s: title mask reveal — clip-path inset(0 100% 0 0) → inset(0 0 0 0), 1.8s; letter-spacing from 0.5em to 0.18em over 3s.
- 8.0s: subtitle fade up, 1.6s.
- 11.5s: car drifts slightly up + scale 1.03 (parallax), glow intensifies.
- 13.0s: everything fades except... hmm, dramatic reveal ending.
- 13.5s: end card: "TESLA" small wordmark or "0–100 km/h in 1.9s" spec line? 

Apple style end: after the hero, small spec text "1.9s · 0–100 km/h" fading in. Then fade to black at 15s.

Let me reconsider the 15s budget to keep it tight and dramatic:

0.0–2.2  : black → horizon line draws, faint glow builds
2.2–4.6  : car reveal (rise + scale + blur-in), rim light trace
4.6–7.0  : settle, light sweep, stars
7.0–9.0  : TITLE reveal (mask wipe, tracking collapse)
9.0–11.5 : subtitle + spec line staggered
11.5–13.5: slow push-in on car, glow flare
13.5–15.0: fade to black, tiny end mark

Good. Total 15s.

For the car scale/push-in: wrap car in `.car-wrap` with animation that has multiple steps.

Since CSS animations can't easily do "hold then push", I'll use keyframes with percentage-based timing on a 15s animation. Actually simplest: give each element a 15s animation with keyframe percentages mapped to the timeline. That way everything is synced to one 15s clock. But then each element needs its own keyframes. That's fine and gives precise control.

Hmm, that's a lot of keyframes but it's clean and guarantees 15s total. Let's do that: `animation: name 15s cubic-bezier(...) forwards;` with keyframes at specific percentages.

15s → 1% = 0.15s. So:
- 2.2s = 14.67%
- 4.6s = 30.67%
- 7.0s = 46.67%
- 9.0s = 60%
- 11.5s = 76.67%
- 13.5s = 90%
- 15s = 100%

I'll use these. Actually easier to use individual durations + delays for independent elements, except the ones that need multi-stage. Mixed approach is fine but syncing is nicer with delays. I'll use delays mostly, and single 15s keyframe only for elements with multiple stages (car, glow).

Let me just use individual animations with delays — simpler to read.

Element animations:

1. `.horizon` — `lineGrow 1.8s cubic-bezier(.16,1,.3,1) 0s forwards` (scaleX 0→1, opacity 0→1). Then a second animation for fading: I can chain with two animations on same element: `lineGrow 1.8s ... 0s forwards, lineFade 3s ease 9s forwards`.

2. `.glow` — `fadeIn 3s ease 0.8s forwards` plus pulse later.

3. `.car` — `carRise 2.6s cubic-bezier(.16,1,.3,1) 1.9s forwards` and `carPush 4s cubic-bezier(.4,0,.2,1) 11s forwards`. Both animate transform — conflict. Better: nest wrappers. `.car-rise` handles rise, `.car-push` handles push-in. Nested divs each with own transform. 

4. `.sweep` — inside car SVG as a rect with gradient, animated via CSS transform translateX. Clip to car shape.

5. `.title` — `titleReveal 2s cubic-bezier(.16,1,.3,1) 6.8s forwards` using clip-path + letter-spacing? letter-spacing animation is janky-ish but okay. Actually animating letter-spacing on big text causes reflow each frame — could be janky but for a 15s demo it's ok. Alternative: use transform scaleX slight. I'll animate letter-spacing; it's a single element, fine.

Hmm, but with clip-path mask and letter-spacing, the text width changes. Use a wrapper with overflow hidden and inner span... Simpler: use opacity + translateY + blur, and a separate light "wipe" overlay. Let's do: title fades in with slight scale(1.06)→1 and blur(14px)→0, over 1.6s. Plus a gradient wipe via background-clip text? 

Apple-style: I'll do the mask wipe with clip-path inset. clip-path inset animation is GPU-friendly-ish. Combined with translateY.

Let me do title: 
```
@keyframes titleIn {
  0% { opacity:0; clip-path: inset(0 100% 0 0); transform: translateY(0.15em) scale(1.02); letter-spacing: 0.42em; }
  20% { opacity:1; }
  100% { opacity:1; clip-path: inset(0 0 0 0); transform: translateY(0) scale(1); letter-spacing: 0.16em; }
}
```
Hmm clip-path inset with letter-spacing changing means the wipe edge moves as width changes. It'll still look fine — like a reveal.

Actually with inset(0 100% 0 0) the element is clipped to nothing, and as it goes to inset(0 0 0 0) it reveals left→right. Good.

6. `.subtitle` — fade up, delay 9.2s.
7. `.spec` — fade up, delay 10.4s.
8. `.stars` — fade in delay 2.5s, twinkle.
9. Final fade to black: `.veil` overlay opacity 0→1 at 13.8s over 1.2s. And a tiny "TESLA" mark appears at 14s? Might be nice: end with just the wordmark. But veiling to black then showing mark — the mark would be under the veil. Put mark above veil with its own fade at 14.2s.

Hmm, 15s: veil 13.6→14.6, mark in at 14.0 over 0.8s. Ends at 14.8. Fine.

Actually, maybe better dramatic ending: instead of fading to black, the car accelerates forward/off? "Flying Roadster" — maybe at the end it launches upward with a streak. That'd be a nice dramatic beat but risky. Let's keep: slow push-in, then a bright flare + cut to black with wordmark. Clean Apple.

Now the SVG car. Let me carefully design a Roadster 2.0 side profile.

viewBox "0 0 1200 420". Ground line at y = 360.

Car profile (side view, facing left):

Front bumper tip: (95, 300)
Nose top / hood front: (140, 275)
Hood line rising: (300, 258) → (440, 240)
Windshield base: (470, 236)
Windshield to roof: (610, 155)
Roof peak: (700, 148)
Rear glass: (860, 175)
Rear deck: (1030, 210)
Rear tip: (1120, 245)
Rear bumper bottom: (1130, 300)
Bottom rear: (1090, 320)
Rear wheel arch: center (940, 320), r=70 → arch from (1010,320) to (870,320) curving up to y=250
Rocker: (870,320) → (430,320)
Front wheel arch: center (400,320) r=70 → (470,320) to (330,320) up to y=250
Front bottom: (330,320) → (200, 320)
Front bumper: (200,320) → (120, 305) → close to (95,300)

Hmm, the arches: for a silhouette I want the bottom edge to dip up over the wheels (arch cutouts). Let me use arcs.

Path:
```
M 95 302
C 105 282, 125 272, 160 266
L 430 240
C 452 237, 468 228, 486 212
C 540 160, 610 138, 700 140
C 800 142, 900 172, 1000 200
C 1050 214, 1090 228, 1115 248
C 1130 260, 1136 280, 1130 300
C 1124 316, 1108 322, 1085 322
L 1012 322
A 72 72 0 0 0 868 322
L 472 322
A 72 72 0 0 0 328 322
L 190 322
C 140 322, 108 316, 95 302
Z
```
Wait, arc direction: from (1012,322) sweeping to (868,322) going upward over the wheel. With sweep-flag 0 (counterclockwise) from x=1012 to x=868... In SVG, y is down. Going from right point to left point with the arc bulging upward (smaller y) requires... Let's think: A rx ry rot large-arc sweep x y. Sweep=0 means counterclockwise in standard math coords, but since y is flipped, sweep=0 appears clockwise on screen. Hmm.

Simpler: from (1012,322) to (868,322), the arc should bulge up (y < 322). Center at (940,322). Going from angle 0° (right) to 180° (left). In screen coords, going up means decreasing y, which is the "top half". Traversing the top half from right to left is... counterclockwise in screen terms? On screen, from right point going up and over to left point: right → top → left. That's counter-clockwise on screen (since clockwise would be right→bottom→left). In SVG's coordinate system (y down), sweep-flag=1 means "positive angle direction" which is clockwise on screen. So we want sweep-flag=0 for counterclockwise on screen.

Hmm wait, let me double check: SVG sweep-flag=1 means the arc is drawn in the "positive-angle" direction, which in the standard SVG coordinate system (x right, y down) corresponds to clockwise as seen on screen. So for right→top→left (counterclockwise on screen), sweep-flag = 0. Yes.

So `A 72 72 0 0 0 868 322` — that's rx=72 ry=72 rot=0 large-arc=0 sweep=0. Good.

Hmm but with the arch, the chord is 144 = 2*r, so it's a perfect semicircle. Good.

But actually a car's wheel arch isn't a full semicircle cut; the bottom of the car body is above the wheel center... whatever, silhouette reads fine.

Wait, but the wheel arches cut into the body, and then the wheels themselves are drawn as circles below. Wheel center at y=322, radius 62. So the wheel spans y from 260 to 384. Ground at 384? Let me set ground/reflection at y=384. Hmm, but the car "flies", so it floats above ground. Actually for the flying Roadster, no wheels touching ground — it floats in space. Maybe I should have it hovering with the ground being a glowing horizon far below. 

Let me make the car float: the horizon line is lower, around y=330 in the overall stage, and the car sits above it. Since the SVG is separate, I'll position the car element with margin above the horizon line.

Let me simplify the stage layout: flex column, horizon absolutely positioned at 62% height, car centered around 50%.

OK, wheels: draw as circles fill #06070a with a subtle rim highlight arc on top.

Wheel design: outer circle r=64 dark, inner circle r=40 slightly lighter, plus spoke hint. Keep minimal — Apple-ish dark.

Actually with a silhouette style, wheels should be dark with a rim light on the top edge only. I'll add a stroked arc.

Let me also add the "flying" cue: a soft glow beneath the car and a subtle reflection.

Also the Roadster in space — add stars. And maybe a faint Earth-like glow? Keep it minimal: stars.

Now typography: use system font stack with -apple-system, "SF Pro Display", Helvetica Neue, Inter. Bold weight 700-800, letter-spacing tight for the big title (Apple uses tight tracking on big display text, actually slightly negative). Hmm, Apple product titles are usually tight, but for a "launch" feel with wide tracking on the subtitle. Let me do: title "ROADSTER" with tracking going from 0.42em → 0.14em (cinematic). That's more of a film-title look than Apple, but it's dramatic. Actually Apple's is more like tight, huge, white. Let me compromise: start 0.3em, settle at 0.12em.

Subtitle: "Beyond the road." — lowercase, light weight, letter-spacing 0.02em.

Spec line: "1.9s  0–100 km/h  ·  1,000 km range" — small, gray, tracking wide, uppercase.

Hmm "Beyond the road" is fine as an original tagline.

Let me also add a soft radial vignette and grain? Grain might be overkill. A subtle vignette is good.

Let me now write the code.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Roadster — Launch</title>
<style>
  :root{
    --bg:#000;
    --white:#f5f5f7;
    --gray:#86868b;
    --blue:#4aa8ff;
  }
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{height:100%}
  body{
    background:#000;
    font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Inter,Arial,sans-serif;
    overflow:hidden;
    color:var(--white);
    display:grid;
    place-items:center;
  }
  .stage{
    position:relative;
    width:100vw;
    height:100vh;
    overflow:hidden;
    background:radial-gradient(ellipse 70% 55% at 50% 58%, #0a0d14 0%, #05060a 45%, #000 100%);
  }
  ...
</style>
```

Stage should be responsive. Use vmin-based sizing for the car.

Let me write out all pieces.

**Stars**: generate via JS (like 90 stars with random positions, sizes, delays) — easier than hand-writing. Fine, small JS.

**Horizon line**: a div, width 100%, height 1px, background linear-gradient(90deg, transparent, rgba(120,180,255,.55), rgba(255,255,255,.9), rgba(120,180,255,.55), transparent), positioned at top:62%, with box-shadow glow. Animate scaleX 0→1 from center.

**Glow**: radial gradient ellipse behind car, blue-ish white, blurred.

**Car SVG**: 

```html
<svg class="car" viewBox="0 0 1200 460" ...>
  <defs>
    <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1c2129"/>
      <stop offset="45%" stop-color="#0b0e13"/>
      <stop offset="100%" stop-color="#040507"/>
    </linearGradient>
    <linearGradient id="rimGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8fd0ff" stop-opacity=".1"/>
      <stop offset="18%" stop-color="#cfe9ff" stop-opacity=".95"/>
      <stop offset="45%" stop-color="#ffffff" stop-opacity="1"/>
      <stop offset="78%" stop-color="#9fd4ff" stop-opacity=".8"/>
      <stop offset="100%" stop-color="#5aa8ff" stop-opacity=".15"/>
    </linearGradient>
    <linearGradient id="sweepGrad" ...>
    <clipPath id="bodyClip"><path d="..."/></clipPath>
    <filter id="soft"><feGaussianBlur stdDeviation="8"/></filter>
  </defs>
  ...
</svg>
```

Rim light: stroke the body path with rimGrad, stroke-width 2.5, fill none, plus a blurred copy underneath for bloom (filter blur 6, opacity .6).

Light sweep: rect inside clipPath, width 300, gradient horizontal transparent→white .35→transparent, animated translateX from -400 to 1400.

Wheels: two circles.

Let me finalize the car path. I'll adjust to look sleeker — Roadster is very low and long.

Body path (facing left):

```
M 90 300
C 100 278, 128 266, 168 258
L 430 232
C 456 228, 474 218, 492 200
C 548 148, 622 124, 706 126
C 806 128, 900 158, 1002 190
C 1052 206, 1094 222, 1118 244
C 1134 258, 1140 280, 1132 300
C 1124 318, 1106 324, 1082 324
L 1010 324
A 70 70 0 0 0 870 324
L 470 324
A 70 70 0 0 0 330 324
L 188 324
C 138 324, 104 316, 90 300
Z
```

Check: the top contour goes from front (90,300) up over hood, windshield, roof, rear deck, to rear tip (1132,300). Roof peak y=126 at x~706. Body height ~200px in a 460 viewBox. Wheels center y=324, r=64 → bottom at 388. Ground/reflection around y=400.

Hmm, the roof at y=126 and bottom at 324 → height 198, length 1050. Ratio 5.3:1 — realistic for a supercar silhouette. Good.

Wait, there's an issue: the front wheel arch is centered at x=400 and rear at x=940. The body between 470 and 870 is the rocker at y=324. Good.

But the front of the car: front wheel at 400, and the nose extends to 90. That's a long front overhang (310px) vs rear overhang (1132-1010=122... wait rear wheel at 940, rear tip at 1132 → 192). Hmm front overhang too long. Let me move front wheel to x=350, rear wheel to x=950, and shorten nose to x=120.

Wheelbase = 600. Overall length 120+... rear at 1132 → 1012. Wheelbase/length = 0.59 — reasonable (usually ~0.6).

Front overhang = 350-120 = 230. Hmm still long but the Roadster has a long nose. Actually mid-engine proportions... The Tesla Roadster 2.0 is a 2+2 with a long-ish hood. Fine.

Let me revise:

```
M 118 302
C 128 280, 156 268, 196 260
L 420 236
C 448 232, 466 222, 484 204
C 540 150, 616 126, 702 128
C 800 130, 894 160, 998 192
C 1050 208, 1092 224, 1116 246
C 1132 260, 1138 282, 1130 302
C 1122 320, 1104 326, 1080 326
L 1020 326
A 70 70 0 0 0 880 326
L 470 326
A 70 70 0 0 0 330 326
L 216 326
C 166 326, 132 318, 118 302
Z
```

Front wheel center: 400, rear: 950. Front arch from 470 to 330 (center 400). Rear arch from 1020 to 880 (center 950). Good.

Wheels: cx=400 cy=326 r=64 and cx=950 cy=326 r=64.

Hmm, wheels of r=64 with center at y=326 → bottom at 390. The car body bottom at 326. So wheels stick out 64px below. In side view that's right.

Wheel rendering: circle fill #07080b, stroke #1a1f28 width 3. Plus an arc rim highlight on the upper part: path with stroke rimGrad.

Let me compute rim arcs: for wheel at (400,326) r=64, top arc from angle 200° to 340°... I'll just use a circle with stroke-dasharray? Simpler: draw a circle with stroke and use a linear gradient stroke that fades at the bottom — the gradient is vertical: white at top, transparent at bottom. That auto-gives rim light on top. 

So: `<circle cx cy r=64 fill="#07080b" stroke="url(#wheelRim)" stroke-width="3"/>` with wheelRim being a vertical gradient white→transparent. But stroke on a circle spans the whole circumference; gradient vertical means the top of the circle gets bright, bottom dark. Since it's a stroke centered on the path, the top stroke is at y=262, bottom at y=390. A vertical gradient from y1=0 to y2=1 over the bounding box... need gradientUnits="objectBoundingBox" (default) with y1=0 y2=1 → top bright. 

Also the wheel should be behind or in front of the body? In side view, the wheel is partially hidden by the arch. Since I cut arches out of the body, drawing wheels after (on top) is fine, and they'll fill the arch. But the wheel extends above the arch top? Arch top is at y=256, wheel top at y=262. So the wheel fits inside the arch, slightly. Good — draw wheels on top of the body, but the body's arch cut means the wheel shows through. Actually if drawn on top, the wheel would cover the body around it too... but the wheel circle (r=64) vs the arch (r=70 centered same point) — the wheel is smaller, so it sits inside the cutout. 

But wait — the arch cut goes from y=326 to y=256 (the top of the arch), and the body's bottom edge is at 326. The area below y=326 is empty (no body). So the wheel's lower half is just floating in space. That's correct for a side view.

OK good.

Also add a subtle contact shadow/glow under the car.

Now, "flying" — I'll add a subtle floating animation (translateY oscillation) on the whole car, plus a soft blue thruster glow underneath? The Roadster in space doesn't have thrusters in reality, but it's a launch animation — maybe a subtle blue underglow suggests hovering. Let me add a soft elliptical glow beneath the car.

Now let's write the whole thing.

For the title font size: `font-size: clamp(2.5rem, 9vw, 9rem)`, weight 800, letter-spacing animated.

Let me write CSS animations with delays.

```css
/* ---------- STARS ---------- */
.stars{position:absolute;inset:0;opacity:0;animation:starsIn 2.5s ease 2.6s forwards}
.star{position:absolute;background:#fff;border-radius:50%;animation:twinkle 4s ease-in-out infinite}
@keyframes starsIn{to{opacity:1}}
@keyframes twinkle{0%,100%{opacity:.25}50%{opacity:1}}
```

Note: animating opacity on `.stars` container and children opacity — children opacity multiplies. Fine.

But `.star` has twinkle animation running from the start; that's fine since container is hidden.

**Horizon**

```css
.horizon{
  position:absolute; left:50%; top:64%; transform:translate(-50%,-50%) scaleX(0);
  width:min(1100px,92vw); height:1px;
  background:linear-gradient(90deg,transparent,rgba(90,160,255,.6),rgba(255,255,255,.95),rgba(90,160,255,.6),transparent);
  box-shadow:0 0 24px rgba(90,160,255,.5), 0 0 60px rgba(60,120,255,.25);
  opacity:0;
  animation:lineIn 1.9s cubic-bezier(.16,1,.3,1) .1s forwards, lineOut 3s ease 8.5s forwards;
}
@keyframes lineIn{0%{opacity:0;transform:translate(-50%,-50%) scaleX(0)}40%{opacity:1}100%{opacity:.9;transform:translate(-50%,-50%) scaleX(1)}}
@keyframes lineOut{to{opacity:.15;transform:translate(-50%,-50%) scaleX(1.6)}}
```

Hmm, but I want the line to be the "horizon" and it should stay as a base. Actually with the fade at 8.5s it dims while the title comes in. Good.

Wait, `.horizon` at top:64% and the car centered at ~50%. Car bottom at... Let me place the car so it hovers above the line.

**Glow**

```css
.glow{
  position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);
  width:min(1200px,120vw);height:min(520px,52vw);
  background:radial-gradient(ellipse at center, rgba(120,180,255,.30) 0%, rgba(60,110,220,.14) 35%, transparent 70%);
  filter:blur(30px);opacity:0;
  animation:glowIn 3.2s ease 1.2s forwards, glowPulse 4s ease-in-out 5s infinite;
}
```

Careful: two animations both affecting opacity — the second will override once it starts (with `infinite` it keeps running). The pulse starts at 5s and would jump from the glowIn end value. Set glowIn to end at .85 and pulse keyframes to 0%{opacity:.85}. Actually with `forwards` on the first and the second running infinite from 5s, at 5s the second takes over: its 0% is .85 → smooth. OK.

Hmm, but simpler to just use one animation. Let me keep it simple: glowIn with forwards, then a separate wrapper for pulse. Actually it's fine, I'll just be careful.

Let me simplify: skip the pulse. Add flare at the end via the veil/final.

**Car**

```css
.car-wrap{
  position:absolute; left:50%; top:52%; transform:translate(-50%,-50%);
  width:min(1150px, 94vw);
}
```
Then inner `.car-rise` and `.car-push` and `.car-float`.

Structure:
```html
<div class="car-wrap">          <!-- positioning -->
  <div class="car-rise">        <!-- opacity + translateY reveal -->
    <div class="car-push">      <!-- scale push-in -->
      <div class="car-float">   <!-- idle float -->
        <svg class="car">...</svg>
      </div>
    </div>
  </div>
</div>
```
Four nested transforms — fine, each on its own layer.

Animations:
```css
.car-rise{opacity:0;transform:translateY(70px) scale(.94);filter:blur(14px);
  animation:carRise 2.8s cubic-bezier(.16,1,.3,1) 1.8s forwards}
@keyframes carRise{to{opacity:1;transform:translateY(0) scale(1);filter:blur(0)}}
```
Note: animating filter blur is expensive but for one element ok. Actually blur on a large SVG can be heavy. Let me reduce: use blur(10px) and it only runs 2.8s. Should be ok. Alternatively use a `.car-blur` wrapper... nah.

Hmm, actually filter: blur() on the container creates a containing block and might affect rendering. It's fine.

```css
.car-push{animation:pushIn 5s cubic-bezier(.4,0,.2,1) 10.5s forwards}
@keyframes pushIn{from{transform:scale(1)}to{transform:scale(1.14)}}
```
But `.car-push` starts at scale 1 by default. Good.

Wait — 10.5s + 5s = 15.5s, exceeds. Let me do pushIn at 10s for 5s → ends 15s. And veil at 13.8.

```css
.car-float{animation:float 6s ease-in-out 4s infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
```
But car-float starts before car-rise finishes... animation running on hidden element is fine.

Hmm, but the float combined with rise: the rise ends at 4.6s, float starts at 4s. Slight overlap, fine.

**Light sweep** inside SVG:

```html
<g clip-path="url(#bodyClip)">
  <rect class="sweep" x="-400" y="0" width="320" height="460" fill="url(#sweepGrad)"/>
</g>
```
CSS: `.sweep{animation:sweep 2.4s cubic-bezier(.4,0,.2,1) 3.4s forwards}` with `@keyframes sweep{from{transform:translateX(0)}to{transform:translateX(1700px)}}`. Hmm, CSS transform on SVG elements works in modern browsers. Use `transform: translateX(...)` with `transform-box: fill-box`? Actually for translate it's fine in user units.

Actually, an issue: rect x=-400, translateX 0→1700 moves it from -400 to 1300. The car spans 90→1140. Good. Let me do two sweeps: one at 3.4s and a second at 8s. Chain animations: `animation: sweep 2.4s ... 3.4s forwards, sweep 2.4s ... 9.5s forwards` — the second would start from translateX(0) again. That's fine since it's a separate animation. But with `forwards` on both, the later one wins. OK.

Hmm, but the second sweep at 9.5s might distract from the title. Put it at 11.8s during the push-in. Fine, or just one sweep. I'll do two: 3.4s and 12s.

**Title**

```html
<div class="title-wrap"><h1 class="title">Roadster</h1></div>
```
Uppercase via text-transform.

```css
.title{
  font-size:clamp(2.6rem,9.5vw,9.5rem);
  font-weight:800; letter-spacing:.12em; text-transform:uppercase;
  color:#fff; line-height:.95; white-space:nowrap;
  opacity:0; clip-path:inset(0 100% 0 0);
  text-shadow:0 0 60px rgba(120,180,255,.35);
  animation:titleIn 2.4s cubic-bezier(.16,1,.3,1) 6.6s forwards;
}
@keyframes titleIn{
  0%{opacity:0;clip-path:inset(0 100% 0 0);letter-spacing:.5em;transform:scale(1.03)}
  15%{opacity:1}
  100%{opacity:1;clip-path:inset(0 0 0 0);letter-spacing:.12em;transform:scale(1)}
}
```

Where does the title sit? Below the car. Car at top 52%, title at ~78%? But the horizon is at 64%. Hmm, let me put the title above the car? Apple usually puts the product name below or above. 

Layout plan:
- Car centered around 46% vertical.
- Title at ~76% (below car, above/at horizon line?). Conflict with horizon at 64%.

Let me move the horizon to 70% and put the title at 78%, subtitle at 86%.

Hmm, but the car's bottom is around... car-wrap top 46%, width up to 1150px, aspect 1200:460 → height ≈ 0.383 * 1150 = 440px. Centered at 46% of viewport height. On a 800px tall viewport, that's 368px center, so car spans 148→588. Horizon at 70% = 560px. So the car's bottom (588) is below the horizon (560). That could look okay actually — the car overlapping the horizon line is nice, like it's hovering over it. But the wheels at the bottom of the SVG... the SVG viewBox is 460 tall with the car body from y=126 to 390. There's empty space at the bottom of the viewBox (390→460).

Let me set the viewBox to 0 0 1200 420 and the car occupies 126→390. Hmm, the wheels' bottom at 390, so the bottom padding is 30.

Let me just position things with percentages and eyeball. Actually I can't eyeball. Let me use a layout where the car is in a flex container.

Alternative robust layout: use CSS grid with rows.

```css
.stage{display:grid; grid-template-rows: 1fr auto auto; align-items:center; padding: 6vh 0 8vh;}
```
Hmm, complex. Let me use absolute positioning with careful percentages and accept approximate.

Plan:
- `.car-wrap`: left 50%, top 46%, translate(-50%,-50%), width min(1150px, 92vw).
- `.horizon`: top 66%.
- `.title-wrap`: bottom: 20% (i.e., top ~72%).
- `.subtitle`: below title.
- `.spec`: below subtitle.

Actually simpler: put title/subtitle/spec in a bottom-anchored block.

```css
.copy{
  position:absolute; left:0; right:0; bottom:9vh;
  text-align:center; pointer-events:none;
}
```
And the horizon at 66% might collide with the copy. Let's move the horizon up to 58% and place the car so its wheels are near the horizon... 

You know what, since the car is "flying," the horizon line being below and behind everything is fine. Let me put the horizon at 62% and the copy block at the bottom with the title starting around 74%.

Hmm, on a short viewport (e.g., 500px tall), the title at 74% = 370px, and the car bottom at 46%*500 + 220 = 230+220 = 450px. Overlap. But with clamp() font sizes and vw-based car width it should scale... car width min(1150,92vw) → on a wide short screen, the car is huge.

Let me constrain the car by both: `width: min(1150px, 92vw, 150vh)`. Hmm, 150vh on a 500px tall screen = 750px, still big but better. The car's height = 0.35 * width (420/1200). So width 1150 → height 402. If viewport height is 500, the car takes 402px = 80%. Too big.

Use `width: min(1100px, 88vw, 130vh)`. On a 500px-tall screen: 650px wide → 227px tall. That's 45% of height. Reasonable.

OK, let me also handle: the car centered at 46%, height 227 → spans 116→343 on a 500px screen; horizon at 62% = 310. Copy at bottom 9vh = 45px from bottom → title around y=400. OK, no overlap. Good.

On a 900px-tall, 1600px-wide screen: car width min(1100, 1408, 1170) = 1100 → height 385. Centered at 414 → spans 221→606. Horizon at 558. Overlap slightly — car bottom 606 is below the horizon line. That's fine visually (car in front of the horizon glow).

Copy at bottom 9vh = 81px → title baseline around 700-800. Car bottom 606. OK.

Alright, good enough.

Now the final veil and wordmark.

```css
.veil{position:absolute;inset:0;background:#000;opacity:0;animation:veil 1.4s ease 13.4s forwards}
@keyframes veil{to{opacity:1}}
```
Then wordmark:
```css
.mark{position:absolute;inset:0;display:grid;place-items:center;opacity:0;animation:markIn .9s ease 14.1s forwards}
```
Hmm — but the veil is opaque black and the mark is on top of it, so the mark appears over black. Good. Total ends 15.0s.

Hmm, but 15s total — the animation ends exactly at 15. If they want a 15 second animation, ending the last fade at 14.9 is right.

Actually, maybe skip the wordmark and end on the car with a fade. "T E S L A" wordmark in letterspaced caps is very Apple. Let's do it: small, white, letter-spacing 0.6em, font-weight 500, size ~1.1rem. And a thin line above it? Keep minimal.

Hmm, but if we fade to black at 13.4-14.8 and the mark comes in at 14.1, the mark's fade-in (0.9s) ends at 15.0. Good.

Actually, let me reconsider: rather than a full veil, a cleaner ending is: the glow flares, then everything fades. But a hard-ish cut to black then a wordmark is very Apple keynote. Go with the veil.

Let me add a subtle flare before the veil: a white radial flash at 13.2s. 

Let me write it.

Also add the replay button — shown after 15s via CSS animation delay on opacity. Place it bottom-right, small, appears at 14.9s.

Now, JS for stars and replay.

```js
const stage = document.querySelector('.stage');
const starsEl = document.querySelector('.stars');
for (let i=0;i<110;i++){
  const s = document.createElement('i');
  s.className='star';
  const size = Math.random()*1.8+0.6;
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;width:${size}px;height:${size}px;animation-delay:${Math.random()*4}s;animation-duration:${3+Math.random()*4}s;opacity:${.2+Math.random()*.6}`;
  starsEl.appendChild(s);
}
```
But `.star` twinkle animates opacity, overriding the inline opacity. Fine, remove the inline opacity.

Replay: remove and re-add a class on the stage that restarts animations. Standard trick: clone the stage, or toggle `animation-play-state`. Easiest: set `.stage.classList.remove('play')`, force reflow, add back. All animations are defined on descendants with `.play` prefix? That's a lot of selectors.

Alternative: `stage.style.animation = 'none'` doesn't cascade to children.

Simplest robust restart: clone the stage node and replace it. But then re-bind the button.

Or: use the `document.getAnimations()` API — `document.getAnimations().forEach(a => { a.cancel(); a.play(); })`. That works in modern browsers. But the star elements have infinite animations. Cancelling and playing all is fine.

Hmm, `getAnimations()` returns CSSAnimations; calling `.currentTime = 0` and `.play()` restarts them. Let me do:

```js
function replay(){
  document.getAnimations().forEach(a=>{ a.cancel(); a.play(); });
}
```
`cancel()` then `play()` resets to start. Should work. But it would also restart the star twinkle — fine.

But the button itself has an animation (fade in) — it'd restart too, disappearing for 15s. That's actually the desired behavior (it reappears at the end). 

I'll go with that.

Now let me write the SVG carefully.

```html
<svg class="car" viewBox="0 0 1200 420" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#232a34"/>
      <stop offset=".35" stop-color="#0d1116"/>
      <stop offset="1" stop-color="#04060a"/>
    </linearGradient>

    <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#7fc4ff" stop-opacity=".05"/>
      <stop offset=".14" stop-color="#bfe4ff" stop-opacity=".9"/>
      <stop offset=".42" stop-color="#ffffff" stop-opacity="1"/>
      <stop offset=".72" stop-color="#a9d8ff" stop-opacity=".85"/>
      <stop offset="1" stop-color="#4a9bff" stop-opacity=".08"/>
    </linearGradient>

    <linearGradient id="wheelRim" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".85"/>
      <stop offset=".45" stop-color="#8fc8ff" stop-opacity=".25"/>
      <stop offset="1" stop-color="#8fc8ff" stop-opacity="0"/>
    </linearGradient>

    <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset=".5" stop-color="#dff0ff" stop-opacity=".55"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>

    <radialGradient id="underGlow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#5aa8ff" stop-opacity=".55"/>
      <stop offset="1" stop-color="#5aa8ff" stop-opacity="0"/>
    </radialGradient>

    <clipPath id="bodyClip">
      <path d="M 118 302 C ..."/>
    </clipPath>
  </defs>

  <!-- under glow -->
  <ellipse cx="600" cy="392" rx="440" ry="34" fill="url(#underGlow)" opacity=".55"/>

  <!-- body -->
  <path d="M 118 302 ..." fill="url(#body)"/>

  <!-- rim light blurred -->
  <path d="..." fill="none" stroke="url(#rim)" stroke-width="9" filter="blur"/>
  ...
</svg>
```

For the blurred rim I need a filter:
```html
<filter id="bloom" x="-20%" y="-20%" width="140%" height="140%">
  <feGaussianBlur stdDeviation="7"/>
</filter>
```

Then:
```html
<path class="rim-glow" d="BODY" fill="none" stroke="url(#rim)" stroke-width="8" filter="url(#bloom)" opacity=".7"/>
<path class="rim-line" d="BODY" fill="none" stroke="url(#rim)" stroke-width="2.2"/>
```

But the rim gradient along the whole outline — the bottom of the car would also get lit. Since the gradient is horizontal (x1=0→x2=1), the left part is dim, middle bright, right dim. That's a horizontal light falloff, applied to the whole outline. So the front is bright-ish, the top bright, the bottom too. Hmm.

Better: create a dedicated "top contour" path for the rim light, separate from the closed body path. Then apply a horizontal gradient to that open path.

Top contour path (from front bumper, over the hood, roof, rear deck, to the rear bumper):
```
M 118 302
C 128 280, 156 268, 196 260
L 420 236
C 448 232, 466 222, 484 204
C 540 150, 616 126, 702 128
C 800 130, 894 160, 998 192
C 1050 208, 1092 224, 1116 246
C 1132 260, 1138 282, 1130 302
```
That's the top edge. Stroke it with the horizontal rim gradient. 

And maybe a fainter bottom edge line. Skip.

Also add a highlight line along the lower body (the "shoulder")? Skip for cleanliness.

Wheels:
```html
<g class="wheel">
  <circle cx="400" cy="326" r="64" fill="#05070a" stroke="url(#wheelRim)" stroke-width="2.5"/>
  <circle cx="400" cy="326" r="42" fill="none" stroke="#1c232c" stroke-width="1.5"/>
  <circle cx="400" cy="326" r="10" fill="#151b22"/>
</g>
```
Hmm, the wheel bottom is at 390 which is beyond the underglow at 392. Fine.

Actually wait: the body path's wheel arches — the arch cutouts are drawn as part of the body fill, so the body is transparent there. The wheels drawn on top fill them. But the wheel circle r=64 vs arch r=70: there's a 6px gap ring where you'd see through to the background. That's actually good — it looks like a gap between the tire and the arch. Hmm, but it'd show the black background = looks like a hole. In a dark scene, that reads as a shadow gap. Acceptable, maybe even good.

Let me make the arch r=68 and the wheel r=64 to keep a 4px gap.

Actually let me reconsider - to make it look better, draw a slightly larger dark circle (r=70) behind the body to fill the arch area? No, then you'd lose the arch definition. Keep the gap.

Now positions: front wheel cx=400 cy=326, arch center 400. Arch from (470,326) to (330,326) — that's center 400, r=70. ✓.

Rear: arch from (1020,326) to (880,326), center 950, r=70. Wheel cx=950. ✓.

Let me now write the full body path with the correct arch radius:

```
M 118 302
C 128 280 156 268 196 260
L 420 236
C 448 232 466 222 484 204
C 540 150 616 126 702 128
C 800 130 894 160 998 192
C 1050 208 1092 224 1116 246
C 1132 260 1138 282 1130 302
C 1122 320 1104 326 1080 326
L 1020 326
A 70 70 0 0 0 880 326
L 470 326
A 70 70 0 0 0 330 326
L 216 326
C 166 326 132 318 118 302
Z
```

Wait, from (1080,326) L (1020,326) — that's the rear rocker area behind the rear wheel. Good.

Hmm, the rear: after the rear bumper curve ends at (1130,302), then C to (1080,326), then L to (1020,326). OK.

Front: after the front arch ends at (330,326), L to (216,326), then C back to (118,302). Good.

Now, does the roof look right? From (484,204) curve to (702,128) then to (998,192). Peak at ~702,128. Windshield rake: from x=484,y=204 to x=702,y=128 — that's a rise of 76 over 218. Pretty shallow for a windshield. Roadster is low. Fine.

Hmm, actually the front of the car: the nose at (118,302) and the hood at (196,260) → the front is quite blunt. Let me lower the nose: (110, 306) with the hood at (200, 262).

Eh, it's fine.

Let me reconsider the overall proportions. Total length 1140-110 = 1030. Height from roof (128) to bottom (390) = 262. Ratio 3.9:1. Real supercar side view ratio is about 3:1 including wheels... Actually a car is ~1.3m tall and 4.5m long = 3.5:1. So 3.9:1 is low and sleek. Good for a Roadster.

OK. Now the CSS for the SVG:

```css
.car{width:100%;height:auto;display:block;overflow:visible}
```

`overflow:visible` so the bloom filter isn't clipped.

Now let me write everything out properly.

One more thing: the "Apple style" needs generous negative space and restraint. Let me make sure the type is crisp.

Let me finalize the copy:
- Title: "ROADSTER"
- Subtitle: "Beyond the road."
- Spec: "1.9 s  ·  0–100 km/h  ·  Over 1,000 km range"

Hmm, these are the actual claimed specs for the 2020 Roadster. Fine, it's a fan-made launch animation.

Hmm, should I be careful about trademark? It's fine — it's a creative spec piece.

Let me write the final code.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>ROADSTER — Launch</title>
<style>
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  html,body{height:100%;background:#000;overflow:hidden}
  body{
    font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Inter,"Segoe UI",Arial,sans-serif;
    -webkit-font-smoothing:antialiased;
    color:#f5f5f7;
  }
  .stage{
    position:relative;width:100vw;height:100vh;overflow:hidden;
    background:
      radial-gradient(ellipse 60% 45% at 50% 55%, #0b1220 0%, #05080f 42%, #000 78%);
  }
  ...
```

Now let me write out everything in order.

Also: prefers-reduced-motion — could add, but it would break the piece. Skip or add a note.

Let me write the code now, carefully.

For `.copy` positioning:
```css
.copy{
  position:absolute;left:0;right:0;bottom:8vh;
  text-align:center;pointer-events:none;
}
.title{...}
.subtitle{margin-top:.9em;font-size:clamp(.85rem,1.6vw,1.35rem);font-weight:300;letter-spacing:.28em;text-transform:uppercase;color:#c8ccd4;...}
.spec{margin-top:1.6em;font-size:clamp(.6rem,.95vw,.8rem);letter-spacing:.32em;text-transform:uppercase;color:#6e7480;...}
```

Hmm, the subtitle "Beyond the road." in uppercase with wide tracking — nice Apple-ish.

Title animations: I want the title and subtitle to be in a wrapper so the layout doesn't shift. Fine.

Let me write the keyframes:

```css
@keyframes titleIn{
  0%  {opacity:0; clip-path:inset(0 100% 0 0); letter-spacing:.55em; transform:translateY(.12em) scale(1.04)}
  25% {opacity:1}
  100%{opacity:1; clip-path:inset(0 -5% 0 0); letter-spacing:.13em; transform:translateY(0) scale(1)}
}
```
Note: `inset(0 -5% 0 0)` to avoid clipping the glow/text-shadow at the right edge. Actually text-shadow would get clipped by clip-path. Since clip-path clips the element's rendering including shadows, the shadow would appear as the wipe progresses. That's actually a cool effect. But at the end, inset(0 0 0 0) would clip the text-shadow entirely. Let me use `inset(-30% -10% -30% -10%)` at the end to give room. Hmm, but the "right" value going negative means extending beyond the box. Yes: `inset(top right bottom left)`. Negative values expand.

So: from `inset(0 100% 0 0)` to `inset(-30% -8% -30% 0)`. The wipe edge goes from left to slightly beyond right. Good.

Wait, does clip-path animate smoothly between these? Both are inset() with the same number of values, so yes.

Now, letter-spacing animating on a `white-space:nowrap` element with `clamp()` font-size... it will work.

But there's a subtlety: the title is centered, and as letter-spacing changes, the text width changes, and with `text-align:center` the text stays centered. That means during the reveal, the text expands from the center outward while the wipe goes left-to-right. Might look a bit odd but probably fine — it's the classic "tracking out" effect.

Alternatively animate the transform's scaleX slightly. Let me just keep letter-spacing.

Now the SVG sweep rect needs `transform-box`. For SVG elements, CSS transforms use the SVG user coordinate system by default (transform-origin is 0 0 for SVG unless transform-box is set). translateX in px = user units. Good.

Let me write the sweep:
```css
.sweep{animation:sweep 2.2s cubic-bezier(.45,0,.25,1) 3.2s forwards, sweep 2.2s cubic-bezier(.45,0,.25,1) 11.6s forwards}
@keyframes sweep{from{transform:translateX(0)}to{transform:translateX(1800px)}}
```
Rect x=-420, width 340. So it goes from -420 to 1380. Car spans 110-1140. Good.

Hmm — two animations on the same property with `forwards`; the second starts at 11.6s but the first is still in effect until then. Once the second starts, it takes precedence (later in the list wins). But between 5.4s and 11.6s, the first's `forwards` fill keeps it at translateX(1800px), off-screen right. Good.

Now the under-glow ellipse should pulse subtly. Add an animation.

Also add a reflection of the car? Skip, too complex.

Let me also add a subtle "Earth" arc at the bottom? No, keep it clean.

Let me write the final code.

One more consideration: the `filter: blur()` on `.car-rise` — when combined with `opacity` animation, it creates a new stacking context. Fine.

Also `will-change: transform, opacity` for smoothness.

Let me write it.

Final check on timing:
- 0.0–2.0 horizon line draws
- 1.2 glow in
- 1.8–4.6 car reveal
- 3.2 sweep 1
- 2.6 stars in
- 6.6–9.0 title in
- 8.5 horizon dims
- 9.4 subtitle in
- 10.6 spec in
- 10.0–15.0 push-in
- 11.6 sweep 2
- 13.0 flare
- 13.4 veil
- 14.1 wordmark

Hmm, the push-in from 10s to 15s at the same time as the veil at 13.4s. The push-in continues behind the veil — fine.

Let me adjust: push-in 9.5s → 5s duration ends 14.5s.

OK writing now.

For the flare: a radial white div, opacity 0 → 0.5 → 0 over 1.2s at 13.0s, centered on the car.

Let me write it.

Also I should make sure the `.mark` text "T E S L A" — use letter-spacing.

Let me produce the final file.

For responsive: use `min()` and `clamp()`.

Let me write out the whole HTML now.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ROADSTER — Launch Film</title>
<style>
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  html,body{height:100%;background:#000;overflow:hidden}
  body{
    font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Inter,"Segoe UI",Arial,sans-serif;
    -webkit-font-smoothing:antialiased;color:#f5f5f7;
  }

  .stage{
    position:relative;width:100vw;height:100vh;overflow:hidden;
    background:radial-gradient(ellipse 65% 50% at 50% 52%, #0a111d 0%, #04070d 45%, #000 80%);
  }

  /* ---------- starfield ---------- */
  .stars{position:absolute;inset:0;opacity:0;animation:starsIn 2.6s ease 2.4s forwards}
  .star{position:absolute;border-radius:50%;background:#fff;animation:twinkle 4s ease-in-out infinite}
  @keyframes starsIn{to{opacity:1}}
  @keyframes twinkle{0%,100%{opacity:.15}50%{opacity:.9}}

  /* ---------- horizon ---------- */
  .horizon{
    position:absolute;left:50%;top:62%;width:min(1180px,94vw);height:1px;
    transform:translate(-50%,-50%) scaleX(0);opacity:0;
    background:linear-gradient(90deg,transparent,rgba(90,160,255,.5),rgba(255,255,255,.95),rgba(90,160,255,.5),transparent);
    box-shadow:0 0 30px rgba(90,160,255,.45),0 0 90px rgba(50,110,255,.28);
    animation:lineIn 2s cubic-bezier(.16,1,.3,1) .15s forwards,
              lineOut 3.2s ease 8.4s forwards;
  }
  @keyframes lineIn{
    0%{opacity:0;transform:translate(-50%,-50%) scaleX(0)}
    35%{opacity:1}
    100%{opacity:.85;transform:translate(-50%,-50%) scaleX(1)}
  }
  @keyframes lineOut{to{opacity:.12;transform:translate(-50%,-50%) scaleX(1.7)}}

  /* ---------- glow behind car ---------- */
  .glow{
    position:absolute;left:50%;top:50%;width:min(1200px,120vw);height:min(560px,60vw);
    transform:translate(-50%,-50%);pointer-events:none;opacity:0;
    background:radial-gradient(ellipse at center,rgba(120,180,255,.28) 0%,rgba(50,110,230,.12) 38%,transparent 72%);
    filter:blur(24px);
    animation:glowIn 3.4s ease 1.1s forwards;
  }
  @keyframes glowIn{to{opacity:1}}

  ...
```

Hmm, `.glow` at top:50% but the car is at top:46%. Close enough; let me set both to 48%.

Let me settle: car-wrap top 47%, glow top 47%, horizon top 63%.

Now the car section. Let me write:

```css
.car-wrap{
  position:absolute;left:50%;top:47%;
  width:min(1100px,88vw,132vh);
  transform:translate(-50%,-50%);
  will-change:transform;
}
```

Wait, `min(1100px, 88vw, 132vh)` — the car height = width * 420/1200 = width*0.35. If width = 132vh, height = 46vh. Good.

```css
.car-rise{
  opacity:0;transform:translateY(8vh) scale(.93);filter:blur(12px);
  animation:carRise 2.8s cubic-bezier(.16,1,.3,1) 1.75s forwards;
}
@keyframes carRise{
  0%{opacity:0;transform:translateY(8vh) scale(.93);filter:blur(12px)}
  60%{opacity:1}
  100%{opacity:1;transform:translateY(0) scale(1);filter:blur(0)}
}
```

Note: `translateY(8vh)` on an element inside a `translate(-50%,-50%)` parent — the child's transform is independent. Good.

`.car-push` scale 1→1.12 over 9.5→14.5.

`.car-float` translateY 0→-8px→0, 6s infinite, delay 4s. But the car-float wrapping means the whole SVG bobs. But it starts at 4s while the rise ends at 4.55s. Slight overlap where the rise's transform and float's transform both apply on different elements. Fine.

Hmm — but with `animation-fill-mode` not set on float, before 4s it has no transform. Fine.

Now, a concern: the blur filter on `.car-rise` — when the animation finishes with `forwards`, filter stays blur(0) which still creates a filter context (GPU layer). Acceptable.

Actually, `filter: blur(0)` still triggers a filter. It's fine.

Now let me finalize and write out the complete file.

I also want a subtle vignette overlay on top of everything (below the veil).

```css
.vignette{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(0,0,0,.55) 100%);}
```

Let me write it all out now for real.

One detail: `clip-path` on the title with `white-space:nowrap` and a big font size — on narrow screens the title might overflow. `clamp(2.4rem, 9.5vw, 9rem)` with letter-spacing .13em: "ROADSTER" is 8 chars. At 9.5vw font size on a 400px screen = 38px, 8 chars * ~0.7 * 38 = 213px + tracking 8*0.13*38 = 40px → 253px. Fits in 400px. Good.

At 1600px wide: 9.5vw = 152px, capped at 9rem = 144px. 8 * 0.7 * 144 = 806 + tracking 8*0.13*144 = 150 → 956px. Fits. Good.

Now writing.

Actually, let me double-check the `A` arc commands in the path. `A 70 70 0 0 0 880 326` — from the current point (1020,326) to (880,326), rx=ry=70, large-arc=0, sweep=0. The chord length is 140 = 2*70, so it's a semicircle. With sweep=0, the arc goes counterclockwise on screen: from (1020,326) counterclockwise... 

Let's verify with the parameterization. In SVG, sweep-flag=1 means the arc is drawn in the direction of increasing angle. The angle convention in SVG: positive x to the right, positive y down, so increasing angle goes clockwise visually.

Center of the circle: the two possible centers for a chord of length 2r are... for rx=ry=70 and chord 140, the center is exactly at the midpoint (950,326). So the arc goes from angle 0° (right of center) to 180° (left of center), either through 90° (which is (950, 396), i.e., below) or through -90°/270° (which is (950,256), above).

sweep=1 → increasing angle → 0°→90°→180° → goes through (950,396) = below. Not what we want.
sweep=0 → decreasing angle → 0°→-90°→-180° → goes through (950,256) = above. ✓

So sweep=0 is correct. 

Now let me write out everything.

Also for the wheel rim gradient with objectBoundingBox on a circle: the bounding box of the circle is from y=262 to y=390. y1=0 → top, y2=1 → bottom. Gradient white at top → transparent at bottom. Good.

Let me write out the complete file.

I'll also add a `prefers-reduced-motion` fallback that just... shows everything. Eh, I'll add a minimal one that disables the blur-heavy bits. Actually skip, keep the code focused.

Writing final now.

Let me double check the flare element and the veil z-order: they're all in `.stage`, order matters. Order: stars, glow, horizon, car-wrap, copy, vignette, flare, veil, mark, replay.

Wait — the horizon should be behind the car. And the glow behind the car. Copy in front. Vignette on top of everything except the veil. OK.

Hmm, the copy at the bottom is inside the vignette region which darkens the edges. The title is centered so it's fine.

Final code:

Also — one thought on the `filter: blur()` on `.car-rise` causing the SVG's `overflow:visible` bloom to be clipped... The filter region defaults to -10%/120% of the bounding box. The SVG has overflow visible so the bloom extends beyond. Should be OK since I set the filter's own region.

Alright, writing.

Actually, one more: `filter: blur(12px)` on the wrapper animating to `blur(0)` — with a large SVG this can be slow on the first frames. Acceptable.

Writing the final answer with the complete HTML file plus a short explanation.

Let me write out the CSS keyframes for the copy elements.

```css
.subtitle{
  margin-top:1.1em;
  font-size:clamp(.78rem,1.5vw,1.15rem);
  font-weight:300;letter-spacing:.3em;text-transform:uppercase;
  color:#cdd2da;opacity:0;transform:translateY(14px);
  animation:copyIn 1.8s cubic-bezier(.16,1,.3,1) 9.4s forwards;
}
@keyframes copyIn{to{opacity:1;transform:translateY(0)}}

.spec{
  margin-top:1.9em;
  font-size:clamp(.56rem,.95vw,.76rem);
  font-weight:400;letter-spacing:.34em;text-transform:uppercase;
  color:#727a86;opacity:0;transform:translateY(14px);
  animation:copyIn 1.8s cubic-bezier(.16,1,.3,1) 10.6s forwards;
}
```

For the spec, maybe add a thin separator dot. "1.9 s · 0–100 km/h · 1,000 km range". Use "·" characters.

Wordmark:
```css
.mark{
  position:absolute;inset:0;display:grid;place-items:center;
  opacity:0;pointer-events:none;
  animation:markIn 1.1s cubic-bezier(.16,1,.3,1) 14s forwards;
}
.mark span{
  font-size:clamp(.9rem,1.6vw,1.25rem);font-weight:500;
  letter-spacing:.62em;text-indent:.62em;color:#e8eaee;
}
@keyframes markIn{from{opacity:0;transform:scale(1.04)}to{opacity:1;transform:scale(1)}}
```
Note letter-spacing adds trailing space, so use text-indent to compensate for centering.

Replay button:
```css
.replay{
  position:absolute;right:24px;bottom:22px;
  background:none;border:0;color:#5c6470;font:inherit;
  font-size:11px;letter-spacing:.28em;text-transform:uppercase;cursor:pointer;
  opacity:0;animation:fadeIn .8s ease 14.6s forwards;z-index:50;
}
.replay:hover{color:#f5f5f7}
```

Ends at 15.4s. Slightly over 15s but that's just the UI affordance. Hmm, they said 15 seconds. Let me make it 14.8s + 0.6s = 15.4. Close enough, or shift to 14.5+0.5=15.0. Let me do animation `fadeIn .5s ease 14.5s forwards`. Ends at 15.0.

OK. Writing the final.

One more: the JS replay using getAnimations. Let me write:

```js
document.querySelector('.replay').addEventListener('click', () => {
  document.getAnimations().forEach(a => {
    try { a.cancel(); a.play(); } catch(e){}
  });
});
```

Hmm, `cancel()` on a CSSAnimation with fill:forwards resets, and `play()` restarts from 0. Yes.

But the star twinkle animations have `infinite` — cancel+play restarts them, fine.

Alright. Writing the answer now.

Actually hold on — I want to double check the visual of the title overlapping the car. The car-wrap is at top 47% with height ~35% of its width. If the width is 1100px on a 1440x900 screen: height = 385. Centered at 0.47*900 = 423 → spans 230 to 616. The copy block is at bottom 8vh = 72px → its bottom is at 828. The copy block height ≈ title(144*0.95=137) + subtitle(~1.1em margin + 20) + spec(~1.9em + 14) ≈ 137 + 40 + 55 = 232. So it spans 596 to 828. Car bottom at 616. Slight overlap of 20px — but the car's actual visible bottom (wheels) is at y=390 of 420 viewBox, so the bottom 30/420 = 7% of 385 = 27px is empty. So the car's visible bottom is at 616 - 27 = 589. No overlap. 

On a smaller screen, say 1280x720: width = min(1100, 1126, 950) = 950. Height = 332. Centered at 338 → 172 to 504. Visible bottom ≈ 504-24 = 480. Copy block: bottom 57.6 → 662. Height ≈ 137*... title font = min(9.5vw=122, 144) = 122 → 116 tall. Total ≈ 116+40+55 = 211 → spans 451 to 662. Overlap with car bottom (480)! 29px overlap.

Hmm. Let me reduce the car's vertical position slightly or move the copy down / reduce sizes. Let me set car-wrap top to 44% and copy bottom to 6vh.

At 1280x720: car centered at 317 → 151 to 483, visible bottom 459. Copy: bottom 43 → 677, height 211 → 466 to 677. Overlap 459 vs 466 — barely clear. OK.

And the horizon at 62% = 446. Car visible bottom 459 is below the horizon line. Good, the car overlaps the horizon slightly — dramatic.

On 1440x900: car at 44% = 396 → 203 to 589, visible bottom 562. Horizon at 558. Nice — the wheels just kiss the horizon.

Copy at bottom 6vh = 54 → 846, height 232 → 614 to 846. Clear of 562. 

Let me go with car top 44%, copy bottom 6vh, horizon 62%.

Hmm, but on very tall/narrow screens (mobile portrait, 390x844): car width = min(1100, 343, 1114) = 343. Height = 120. Centered at 0.44*844 = 371 → 311 to 431. Tiny car. Copy: title font = min(9.5vw=37, 144) = 37 → 35 tall, block ≈ 35+35+45 = 115, bottom 6vh=51 → 793, spans 678 to 793. Huge gap between the car (431) and the copy (678). That's fine — lots of negative space, which is Apple-like. Though the car being tiny on mobile is a bit sad. Let me change the width to `min(1100px, 92vw, 132vh)` — on mobile portrait, 92vw = 359. Still small. That's inherent to a landscape product shot on a portrait screen. Acceptable.

Actually for mobile I could make the car wider than the viewport (overflow hidden) — like 130vw. That would look more dramatic. `width: min(1100px, max(92vw, 130vh * 0.75))`... too clever. Let me just use `min(1100px, 92vw, 140vh)`. On mobile portrait 390x844: 140vh = 1181, 92vw = 359 → 359. Fine, small but OK.

Alternatively use `width: clamp(420px, 92vw, 1100px)` — no.

I'll keep `min(1100px, 92vw, 140vh)`.

Alright — writing the final code now.

Let me be careful with the SVG filter reference: `filter="url(#bloom)"`.

Writing.

Final SVG structure:

```html
<svg class="car" viewBox="0 0 1200 420" xmlns="http://www.w3.org/2000/svg" overflow="visible">
  <defs>
    ... gradients, filter, clipPath ...
  </defs>

  <!-- underglow -->
  <ellipse class="underglow" cx="600" cy="400" rx="430" ry="30" fill="url(#ug)"/>

  <!-- body -->
  <path d="BODY" fill="url(#body)"/>

  <!-- sweep -->
  <g clip-path="url(#bodyClip)">
    <rect class="sweep" x="-420" y="0" width="360" height="420" fill="url(#sweepGrad)"/>
  </g>

  <!-- rim light -->
  <path d="TOP" fill="none" stroke="url(#rim)" stroke-width="9" opacity=".55" filter="url(#bloom)"/>
  <path d="TOP" fill="none" stroke="url(#rim)" stroke-width="2"/>

  <!-- wheels -->
  <g>
    <circle cx="400" cy="326" r="64" fill="#04060a" stroke="url(#wheelRim)" stroke-width="2.5"/>
    <circle cx="400" cy="326" r="40" fill="none" stroke="#1b222b" stroke-width="1.2"/>
    <circle cx="400" cy="326" r="8" fill="#1b222b"/>
  </g>
  <g>
    <circle cx="950" cy="326" r="64" fill="#04060a" stroke="url(#wheelRim)" stroke-width="2.5"/>
    <circle cx="950" cy="326" r="40" fill="none" stroke="#1b222b" stroke-width="1.2"/>
    <circle cx="950" cy="326" r="8" fill="#1b222b"/>
  </g>
</svg>
```

Wait — the wheels drawn after the sweep group will be drawn on top, so the sweep won't pass over them. That's fine, but a sweep across the car body and then separately across the wheels would be nicer. Minor. Actually the wheels are dark so the sweep wouldn't show much anyway. Fine.

Hmm, but drawing the wheels on top of the body means the wheel circles overlap the body edges near the arches. Since the wheel r=64 < arch r=70, the wheel is inside the cutout. But the wheel's top is at y=262 and the arch top is at 256. So the wheel doesn't reach the arch top. Good, no overlap.

But the wheel circle's left/right extremes at (336,326) and (464,326) — the arch spans 330 to 470 at y=326. So the wheel is inside. ✓

Good.

Now, the underglow ellipse at cy=400 rx=430 — it's under the car, spanning x from 170 to 1030. It's a blue glow suggesting hover. Good.

Let me write the final answer.

I'll present the code and a brief timeline description.

Also I should mention how to view it (save as .html).

Let me write out the exact path strings one final time.

BODY:
```
M 118 302
C 128 280 156 268 196 260
L 420 236
C 448 232 466 222 484 204
C 540 150 616 126 702 128
C 800 130 894 160 998 192
C 1050 208 1092 224 1116 246
C 1132 260 1138 282 1130 302
C 1122 320 1104 326 1080 326
L 1020 326
A 70 70 0 0 0 880 326
L 470 326
A 70 70 0 0 0 330 326
L 216 326
C 166 326 132 318 118 302
Z
```

TOP (same as the top portion):
```
M 118 302
C 128 280 156 268 196 260
L 420 236
C 448 232 466 222 484 204
C 540 150 616 126 702 128
C 800 130 894 160 998 192
C 1050 208 1092 224 1116 246
C 1132 260 1138 282 1130 302
```

Good.

Now writing the complete file.

</details>

Here's a 15-second Apple-style launch animation for the flying Tesla Roadster, built with HTML/CSS/SVG for smooth motion and a dramatic reveal.
```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ROADSTER — Launch</title>
<style>
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  html,body{height:100%;background:#000;overflow:hidden}
  body{
    font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Inter,"Segoe UI",Arial,sans-serif;
    -webkit-font-smoothing:antialiased;color:#f5f5f7;
  }

  /* ============ STAGE ============ */
  .stage{
    position:relative;width:100vw;height:100vh;overflow:hidden;
    background:radial-gradient(ellipse 65% 50% at 50% 48%,#0a111d 0%,#04070d 45%,#000 80%);
  }

  /* ============ STARFIELD ============ */
  .stars{position:absolute;inset:0;opacity:0;animation:starsIn 2.6s ease 2.4s forwards}
  .star{position:absolute;border-radius:50%;background:#fff;animation:twinkle 4s ease-in-out infinite}
  @keyframes starsIn{to{opacity:1}}
  @keyframes twinkle{0%,100%{opacity:.12}50%{opacity:.9}}

  /* ============ HORIZON LINE ============ */
  .horizon{
    position:absolute;left:50%;top:62%;width:min(1180px,94vw);height:1px;
    transform:translate(-50%,-50%) scaleX(0);opacity:0;
    background:linear-gradient(90deg,transparent,rgba(90,160,255,.5),rgba(255,255,255,.95),rgba(90,160,255,.5),transparent);
    box-shadow:0 0 30px rgba(90,160,255,.45),0 0 90px rgba(50,110,255,.28);
    animation:lineIn 2s cubic-bezier(.16,1,.3,1) .15s forwards,
              lineOut 3.2s ease 8.4s forwards;
  }
  @keyframes lineIn{
    0%{opacity:0;transform:translate(-50%,-50%) scaleX(0)}
    35%{opacity:1}
    100%{opacity:.85;transform:translate(-50%,-50%) scaleX(1)}
  }
  @keyframes lineOut{to{opacity:.12;transform:translate(-50%,-50%) scaleX(1.7)}}

  /* ============ AMBIENT GLOW ============ */
  .glow{
    position:absolute;left:50%;top:46%;width:min(1200px,120vw);height:min(560px,60vw);
    transform:translate(-50%,-50%);pointer-events:none;opacity:0;
    background:radial-gradient(ellipse at center,rgba(120,180,255,.28) 0%,rgba(50,110,230,.12) 38%,transparent 72%);
    filter:blur(24px);
    animation:glowIn 3.4s ease 1.1s forwards;
  }
  @keyframes glowIn{to{opacity:1}}

  /* ============ CAR ============ */
  .car-wrap{
    position:absolute;left:50%;top:44%;
    width:min(1100px,92vw,140vh);
    transform:translate(-50%,-50%);
  }
  .car-rise{
    opacity:0;transform:translateY(8vh) scale(.93);filter:blur(12px);
    animation:carRise 2.8s cubic-bezier(.16,1,.3,1) 1.75s forwards;
    will-change:transform,opacity,filter;
  }
  @keyframes carRise{
    0%{opacity:0;transform:translateY(8vh) scale(.93);filter:blur(12px)}
    60%{opacity:1}
    100%{opacity:1;transform:translateY(0) scale(1);filter:blur(0)}
  }
  .car-push{animation:pushIn 5s cubic-bezier(.4,0,.2,1) 9.5s forwards}
  @keyframes pushIn{from{transform:scale(1)}to{transform:scale(1.12)}}

  .car-float{animation:float 6s ease-in-out 4s infinite}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}

  .car{display:block;width:100%;height:auto;overflow:visible}

  /* light sweep across the body */
  .sweep{
    animation:sweep 2.2s cubic-bezier(.45,0,.25,1) 3.2s forwards,
              sweep 2.2s cubic-bezier(.45,0,.25,1) 11.6s forwards;
  }
  @keyframes sweep{from{transform:translateX(0)}to{transform:translateX(1800px)}}

  /* ============ TYPE ============ */
  .copy{
    position:absolute;left:0;right:0;bottom:6vh;
    text-align:center;pointer-events:none;
  }

  .title{
    font-size:clamp(2.4rem,9.5vw,9rem);
    font-weight:800;line-height:.95;text-transform:uppercase;
    letter-spacing:.13em;color:#fff;white-space:nowrap;
    text-shadow:0 0 70px rgba(120,180,255,.45);
    opacity:0;clip-path:inset(0 100% 0 0);
    animation:titleIn 2.4s cubic-bezier(.16,1,.3,1) 6.6s forwards;
  }
  @keyframes titleIn{
    0%{opacity:0;clip-path:inset(0 100% 0 0);letter-spacing:.55em;transform:translateY(.12em) scale(1.04)}
    25%{opacity:1}
    100%{opacity:1;clip-path:inset(-40% -8% -40% 0);letter-spacing:.13em;transform:translateY(0) scale(1)}
  }

  .subtitle{
    margin-top:1.1em;
    font-size:clamp(.78rem,1.5vw,1.15rem);
    font-weight:300;letter-spacing:.3em;text-transform:uppercase;
    color:#cdd2da;opacity:0;transform:translateY(14px);
    animation:copyIn 1.8s cubic-bezier(.16,1,.3,1) 9.4s forwards;
  }
  .spec{
    margin-top:1.9em;
    font-size:clamp(.56rem,.95vw,.76rem);
    font-weight:400;letter-spacing:.34em;text-transform:uppercase;
    color:#727a86;opacity:0;transform:translateY(14px);
    animation:copyIn 1.8s cubic-bezier(.16,1,.3,1) 10.6s forwards;
  }
  @keyframes copyIn{to{opacity:1;transform:translateY(0)}}

  /* ============ VIGNETTE / FLARE / VEIL ============ */
  .vignette{
    position:absolute;inset:0;pointer-events:none;
    background:radial-gradient(ellipse at 50% 50%,transparent 45%,rgba(0,0,0,.6) 100%);
  }
  .flare{
    position:absolute;left:50%;top:44%;width:min(900px,90vw);height:min(500px,50vw);
    transform:translate(-50%,-50%);pointer-events:none;opacity:0;
    background:radial-gradient(ellipse at center,rgba(210,235,255,.9) 0%,rgba(120,180,255,.35) 30%,transparent 70%);
    filter:blur(20px);
    animation:flare 1.5s ease-out 12.9s forwards;
  }
  @keyframes flare{0%{opacity:0;transform:translate(-50%,-50%) scale(.8)}30%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) scale(1.25)}}

  .veil{position:absolute;inset:0;background:#000;opacity:0;animation:veil 1.3s ease 13.5s forwards}
  @keyframes veil{to{opacity:1}}

  .mark{
    position:absolute;inset:0;display:grid;place-items:center;
    opacity:0;pointer-events:none;
    animation:markIn 1s cubic-bezier(.16,1,.3,1) 14s forwards;
  }
  .mark span{
    font-size:clamp(.9rem,1.6vw,1.2rem);font-weight:500;
    letter-spacing:.62em;text-indent:.62em;color:#e8eaee;
  }
  @keyframes markIn{from{opacity:0;transform:scale(1.05)}to{opacity:1;transform:scale(1)}}

  .replay{
    position:absolute;right:24px;bottom:22px;z-index:60;
    background:none;border:0;color:#5c6470;font:inherit;cursor:pointer;
    font-size:11px;letter-spacing:.28em;text-transform:uppercase;
    opacity:0;animation:fadeIn .5s ease 14.5s forwards;
  }
  .replay:hover{color:#f5f5f7}
  @keyframes fadeIn{to{opacity:1}}
</style>
</head>
<body>

<div class="stage">

  <div class="stars"></div>
  <div class="glow"></div>
  <div class="horizon"></div>

  <!-- ================= CAR ================= -->
  <div class="car-wrap">
    <div class="car-rise">
      <div class="car-push">
        <div class="car-float">
          <svg class="car" viewBox="0 0 1200 420" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0"   stop-color="#242b36"/>
                <stop offset=".35" stop-color="#0d1116"/>
                <stop offset="1"   stop-color="#04060a"/>
              </linearGradient>

              <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0"   stop-color="#7fc4ff" stop-opacity=".05"/>
                <stop offset=".14" stop-color="#bfe4ff" stop-opacity=".9"/>
                <stop offset=".42" stop-color="#ffffff" stop-opacity="1"/>
                <stop offset=".72" stop-color="#a9d8ff" stop-opacity=".85"/>
                <stop offset="1"   stop-color="#4a9bff" stop-opacity=".08"/>
              </linearGradient>

              <linearGradient id="wheelRim" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0"   stop-color="#ffffff" stop-opacity=".85"/>
                <stop offset=".45" stop-color="#8fc8ff" stop-opacity=".22"/>
                <stop offset="1"   stop-color="#8fc8ff" stop-opacity="0"/>
              </linearGradient>

              <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0"   stop-color="#fff" stop-opacity="0"/>
                <stop offset=".5"  stop-color="#dff0ff" stop-opacity=".5"/>
                <stop offset="1"   stop-color="#fff" stop-opacity="0"/>
              </linearGradient>

              <radialGradient id="ug" cx=".5" cy=".5" r=".5">
                <stop offset="0" stop-color="#5aa8ff" stop-opacity=".55"/>
                <stop offset="1" stop-color="#5aa8ff" stop-opacity="0"/>
              </radialGradient>

              <filter id="bloom" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="7"/>
              </filter>

              <clipPath id="bodyClip">
                <path d="M 118 302
                         C 128 280 156 268 196 260
                         L 420 236
                         C 448 232 466 222 484 204
                         C 540 150 616 126 702 128
                         C 800 130 894 160 998 192
                         C 1050 208 1092 224 1116 246
                         C 1132 260 1138 282 1130 302
                         C 1122 320 1104 326 1080 326
                         L 1020 326
                         A 70 70 0 0 0 880 326
                         L 470 326
                         A 70 70 0 0 0 330 326
                         L 216 326
                         C 166 326 132 318 118 302 Z"/>
              </clipPath>
            </defs>

            <!-- hover glow -->
            <ellipse cx="600" cy="400" rx="430" ry="30" fill="url(#ug)"/>

            <!-- body -->
            <path d="M 118 302
                     C 128 280 156 268 196 260
                     L 420 236
                     C 448 232 466 222 484 204
                     C 540 150 616 126 702 128
                     C 800 130 894 160 998 192
                     C 1050 208 1092 224 1116 246
                     C 1132 260 1138 282 1130 302
                     C 1122 320 1104 326 1080 326
                     L 1020 326
                     A 70 70 0 0 0 880 326
                     L 470 326
                     A 70 70 0 0 0 330 326
                     L 216 326
                     C 166 326 132 318 118 302 Z"
                  fill="url(#body)"/>

            <!-- specular sweep -->
            <g clip-path="url(#bodyClip)">
              <rect class="sweep" x="-420" y="0" width="360" height="420" fill="url(#sweepGrad)"/>
            </g>

            <!-- rim light -->
            <path d="M 118 302
                     C 128 280 156 268 196 260
                     L 420 236
                     C 448 232 466 222 484 204
                     C 540 150 616 126 702 128
                     C 800 130 894 160 998 192
                     C 1050 208 1092 224 1116 246
                     C 1132 260 1138 282 1130 302"
                  fill="none" stroke="url(#rim)" stroke-width="9"
                  opacity=".55" filter="url(#bloom)"/>
            <path d="M 118 302
                     C 128 280 156 268 196 260
                     L 420 236
                     C 448 232 466 222 484 204
                     C 540 150 616 126 702 128
                     C 800 130 894 160 998 192
                     C 1050 208 1092 224 1116 246
                     C 1132 260 1138 282 1130 302"
                  fill="none" stroke="url(#rim)" stroke-width="2"/>

            <!-- wheels -->
            <g>
              <circle cx="400" cy="326" r="64" fill="#04060a" stroke="url(#wheelRim)" stroke-width="2.5"/>
              <circle cx="400" cy="326" r="40" fill="none" stroke="#1b222b" stroke-width="1.2"/>
              <circle cx="400" cy="326" r="8"  fill="#1b222b"/>
            </g>
            <g>
              <circle cx="950" cy="326" r="64" fill="#04060a" stroke="url(#wheelRim)" stroke-width="2.5"/>
              <circle cx="950" cy="326" r="40" fill="none" stroke="#1b222b" stroke-width="1.2"/>
              <circle cx="950" cy="326" r="8"  fill="#1b222b"/>
            </g>
          </svg>
        </div>
      </div>
    </div>
  </div>

  <!-- ================= COPY ================= -->
  <div class="copy">
    <h1 class="title">Roadster</h1>
    <p class="subtitle">Beyond the road.</p>
    <p class="spec">1.9 s&nbsp;&nbsp;·&nbsp;&nbsp;0–100 km/h&nbsp;&nbsp;·&nbsp;&nbsp;1,000 km range</p>
  </div>

  <div class="vignette"></div>
  <div class="flare"></div>
  <div class="veil"></div>

  <div class="mark"><span>Tesla</span></div>

  <button class="replay" type="button">Replay</button>
</div>

<script>
  /* ---- procedural starfield ---- */
  const starsEl = document.querySelector('.stars');
  for (let i = 0; i < 120; i++) {
    const s = document.createElement('i');
    s.className = 'star';
    const size = (Math.random() * 1.7 + 0.5).toFixed(2);
    s.style.cssText =
      `left:${(Math.random() * 100).toFixed(2)}%;` +
      `top:${(Math.random() * 100).toFixed(2)}%;` +
      `width:${size}px;height:${size}px;` +
      `animation-delay:${(Math.random() * 4).toFixed(2)}s;` +
      `animation-duration:${(3 + Math.random() * 4).toFixed(2)}s;`;
    starsEl.appendChild(s);
  }

  /* ---- replay ---- */
  document.querySelector('.replay').addEventListener('click', () => {
    document.getAnimations().forEach(a => {
      try { a.cancel(); a.play(); } catch (e) {}
    });
  });
</script>
</body>
</html>
```
### Timeline & Visual Effects

The whole sequence is driven by CSS keyframes, so every beat lands exactly when intended.

- **Opening (0–4s):** A horizon line draws across the dark stage, a blue ambient glow fades in, and a procedural starfield populates the background.  
- **Car reveal (2–5s):** The Roadster rises with a blur-to-sharp transition and settles into a gentle floating loop. A specular light sweep runs across the body at 3.2s.  
- **Typographic entrance (6.6–12.4s):** The title “Roadster” wipes in with a clip-path reveal, followed by the subtitle and spec line fading up in sequence.  
- **Finale (12.9–15s):** A soft flare blooms, the scene fades to black, and the Tesla wordmark appears. A replay button lets you restart the whole animation.
---

**Optimization Tip:** You can customize the car's paint colors by editing the `#body` and `#rim` linear gradients inside the SVG's `<defs>`. The star count is set by the `120` in the script; reduce or increase it for a denser or sparser sky.

---
