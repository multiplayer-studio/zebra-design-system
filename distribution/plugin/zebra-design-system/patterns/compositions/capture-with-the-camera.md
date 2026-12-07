# Capture with the camera

Taking something in through the camera: a photo, a framed shot of a shelf or a label, a scanned value.

## Job

Line the subject up, capture it, and see that it was taken.

**Signals**
- A camera view fills the screen.
- One capture control sits centred at the bottom, larger than any other control.
- A guide, or a short line of guidance, sits over the view.

## Choose this when

- The input is what the camera sees.
- The person's eyes are on the subject, and one hand holds the device.

| Instead, when | Use |
|---|---|

## Regions

| # | Region | Present | Filled by | Rules |
|---|---|---|---|---|
| 1 | Header | always | [capture header](organisms.md#capture-header) | 1.118, 9.71 |
| 2 | Viewfinder | always | [viewfinder](organisms.md#viewfinder) | 1.131, 9.71, 9.72 |
| 3 | Capture controls | always | [capture controls](organisms.md#capture-controls) | 1.131, 5.88 |
| 4 | More controls | when the task has more controls than the capture controls hold | [sheet](organisms.md#sheet) | 1.115 |

## Variations

| When | Then | Rules |
|---|---|---|
| there is one way to capture | zoom and the light control sit either side of the capture control, in one row | |
| there is more than one way to capture | the capture control has a row of its own, above zoom, the modes and the light control | |
| a control is not offered | the others keep their places, and the capture control stays centred | 1.6 |
| the subject has to be lined up | a guide shows over the view, with the guidance at its foot | 9.72 |
| the subject is lined up | the guide, the guidance and the capture control change together to show it, in words as well as colour | 9.72, 6.11 |
| the view can't be used | the guide and the guidance show that it failed, and the guidance says what to change | 9.72, 9.75 |
| a capture is being worked on | the capture control shows progress and can't be pressed | 9.72 |
| it reads a value | what was read shows at the top of the view before it's accepted, with a way to give the value another way | 3.128 |
| more controls are open | they show as tiles in a sheet over the dimmed view, and choosing one closes it | 1.115 |

## Space and emphasis

**Focal:** Viewfinder

The header and the capture controls lie over the view on a see-through background, so the view runs edge to edge behind them (1.131).

| Between | Step |
|---|---|
| the view's edge and the guide | inset |
| the guide and the guidance or reading inside it | inset |
| the view's edge and the guidance, with no guide | inset |
| the capture control and the controls under it | related |
| the controls and the help line | related |
| the capture controls' edge and its content | inset |

## Checks

- Does the camera view fill the screen, with its centre clear? (1.131, 9.71)
- Is there a way to leave, at the top? (1.118)
- Is the capture control centred at the bottom, and the largest target on the screen? (1.131, 6.16)
- Are the frequent controls in the lower part of the screen? (5.88)
- Does the guidance state the condition in words, not by colour alone? (9.72, 6.11)
- Do zoom, the modes and the light control keep their places, whichever are shown? (1.6)
- When it reads a value, is there a light control and a way to type the value instead? (3.128)
