const chart = document.getElementById("course-chart");
const context = chart.getContext("2d");

if (context) {
  const rows = [
    { name: "Математический анализ", credits: [11, 4] },
    { name: "Алгоритмизация и программирование", credits: [6, 7] }
  ];
  const colors = ["#0f2d69", "#8098d1"];

  context.fillStyle = "#f4f6fb";
  context.fillRect(0, 0, chart.width, chart.height);
  context.font = "600 24px system-ui, sans-serif";

  rows.forEach(({ name, credits }, row) => {
    const top = 33 + row * 116;
    context.fillStyle = "#192844";
    context.fillText(name, 25, top);

    credits.forEach((value, year) => {
      const barTop = top + 14 + year * 30;
      const barWidth = value * 45;
      context.fillStyle = colors[year];
      context.fillRect(25, barTop, barWidth, 20);
      context.fillStyle = "#192844";
      context.fillText(value, barWidth + 34, barTop + 17);
    });
  });

  chart.hidden = false;
  document.getElementById("course-chart-legend").hidden = false;
}

const notes = document.getElementById("chart-notes");
const showNotes = document.getElementById("show-chart-notes");

if (typeof notes.showModal === "function") {
  showNotes.addEventListener("click", () => notes.showModal());
  showNotes.hidden = false;
}
