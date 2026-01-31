let svg = document.getElementById("svgCanvas");
let color = document.getElementById("colorPicker");
let undoBtn = document.getElementById("undoBtn");

let drawing = false;
let lastX = 0, lastY = 0;
let currentGroup = null;

svg.onmousedown = (e) => {
  drawing = true;
  lastX = e.offsetX;
  lastY = e.offsetY;

  // new stroke group
  currentGroup = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "g"
  );
  svg.appendChild(currentGroup);
};

svg.onmouseup = () => {
  drawing = false;
  currentGroup = null;
};

svg.onmousemove = (e) => {
  if (!drawing) return;

  let line = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "line"
  );

  line.setAttribute("x1", lastX);
  line.setAttribute("y1", lastY);
  line.setAttribute("x2", e.offsetX);
  line.setAttribute("y2", e.offsetY);
  line.setAttribute("stroke", color.value);
  line.setAttribute("stroke-width", 2);

  currentGroup.appendChild(line);

  lastX = e.offsetX;
  lastY = e.offsetY;
};

// FAST UNDO (one stroke at a time)
undoBtn.onclick = () => {
  if (svg.lastChild) {
    svg.removeChild(svg.lastChild);
  }
};
