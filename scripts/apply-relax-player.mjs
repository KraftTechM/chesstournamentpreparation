import fs from "node:fs";
import path from "node:path";

const dir = path.resolve("apps/web/src/messages");

function deepMerge(target, source) {
  for (const [k, v] of Object.entries(source)) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      const base =
        target[k] && typeof target[k] === "object" && !Array.isArray(target[k])
          ? target[k]
          : {};
      target[k] = deepMerge(base, v);
    } else {
      target[k] = v;
    }
  }
  return target;
}

const en = {
  relax: {
    board: {
      empty:
        "No game loaded yet. Choose a PGN file, paste a game, or use the sample.",
      parseError:
        "Couldn't read that PGN. Use a standard single-game PGN with moves.",
      moveLabel: "Move {current} / {total}",
      start: "Start",
      prev: "Prev",
      play: "Play",
      pause: "Pause",
      next: "Next",
      end: "End",
      speedLabel: "Speed",
      speedSeconds: "{n}s / move",
      white: "White",
      black: "Black",
      event: "Event",
      date: "Date",
      result: "Result",
      sleepLabel: "Sleep timer",
      sleepOff: "Off",
      sleepMinutes: "{n} min",
      sleepRemaining: "Sleep timer: {time}",
      sleepDone: "Sleep timer finished. Replay paused.",
      hint: "Dim colors, no eval bar, no engine, no clock pressure. Step slowly or let it play at a calm tempo.",
    },
  },
};

const uk = {
  relax: {
    board: {
      empty:
        "Партію ще не завантажено. Обери PGN-файл, встав партію або скористайся прикладом.",
      parseError:
        "Не вдалося прочитати цей PGN. Використай стандартний PGN однієї партії з ходами.",
      moveLabel: "Хід {current} / {total}",
      start: "На початок",
      prev: "Назад",
      play: "Грати",
      pause: "Пауза",
      next: "Далі",
      end: "У кінець",
      speedLabel: "Швидкість",
      speedSeconds: "{n} с / хід",
      white: "Білі",
      black: "Чорні",
      event: "Турнір",
      date: "Дата",
      result: "Результат",
      sleepLabel: "Таймер сну",
      sleepOff: "Вимк.",
      sleepMinutes: "{n} хв",
      sleepRemaining: "Таймер сну: {time}",
      sleepDone: "Таймер сну завершився. Перегляд призупинено.",
      hint: "Приглушені кольори, без оцінки, без рушія, без тиску годинника. Крокуй повільно або дай партії грати у спокійному темпі.",
    },
  },
};

for (const [file, add] of [
  ["en.json", en],
  ["uk.json", uk],
]) {
  const p = path.join(dir, file);
  const cur = JSON.parse(fs.readFileSync(p, "utf8"));
  fs.writeFileSync(p, JSON.stringify(deepMerge(cur, add), null, 2) + "\n");
  console.log("updated", p);
}
