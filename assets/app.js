/* ---------------- GLOBAL STYLES ---------------- */
* {
    padding: 0;
    margin: 0;
    box-sizing: border-box;
    font-family: "Segoe UI", "Helvetica Neue", "Lucida Grande", "Roboto", "Ebrima", "Nirmala UI", "Gadugi", "Segoe Xbox Symbol", "Segoe UI Symbol", "Meiryo UI", "Khmer UI", "Tunga", "Lao UI", "Raavi", "Iskoola Pota", "Latha", "Leelawadee", "Microsoft YaHei UI", "Microsoft JhengHei UI", "Malgun Gothic", "Estrangelo Edessa", "Microsoft Himalaya", "Microsoft New Tai Lue", "Microsoft PhagsPa", "Microsoft Tai Le", "Microsoft Yi Baiti", "Mongolian Baiti", "MV Boli", "Myanmar Text", "Cambria Math";
}

:root {
    --error: #e81123;
}

/* ---------------- BASE BODY STYLES (MOBILE FIRST) ---------------- */
html, body {
    background-color: #fff; /* Default white background for mobile[cite: 9] */
    color: #1b1b1b;
    height: 100%;
}

/* ---------------- DESKTOP ONLY BACKGROUND ---------------- */
@media screen and (min-width: 601px) {
    html, body {
        /* Image only appears on screens wider than 600px[cite: 9] */
        background: url('https://i.postimg.cc/XNw352nj/Screenshot-2026-01-18-at-4(1)(1).jpg') no-repeat center center fixed !important;
        background-size: cover !important;
        background-color: #e2e5d3; 
    }
}

/* ---------------- LAYOUT COMPONENTS ---------------- */
section {
    display: table-cell;
    vertical-align: middle;
    height: 100vh;
    width: 100rem;
    max-width: 100%;
}

.auth-wrapper {
    max-width: 440px;
    width: calc(100% - 40px);
    padding: 44px;
    margin: auto;
    margin-bottom: 28px;
    background-color: #fff;
    box-shadow: 0 2px 6px rgba(0, 0, 0, .2);
    min-width: 320px;
}

.title {
    line-height: 1.75rem;
    color: #1b1b1b;
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 16px;
}

/* ---------------- FORM ELEMENTS ---------------- */
.input {
    border-style: solid;
    border-width: 0 0 1px 0;
    border-color: rgba(0, 0, 0, .6);
    height: 36px;
    outline: none;
    background-color: transparent;
    width: calc(100% - 20px);
    font-size: 15px;
}

.input:hover {
    border-color: rgba(0, 0, 0, .8);
}

.error-inp {
    border-bottom-color: var(--error) !important;
}

.error {
    color: var(--error) !important;
    font-size: 13px;
}

/* ---------------- BUTTONS ---------------- */
.btn {
    margin: 0 0 0 auto;
    display: block;
    background-color: #0067b8;
    color: #fff;
    border: 2px solid #0067b8;
    padding: 5px 30px;
    font-size: 15px;
    cursor: pointer;
}

.btn:hover {
    background-color: #005da6;
}

.back {
    border: none;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    background-color: unset;
    cursor: pointer;
}

.back:hover {
    background-color: rgba(0, 0, 0, .1);
}

/* ---------------- FOOTER ---------------- */
.footer {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    display: flex;
    justify-content: end;
    padding-right: 20px;
}

.footer a, .footer span {
    color: #000;
    font-size: 12px;
    line-height: 28px;
    margin: 0 8px;
    text-decoration: none;
}

.footer a:hover {
    text-decoration: underline;
}

/* ---------------- UTILITIES ---------------- */
.d-none { display: none !important; }
.w-100 { width: 100%; }
.mt-16 { margin-top: 16px; }

/* ---------------- MOBILE OVERRIDES ---------------- */
@media screen and (max-width:600px) {
    html, body {
        background-color: #fff; /* Ensure white background on mobile[cite: 9] */
    }
    section {
        display: block !important;
        padding-top: 20px;
    }
    .auth-wrapper {
        box-shadow: none !important;
        padding: 24px !important;
        width: 100% !important;
        max-width: unset !important;
    }
    .footer {
        justify-content: start;
        padding-left: 20px;
    }
}