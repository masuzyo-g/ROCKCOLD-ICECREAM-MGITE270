# Motion log

**Student:**
**Shop name:**
**Live site:** https://

## Motion sentences

Write one row for every animation. Fill in all six parts:

> When **[trigger]**, the **[element]** changes **[property]** over **[duration and delay]** with **[easing]**, so that **[job]**.

Jobs: feedback, orientation, continuity, status, storytelling, delight.

| # | Req | Trigger | Element | Property | Duration / delay | Easing | Job | Tool |
|---|-----|---------|---------|----------|------------------|--------|-----|------|
| 1 | R1 | hover or focus | menu card | translateY 0 → -6px | 450ms | ease-out | feedback | transition |
| 2 | R2 | | | | | | | |
| 3 | R3 | page load | storefront vinyl | rotate 0 → 360deg | 1.8s loop | linear | delight | SVG / @keyframes |
| 4 | R3 | page load | storefront notes | translate and opacity | 2.7s loop; 0/.9/1.8s delays | ease-out | delight | SVG / @keyframes |
| 5 | R4 | | | | | | | |
| 6 | R5 | | | | | | | |
| 7 | R6 | | | | | | | |
| 8 | R6 | | | | | | | |

Tool = transition, @keyframes, IntersectionObserver, scroll progress, element.animate(), SVG, View Transition.

## Easing choices (R7)

Name three different easing curves you used. For each, say in one sentence why it fits that motion.

1.
2.
3.

## What I saw in the X-ray

Pick one animation and describe what the Motion X-ray or the Chrome Animations panel showed you that you couldn't see at normal speed.

## Checks

- [ ] (R8) Reduced motion emulated in DevTools: what still moves, and what stops?
- [ ] (R8) Pause button stops every infinite loop, and works from the keyboard
- [ ] (R8) Every :hover effect also happens on :focus-visible
- [ ] (R8) Nothing flashes more than 3 times per second
- [ ] (R9) Paint flashing checked: my animations use transform and opacity
- [ ] (R9) No `transition: all` anywhere
- [ ] (R4) With JavaScript disabled, every card is still visible

## Ice cream story motion (R5)

| Trigger | Element | Property | Duration | Easing | Job |
|---|---|---|---|---|---|
| Scroll to vanilla | Vanilla | translateY and opacity | 850ms / 200ms | spring / ease-out | storytelling |
| Scroll to chocolate | Chocolate | scale and opacity | 850ms / 650ms | ease-out | storytelling |
| Scroll to cherry | Cherry | translateY and opacity | 850ms / 200ms | spring / ease-out | storytelling |
| Scroll to music | Notes | translate and opacity | 2.8s loop, staggered | ease-in-out | delight |

## Cold entrance motion (R1/R3)

| Trigger | Element | Property | Duration | Easing | Job |
|---|---|---|---|---|---|
| Hover or keyboard focus | Door leaf | inward perspective transform 0 to -76deg | 450ms | ease-out token | feedback |
| Door open | Snowflakes and notes | translate and opacity | 2.4s loop, staggered | ease-out | delight |
| First opening per page load | Cold gust | translate, scale and opacity | 950ms, once | ease-out | storytelling |

- V7: compact SVG chimney smoke (CSS loop, respects pause and reduced motion); accessible menu category buttons toggle card visibility.

## Add to order (R6)

| Trigger | Element | Property | Duration | Job |
|---|---|---|---|---|
| Add to order | Hearts and snowflakes | transform / opacity | 650ms | delight |
| Add to order | Button | scale | 300ms | feedback |
| Add to order | PNG copy of dessert | transform / opacity | 850ms | feedback |
| Flight finishes | Cart | scale | 330ms | confirmation |

Count and live announcement update immediately; reduced motion and Pause motion skip travel.
