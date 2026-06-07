/* ============================================================================
   The site keeps Greenwich Mean Time (UTC+0) on purpose, all year — because
   that is Sue's standing joke: "baked on Greenwich Mean Time, the only time
   that matters," on the line that runs through her town. It deliberately does
   NOT follow British Summer Time, and says so when the clocks disagree.

   Everything below is read off the real clock and weekday. No backend: the
   only "state" worth knowing is what day it is and whether the oven's on.
   ========================================================================== */

(function () {
  "use strict";

  var DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

  // The shape of a baking day, in minutes past midnight GMT.
  var LIT = 6 * 60 + 10;   // 06:10  she lights the New World
  var COOL = 11 * 60 + 30; // 11:30  out to cool
  var PORCH = 15 * 60;     // 15:00  out to the porch
  var GONE = 18 * 60;      // 18:00  that's it
  var DAY_START = 360;     // 06:00  left end of the day-strip
  var DAY_END = 1080;      // 18:00  right end

  function isBakingDay(d) { return d === 2 || d === 5; } // Tue & Fri only

  // Next Tuesday/Friday. includeToday=false means strictly after today.
  function nextBaking(day, includeToday) {
    for (var i = includeToday ? 0 : 1; i <= 7; i++) {
      var d = (day + i) % 7;
      if (isBakingDay(d)) return { offset: i, day: d };
    }
    return { offset: 1, day: 2 };
  }

  // Is the UK observing British Summer Time right now? (last Sun Mar 01:00 UTC
  // → last Sun Oct 01:00 UTC). Used only to land the joke — Sue ignores it.
  function lastSunday(year, monthIdx) {
    var d = new Date(Date.UTC(year, monthIdx + 1, 0)); // last day of month
    return d.getUTCDate() - d.getUTCDay();
  }
  function ukOnBST(now) {
    var y = now.getUTCFullYear();
    var start = Date.UTC(y, 2, lastSunday(y, 2), 1);  // March
    var end = Date.UTC(y, 9, lastSunday(y, 9), 1);    // October
    var t = now.getTime();
    return t >= start && t < end;
  }

  function two(n) { return (n < 10 ? "0" : "") + n; }

  var els = {
    clock: document.getElementById("clock"),
    foot: document.getElementById("footclock"),
    bst: document.getElementById("bstnote"),
    verdict: document.getElementById("verdict"),
    sub: document.getElementById("verdictsub"),
    marker: document.getElementById("marker"),
    track: document.getElementById("track")
  };

  function build(state, day) {
    var dayName = DAYS[day];
    var nb, before;

    if (state === "COLD") {
      nb = nextBaking(day, false);
      before = DAYS[(nb.day + 6) % 7];
      return {
        line: `Cold oven today. <span class="cold">Next bake: ${DAYS[nb.day]}.</span>`,
        sub: "It's " + dayName + ". She bakes Tuesdays and Fridays only — phone " +
             before + " evening if you want something particular."
      };
    }
    if (state === "BEFORE") {
      return {
        line: `${dayName} — a baking day. <span class="on">She lights it at 06:10.</span>`,
        sub: "Oven's not on yet. Phone after ten-past six, or just before, and catch her with the kettle."
      };
    }
    if (state === "BAKING") {
      return {
        line: `${dayName}. <span class="on">The oven's on.</span> Phone before it's gone.`,
        sub: "Tins are in. She's turning each one a quarter-turn at the eighteen-minute mark, because the top-left catches."
      };
    }
    if (state === "COOLING") {
      return {
        line: `${dayName}. <span class="on">Just out, cooling on the rack.</span>`,
        sub: "Phone now and she'll put your name in the book before it goes to the porch."
      };
    }
    if (state === "PORCH") {
      return {
        line: `${dayName}. <span class="on">It's out on the porch now.</span>`,
        sub: "Under the checked tea towel, behind the milk bottles. Take yours, leave the money in the Quality Street tin."
      };
    }
    // GONE
    nb = nextBaking(day, false);
    return {
      line: `${dayName}, and <span class="cold">today's gone.</span>`,
      sub: "When it's gone, it's gone, love. Next bake: " + DAYS[nb.day] + " — phone " +
           DAYS[(nb.day + 6) % 7] + " evening."
    };
  }

  function stateFor(day, mins) {
    if (!isBakingDay(day)) return "COLD";
    if (mins < LIT) return "BEFORE";
    if (mins < COOL) return "BAKING";
    if (mins < PORCH) return "COOLING";
    if (mins < GONE) return "PORCH";
    return "GONE";
  }

  function tick() {
    var now = new Date();
    var h = now.getUTCHours(), m = now.getUTCMinutes(), s = now.getUTCSeconds();
    var day = now.getUTCDay();
    var mins = h * 60 + m;

    var hhmmss = two(h) + ":" + two(m) + ":" + two(s);
    if (els.clock) { els.clock.textContent = hhmmss; els.clock.setAttribute("datetime", hhmmss + "Z"); }
    if (els.foot) els.foot.textContent = two(h) + ":" + two(m);

    if (els.bst) {
      els.bst.textContent = ukOnBST(now)
        ? "↑ The rest of the country put the clocks forward. Sue didn't — this is real GMT, an hour behind your phone."
        : "Even the clocks agree with her today: this is GMT, plain and simple.";
    }

    var state = stateFor(day, mins);
    var copy = build(state, day, mins);
    if (els.verdict) els.verdict.innerHTML = copy.line;
    if (els.sub) els.sub.textContent = copy.sub;

    // day-strip marker rides to the real time, only on a baking day
    if (els.marker && els.track) {
      if (isBakingDay(day) && mins >= DAY_START && mins <= DAY_END) {
        var frac = (mins - DAY_START) / (DAY_END - DAY_START);
        els.marker.style.left = (frac * 100).toFixed(2) + "%";
        els.marker.hidden = false;
        els.track.classList.remove("is-cold");
      } else {
        els.marker.hidden = true;
        els.track.classList.add("is-cold");
      }
    }
  }

  tick();
  setInterval(tick, 1000);

  /* ---- the six Greenwich pips: play the time signal on request only ------ */
  var pipsBtn = document.getElementById("pips");
  if (pipsBtn && window.AudioContext) {
    pipsBtn.addEventListener("click", function () {
      try {
        var ctx = new AudioContext();
        var gain = ctx.createGain();
        gain.gain.value = 0.0001;
        gain.connect(ctx.destination);
        var t0 = ctx.currentTime + 0.02;
        // five short pips, then one long — the Greenwich Time Signal
        for (var i = 0; i < 6; i++) {
          var osc = ctx.createOscillator();
          var g = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = 1000;
          var start = t0 + i * 0.42;
          var dur = (i === 5) ? 0.45 : 0.1;
          g.gain.setValueAtTime(0.0001, start);
          g.gain.exponentialRampToValueAtTime(0.22, start + 0.008);
          g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
          osc.connect(g); g.connect(ctx.destination);
          osc.start(start); osc.stop(start + dur + 0.02);
        }
        pipsBtn.classList.add("ringing");
        setTimeout(function () { pipsBtn.classList.remove("ringing"); }, 2600);
      } catch (e) { /* audio is a flourish, never load-bearing */ }
    });
  }
})();
