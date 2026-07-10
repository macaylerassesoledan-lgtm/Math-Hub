// ==========================================
// SCIENTIFIC CALCULATOR ENGINE
// ==========================================
let screen = document.getElementById('calc-screen');

function appendValue(val) {
    if (screen) screen.value += val;
}

function clearScreen() {
    if (screen) screen.value = '';
}

function calculateResult() {
    if (!screen) return;
    try {
        let expression = screen.value;
        expression = expression.replace(/%/g, '/100');
        let res = eval(expression);
        screen.value = res;
    } catch (err) {
        screen.value = 'Error';
    }
}

function calcSpec(type) {
    if (!screen) return;
    try {
        let val = parseFloat(screen.value);
        if (isNaN(val)) return;
        if (type === 'sqrt') screen.value = Math.sqrt(val);
        if (type === 'sq') screen.value = Math.pow(val, 2);
    } catch (e) {
        screen.value = 'Error';
    }
}

// ==========================================
// DIAMETER PAGE LOGIC
// ==========================================
function getDiameter() {
    let r = parseFloat(document.getElementById("radiusInput").value);
    if(isNaN(r)) return;
    document.getElementById("diameterDemo").innerHTML = "Diameter (d): " + (2 * r);
    document.getElementById("circDemo").innerHTML = "Circumference (c): " + (2 * Math.PI * r).toFixed(2);
}

// ==========================================
// AREA PAGE LOGIC
// ==========================================
function getCircleArea() {
    let r = parseFloat(document.getElementById("circleRadiusInput").value);
    if(isNaN(r)) return;
    document.getElementById("circleAreaDemo").innerHTML = "Area: " + (Math.PI * Math.pow(r, 2)).toFixed(2);
}

function getRectangleArea() {
    let l = parseFloat(document.getElementById("lengthInput").value);
    let w = parseFloat(document.getElementById("widthInput").value);
    if(isNaN(l) || isNaN(w)) return;
    document.getElementById("rectDemo").innerHTML = "Area: " + (l * w);
}

function getTriangleArea() {
    let b = parseFloat(document.getElementById("triBaseInput").value);
    let h = parseFloat(document.getElementById("triHeightInput").value);
    if(isNaN(b) || isNaN(h)) return;
    document.getElementById("triDemo").innerHTML = "Area: " + (0.5 * b * h);
}

function getParallelogramArea() {
    let b = parseFloat(document.getElementById("paraBaseInput").value);
    let h = parseFloat(document.getElementById("paraHeightInput").value);
    if(isNaN(b) || isNaN(h)) return;
    document.getElementById("paraDemo").innerHTML = "Area: " + (b * h);
}

// Fixed function target parameter mapping from original requirement
function getTrapezoidArea() {
    let a = parseFloat(document.getElementById("trapAInput").value);
    let b = parseFloat(document.getElementById("trapBInput").value);
    let h = parseFloat(document.getElementById("trapHeightInput").value);
    if(isNaN(a) || isNaN(b) || isNaN(h)) return;
    document.getElementById("trapDemo").innerHTML = "Area: " + (0.5 * (a + b) * h);
}

function getSquareArea() {
    let s = parseFloat(document.getElementById("sqSideInput").value);
    if(isNaN(s)) return;
    document.getElementById("sqAreaDemo").innerHTML = "Area: " + (s * s);
}

// ==========================================
// VOLUME PAGE LOGIC
// ==========================================
function getCubeVol() {
    let s = parseFloat(document.getElementById("cubeSide").value);
    if(isNaN(s)) return;
    document.getElementById("cubeRes").innerHTML = "Volume: " + Math.pow(s, 3);
}

function getCylinderVol() {
    let r = parseFloat(document.getElementById("cylRad").value);
    let h = parseFloat(document.getElementById("cylHeight").value);
    if(isNaN(r) || isNaN(h)) return;
    document.getElementById("cylRes").innerHTML = "Volume: " + (Math.PI * Math.pow(r, 2) * h).toFixed(2);
}

function getConeVol() {
    let r = parseFloat(document.getElementById("coneRad").value);
    let h = parseFloat(document.getElementById("coneHeight").value);
    if(isNaN(r) || isNaN(h)) return;
    document.getElementById("coneRes").innerHTML = "Volume: " + ((1/3) * Math.PI * Math.pow(r, 2) * h).toFixed(2);
}

function getSphereVol() {
    let r = parseFloat(document.getElementById("sphereRad").value);
    if(isNaN(r)) return;
    document.getElementById("sphereRes").innerHTML = "Volume: " + ((4/3) * Math.PI * Math.pow(r, 3)).toFixed(2);
}

function getRectPrismVol() {
    let l = parseFloat(document.getElementById("prismL").value);
    let w = parseFloat(document.getElementById("prismW").value);
    let h = parseFloat(document.getElementById("prismH").value);
    if(isNaN(l) || isNaN(w) || isNaN(h)) return;
    document.getElementById("prismRes").innerHTML = "Volume: " + (l * w * h);
}

// ==========================================
// PERIMETER PAGE LOGIC
// ==========================================
function getRectPerim() {
    let l = parseFloat(document.getElementById("pRectL").value);
    let w = parseFloat(document.getElementById("pRectW").value);
    if(isNaN(l) || isNaN(w)) return;
    document.getElementById("pRectRes").innerHTML = "Perimeter: " + (2 * (l + w));
}

function getSquarePerim() {
    let s = parseFloat(document.getElementById("pSqS").value);
    if(isNaN(s)) return;
    document.getElementById("pSqRes").innerHTML = "Perimeter: " + (4 * s);
}

function getTrianglePerim() {
    let a = parseFloat(document.getElementById("pTriA").value);
    let b = parseFloat(document.getElementById("pTriB").value);
    let c = parseFloat(document.getElementById("pTriC").value);
    if(isNaN(a) || isNaN(b) || isNaN(c)) return;
    document.getElementById("pTriRes").innerHTML = "Perimeter: " + (a + b + c);
}

function getCircleCircumference() {
    let r = parseFloat(document.getElementById("pCircR").value);
    if(isNaN(r)) return;
    document.getElementById("pCircRes").innerHTML = "Circumference: " + (2 * Math.PI * r).toFixed(2);
}

function getParaPerim() {
    let a = parseFloat(document.getElementById("pParaA").value);
    let b = parseFloat(document.getElementById("pParaB").value);
    if(isNaN(a) || isNaN(b)) return;
    document.getElementById("pParaRes").innerHTML = "Perimeter: " + (2 * (a + b));
}