# Digital Clock

A JavaScript clock that shows local time in 12-hour format with seconds, AM/PM and the current date.

![Digital clock showing the local date and time](preview.jpg)

## Run locally

```bash
git clone https://github.com/pawan-kr-pandit/Digital-clock.git
cd Digital-clock
```

Open [index.html](index.html) in a browser from the downloaded folder. No build step is required.

## How it works

`updateClock()` reads the device clock with `new Date()` and updates the display every second. The time follows the device settings.

See [script.js](script.js) for the logic and [style.css](style.css) for the layout.

## Try it

Compare the display with the device clock. Watch the seconds roll from 59 to 00 and check that the minutes advance.

[License](LICENSE)
