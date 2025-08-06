function updateClocks() {
  const now = new Date();

  document.getElementById("time-india").innerText = now.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata"
  });

  document.getElementById("time-usa").innerText = now.toLocaleTimeString("en-US", {
    timeZone: "America/New_York"
  });

  document.getElementById("time-uk").innerText = now.toLocaleTimeString("en-GB", {
    timeZone: "Europe/London"
  });

  document.getElementById("time-japan").innerText = now.toLocaleTimeString("ja-JP", {
    timeZone: "Asia/Tokyo"
  });

  checkAlarm(now);
}

setInterval(updateClocks, 1000);
updateClocks(); // initial call

let alarmTime = null;

function setAlarm() {
  const input = document.getElementById("alarm-time").value;
  if (input === "") {
    alert("Please enter a valid time!");
    return;
  }

  alarmTime = input;
  document.getElementById("alarm-status").innerText = `Alarm set for ${alarmTime}`;
}

function checkAlarm(now) {
  if (!alarmTime) return;

  const current = now.toTimeString().slice(0, 5);
  if (current === alarmTime) {
    playAlarm();
    alarmTime = null; // disable after ringing
    document.getElementById("alarm-status").innerText = "Alarm ringing!";
  }
}

function playAlarm() {
  const audio = document.getElementById("alarm-audio");
  audio.play();
}
