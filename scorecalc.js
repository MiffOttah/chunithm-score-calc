"use strict";

function scoreToLetter(score) {
  if (score >= 1009000) return "SSS+";
  if (score >= 1007500) return "SSS";
  if (score >= 1005000) return "SS+";
  if (score >= 1000000) return "SS";
  if (score >= 990000) return "S+";
  if (score >= 975000) return "S";
  if (score >= 950000) return "AAA";
  if (score >= 925000) return "AA";
  if (score >= 900000) return "A";
  if (score >= 800000) return "BBB";
  if (score >= 700000) return "BB";
  if (score >= 600000) return "B";
  if (score >= 500000) return "C";
  return "D";
}

function formatNumber(n) {
  if (typeof n.toLocaleString !== "function") {
    return n.toFixed(0);
  } else {
    return Math.round(n).toLocaleString();
  }
}

function recalc() {
  const jc = +document.getElementById("jc-count").value;
  const justice = +document.getElementById("justice-count").value;
  const attack = +document.getElementById("attack-count").value;
  const miss = +document.getElementById("miss-count").value;

  const totalNoteCount = jc + justice + attack + miss;
  document.getElementById("total-count").value = totalNoteCount;

  const justiceEach = totalNoteCount > 0 ? 1000000 / totalNoteCount : 0;
  document.getElementById("justice-each").value = formatNumber(justiceEach);
  document.getElementById("jc-each").value = formatNumber(justiceEach * 1.01);
  document.getElementById("attack-each").value = formatNumber(justiceEach * 0.5);

  const justiceScore = justiceEach * justice;
  const jcScore = justiceEach * jc * 1.01;
  const attackScore = justiceEach * attack * 0.5;

  document.getElementById("justice-score").value = formatNumber(justiceScore);
  document.getElementById("jc-score").value = formatNumber(jcScore);
  document.getElementById("attack-score").value = formatNumber(attackScore);

  const totalScore = jcScore + justiceScore + attackScore;
  document.getElementById("total-score").value = formatNumber(totalScore);
  document.getElementById("letter").value = scoreToLetter(totalScore);
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");

  form.addEventListener("submit", e => {
    recalc();
    e.preventDefault();
    return false;
  });
  form.addEventListener("change", () => recalc(), true);

  recalc();
});
