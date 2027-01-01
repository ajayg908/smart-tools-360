// ============================================
// SMART TOOLS 360 - COMPLETE JAVASCRIPT
// ============================================

// ============================================
// 1. HOME NAVIGATION WITH REFRESH MEMORY
// ============================================

let currentTab = "home";

const validTabs = [
    "home", "pdf", "photo", "passport", "qr",
    "gps", "calculators", "text", "poster", "ai", "about"
];

function showTab(tab, updateURL = true) {

    if (!validTabs.includes(tab)) {
        tab = "home";
    }

    const header = document.querySelector(".header");
    const hero = document.querySelector(".hero");
    const home = document.querySelector(".container");
    const footer = document.querySelector("footer");
    const backButton = document.getElementById("backButton");

    const sections = {
        pdf: document.getElementById("pdf-tools"),
        photo: document.getElementById("photo-tools"),
        passport: document.getElementById("passport-tools"),
        qr: document.getElementById("qr-tools"),
        gps: document.getElementById("gps-tools"),
        calculators: document.getElementById("calculators"),
        text: document.getElementById("text-tools"),
        poster: document.getElementById("poster-tools"),
        ai: document.getElementById("ai-tools"),
        about: document.getElementById("about")
    };

    Object.values(sections).forEach(section => {
        if (section) section.style.display = "none";
    });

    if (tab === "home") {

        if (header) header.style.display = "flex";
        if (hero) hero.style.display = "block";
        if (home) home.style.display = "block";
        if (footer) footer.style.display = "block";
        if (backButton) backButton.style.display = "none";

    } else {

        if (header) header.style.display = "flex";
        if (hero) hero.style.display = "none";
        if (home) home.style.display = "none";
        if (footer) footer.style.display = "none";
        if (backButton) backButton.style.display = "inline-flex";

        if (sections[tab]) {
            sections[tab].style.display = "block";
        }
    }

    if (currentTab === "gps" && tab !== "gps") {
        stopGPSCamera();
    }

    currentTab = tab;

    // Save current page in URL
    if (updateURL) {
        history.replaceState(null, "", "#" + tab);
    }

    window.scrollTo(0, 0);
}


// ============================================
// 2. SEARCH TOOLS AND PAGE RESTORE
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    const searchBox = document.querySelector(".hero input");

    if (searchBox) {
        searchBox.addEventListener("input", function () {

            const searchText = searchBox.value.toLowerCase().trim();

            document.querySelectorAll(".tools-grid .tool-card").forEach(card => {

                card.style.display = card.innerText.toLowerCase().includes(searchText)
                    ? ""
                    : "none";

            });
        });
    }

    // Restore last opened page after refresh
    let savedTab = window.location.hash.replace("#", "").toLowerCase();

    if (!validTabs.includes(savedTab)) {
        savedTab = "home";
    }

    showTab(savedTab, false);

    updateTextStats();
});


// ============================================
// 3. CALCULATORS
// ============================================

function calculateAge() {

    const dob = document.getElementById("dob").value;
    const result = document.getElementById("ageResult");

    if (!dob) {
        result.innerText = "कृपया जन्म तिथि चुनें।";
        return;
    }

    const birth = new Date(dob);
    const today = new Date();

    if (birth > today) {
        result.innerText = "जन्म तिथि भविष्य की नहीं हो सकती।";
        return;
    }

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerText = `${years} वर्ष ${months} महीने ${days} दिन`;
}


function calculatePercentage() {

    const obtained = Number(document.getElementById("obtained").value);
    const total = Number(document.getElementById("total").value);
    const result = document.getElementById("percentageResult");

    if (!total || total < 0 || obtained < 0 || obtained > total) {
        result.innerText = "कृपया सही अंक भरें।";
        return;
    }

    result.innerText = "Percentage: " + ((obtained / total) * 100).toFixed(2) + "%";
}


function calculateGST() {

    const amount = Number(document.getElementById("amount").value);
    const rate = Number(document.getElementById("gstRate").value);
    const result = document.getElementById("gstResult");

    if (amount <= 0) {
        result.innerText = "कृपया सही राशि भरें।";
        return;
    }

    const gst = amount * rate / 100;

    result.innerText =
        `GST: ₹${gst.toFixed(2)} | कुल राशि: ₹${(amount + gst).toFixed(2)}`;
}


function calculateEMI() {

    const principal = Number(document.getElementById("loan").value);
    const annualRate = Number(document.getElementById("interest").value);
    const years = Number(document.getElementById("years").value);
    const result = document.getElementById("emiResult");

    if (principal <= 0 || annualRate < 0 || years <= 0) {
        result.innerText = "कृपया सही जानकारी भरें।";
        return;
    }

    const months = years * 12;
    const rate = annualRate / 12 / 100;

    let emi;

    if (rate === 0) {
        emi = principal / months;
    } else {
        emi = principal * rate * Math.pow(1 + rate, months) /
            (Math.pow(1 + rate, months) - 1);
    }

    result.innerText =
        `मासिक EMI: ₹${emi.toFixed(2)} | कुल भुगतान: ₹${(emi * months).toFixed(2)}`;
}


// ============================================
// 4. PDF TOOLS
// ============================================

if (typeof pdfjsLib !== "undefined") {

    pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

}


function downloadPDF(bytes, filename) {

    const blob = new Blob([bytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);
}


async function mergePDF() {

    const files = document.getElementById("mergeFiles").files;
    const result = document.getElementById("mergeResult");

    if (!files.length) {
        result.innerText = "PDF फाइल चुनें।";
        return;
    }

    try {

        result.innerText = "PDF जोड़ी जा रही हैं...";

        const merged = await PDFLib.PDFDocument.create();

        for (const file of files) {

            const bytes = await file.arrayBuffer();
            const pdf = await PDFLib.PDFDocument.load(bytes);
            const pages = await merged.copyPages(pdf, pdf.getPageIndices());

            pages.forEach(page => merged.addPage(page));
        }

        downloadPDF(await merged.save(), "merged.pdf");

        result.innerText = "PDF सफलतापूर्वक Merge हो गई।";

    } catch (error) {

        result.innerText = "PDF Merge नहीं हो सकी।";
        console.error(error);

    }
}


async function splitPDF() {

    const file = document.getElementById("splitFile").files[0];
    const pageNumber = Number(document.getElementById("splitPage").value);
    const result = document.getElementById("splitResult");

    if (!file || pageNumber < 1) {
        result.innerText = "PDF और सही पेज नंबर चुनें।";
        return;
    }

    try {

        const source = await PDFLib.PDFDocument.load(await file.arrayBuffer());
        const total = source.getPageCount();

        if (pageNumber > total) {
            result.innerText = `इस PDF में केवल ${total} पेज हैं।`;
            return;
        }

        const output = await PDFLib.PDFDocument.create();

        const [page] = await output.copyPages(source, [pageNumber - 1]);

        output.addPage(page);

        downloadPDF(await output.save(), "split-page.pdf");

        result.innerText = "पेज सफलतापूर्वक अलग हो गया।";

    } catch (error) {

        result.innerText = "PDF Split नहीं हो सकी।";
        console.error(error);

    }
}


async function compressPDF() {

    const file = document.getElementById("compressFile").files[0];
    const result = document.getElementById("compressResult");

    if (!file) {
        result.innerText = "PDF फाइल चुनें।";
        return;
    }

    try {

        result.innerText = "PDF Optimize हो रही है...";

        const pdf = await PDFLib.PDFDocument.load(await file.arrayBuffer());

        const bytes = await pdf.save({ useObjectStreams: true });

        downloadPDF(bytes, "optimized.pdf");

        result.innerText =
            `Optimize पूरी हुई। मूल आकार: ${(file.size / 1024).toFixed(1)} KB`;

    } catch (error) {

        result.innerText = "PDF Optimize नहीं हो सकी।";
        console.error(error);

    }
}


async function pdfToImage() {

    const file = document.getElementById("pdfImageFile").files[0];
    const result = document.getElementById("pdfImageResult");

    if (!file) {
        result.innerText = "PDF फाइल चुनें।";
        return;
    }

    try {

        const pdf = await pdfjsLib.getDocument({
            data: await file.arrayBuffer()
        }).promise;

        for (let i = 1; i <= pdf.numPages; i++) {

            const page = await pdf.getPage(i);
            const viewport = page.getViewport({ scale: 2 });

            const canvas = document.createElement("canvas");
            const context = canvas.getContext("2d");

            canvas.width = viewport.width;
            canvas.height = viewport.height;

            await page.render({
                canvasContext: context,
                viewport
            }).promise;

            const link = document.createElement("a");

            link.href = canvas.toDataURL("image/png");
            link.download = `page-${i}.png`;
            link.click();

        }

        result.innerText = "PDF के पेज इमेज में बदल गए।";

    } catch (error) {

        result.innerText = "PDF Convert नहीं हो सकी।";
        console.error(error);

    }
}


async function imageToPDF() {

    const files = document.getElementById("imageFiles").files;
    const result = document.getElementById("imagePDFResult");

    if (!files.length) {
        result.innerText = "इमेज चुनें।";
        return;
    }

    try {

        const pdf = await PDFLib.PDFDocument.create();

        for (const file of files) {

            const bytes = await file.arrayBuffer();
            let image;

            if (file.type === "image/png") {
                image = await pdf.embedPng(bytes);
            } else {
                image = await pdf.embedJpg(bytes);
            }

            const page = pdf.addPage([image.width, image.height]);

            page.drawImage(image, {
                x: 0,
                y: 0,
                width: image.width,
                height: image.height
            });

        }

        downloadPDF(await pdf.save(), "images-to-pdf.pdf");

        result.innerText = "PDF बन गई।";

    } catch (error) {

        result.innerText = "इमेज से PDF नहीं बन सकी।";
        console.error(error);

    }
}


// ============================================
// 5. PHOTO TOOLS
// ============================================

function loadImage(file) {

    return new Promise((resolve, reject) => {

        const image = new Image();
        const url = URL.createObjectURL(file);

        image.onload = () => {
            URL.revokeObjectURL(url);
            resolve(image);
        };

        image.onerror = reject;
        image.src = url;

    });

}


function downloadImageBlob(blob, filename) {

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);

}


async function compressPhoto() {

    const file = document.getElementById("compressImage").files[0];

    if (!file) {
        alert("इमेज चुनें।");
        return;
    }

    const image = await loadImage(file);
    const canvas = document.createElement("canvas");

    canvas.width = image.width;
    canvas.height = image.height;

    canvas.getContext("2d").drawImage(image, 0, 0);

    canvas.toBlob(blob => {
        downloadImageBlob(blob, "compressed-photo.jpg");
    }, "image/jpeg", 0.65);

}


async function resizePhoto() {

    const file = document.getElementById("resizeImage").files[0];
    const width = Number(document.getElementById("resizeWidth").value);
    const height = Number(document.getElementById("resizeHeight").value);

    if (!file || width <= 0 || height <= 0) {
        alert("इमेज और सही Width/Height भरें।");
        return;
    }

    const image = await loadImage(file);
    const canvas = document.createElement("canvas");

    canvas.width = width;
    canvas.height = height;

    canvas.getContext("2d").drawImage(image, 0, 0, width, height);

    canvas.toBlob(blob => {
        downloadImageBlob(blob, "resized-photo.jpg");
    }, "image/jpeg", 0.92);

}


// Cropper

let cropper = null;

const cropInput = document.getElementById("cropImage");

if (cropInput) {

    cropInput.addEventListener("change", async function () {

        const file = this.files[0];
        const preview = document.getElementById("cropPreview");

        if (!file) return;

        const url = URL.createObjectURL(file);

        preview.src = url;
        preview.style.display = "block";

        preview.onload = function () {

            if (cropper) cropper.destroy();

            if (typeof Cropper !== "undefined") {

                cropper = new Cropper(preview, {
                    viewMode: 1,
                    autoCropArea: 1
                });

            }

            URL.revokeObjectURL(url);

        };

    });

}


function cropPhoto() {

    if (!cropper) {
        alert("पहले फोटो चुनें।");
        return;
    }

    const ratio = Number(document.getElementById("cropRatio").value);

    cropper.setAspectRatio(ratio || NaN);

    const canvas = cropper.getCroppedCanvas();

    canvas.toBlob(blob => {
        downloadImageBlob(blob, "cropped-photo.jpg");
    }, "image/jpeg", 0.95);

}


async function convertImage() {

    const file = document.getElementById("convertImage").files[0];
    const format = document.getElementById("convertFormat").value;

    if (!file) {
        alert("इमेज चुनें।");
        return;
    }

    const image = await loadImage(file);
    const canvas = document.createElement("canvas");

    canvas.width = image.width;
    canvas.height = image.height;

    canvas.getContext("2d").drawImage(image, 0, 0);

    canvas.toBlob(blob => {
        downloadImageBlob(blob, "converted-image." + format.split("/")[1]);
    }, format, 0.92);

}


// ============================================
// 6. PASSPORT PHOTO MAKER
// ============================================

async function makePassportPhoto() {

    const file = document.getElementById("passportImage").files[0];
    const status = document.getElementById("passportStatus");

    if (!file) {
        status.innerText = "पहले फोटो चुनें।";
        return;
    }

    try {

        const image = await loadImage(file);

        const size = document.getElementById("passportSize").value;
        const background = document.getElementById("passportBg").value;
        const sheet = document.getElementById("passportSheet").value;

        let width = 413;
        let height = 531;

        if (size === "2x2") {
            width = 600;
            height = 600;
        } else if (size === "3x4") {
            width = 354;
            height = 472;
        } else if (size === "4x6") {
            width = 472;
            height = 709;
        }

        const canvas = document.createElement("canvas");

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");

        ctx.fillStyle = background;
        ctx.fillRect(0, 0, width, height);

        const scale = Math.max(width / image.width, height / image.height);

        const w = image.width * scale;
        const h = image.height * scale;

        ctx.drawImage(
            image,
            (width - w) / 2,
            (height - h) / 2,
            w,
            h
        );

        if (sheet === "single") {

            canvas.toBlob(blob => {
                downloadImageBlob(blob, "passport-photo.jpg");
            }, "image/jpeg", 0.95);

        } else {

            const sheetCanvas = document.createElement("canvas");

            const cols = sheet === "4x6" ? 2 : 3;
            const rows = sheet === "4x6" ? 2 : 4;
            const gap = 15;

            sheetCanvas.width = cols * (width + gap) + gap;
            sheetCanvas.height = rows * (height + gap) + gap;

            const sctx = sheetCanvas.getContext("2d");

            sctx.fillStyle = "#ffffff";
            sctx.fillRect(0, 0, sheetCanvas.width, sheetCanvas.height);

            for (let r = 0; r < rows; r++) {

                for (let c = 0; c < cols; c++) {

                    sctx.drawImage(
                        canvas,
                        gap + c * (width + gap),
                        gap + r * (height + gap)
                    );

                }

            }

            sheetCanvas.toBlob(blob => {
                downloadImageBlob(blob, "passport-photo-sheet.jpg");
            }, "image/jpeg", 0.95);

        }

        status.innerText = "पासपोर्ट फोटो तैयार है।";

    } catch (error) {

        status.innerText = "फोटो तैयार नहीं हो सकी।";
        console.error(error);

    }

}


// ============================================
// 7. QR CODE GENERATOR AND SCANNER
// ============================================

function generateQR() {

    const text = document.getElementById("qrText").value.trim();
    const result = document.getElementById("qrResult");

    if (!text) {
        result.innerText = "कृपया टेक्स्ट लिखें।";
        return;
    }

    result.innerHTML = "";

    if (typeof QRCode === "undefined") {
        result.innerText = "QR Library लोड नहीं हुई।";
        return;
    }

    new QRCode(result, {
        text,
        width: 220,
        height: 220,
        correctLevel: QRCode.CorrectLevel.H
    });

}


function downloadQR() {

    const result = document.getElementById("qrResult");

    const canvas = result.querySelector("canvas");
    const img = result.querySelector("img");

    if (canvas) {

        const link = document.createElement("a");

        link.download = "qrcode.png";
        link.href = canvas.toDataURL("image/png");
        link.click();

    } else if (img) {

        const link = document.createElement("a");

        link.download = "qrcode.png";
        link.href = img.src;
        link.click();

    } else {

        alert("पहले QR Code बनाएं।");

    }

}


let qrScanner = null;


async function startQRScanner() {

    const output = document.getElementById("qrScanResult");

    try {

        if (typeof Html5Qrcode === "undefined") {
            output.innerText = "QR Scanner Library उपलब्ध नहीं है।";
            return;
        }

        if (!qrScanner) {
            qrScanner = new Html5Qrcode("qr-reader");
        }

        await qrScanner.start(
            { facingMode: "environment" },
            { fps: 10, qrbox: 220 },

            decodedText => {

                output.innerText = "QR Result: " + decodedText;
                stopQRScanner();

            },

            () => {}
        );

    } catch (error) {

        output.innerText = "कैमरा शुरू नहीं हो सका। अनुमति दें।";
        console.error(error);

    }

}


async function stopQRScanner() {

    if (qrScanner && qrScanner.isScanning) {
        await qrScanner.stop();
    }

}


// ============================================
// 8. TEXT TOOLS
// ============================================

function updateTextStats() {

    const input = document.getElementById("textInput");
    const stats = document.getElementById("textStats");

    if (!input || !stats) return;

    const text = input.value;

    stats.innerText =
        `Characters: ${text.length} | Words: ${text.trim() ? text.trim().split(/\s+/).length : 0}`;

}


const textInputElement = document.getElementById("textInput");

if (textInputElement) {
    textInputElement.addEventListener("input", updateTextStats);
}


function convertUppercase() {

    const input = document.getElementById("textInput");

    input.value = input.value.toUpperCase();

    updateTextStats();

}


function convertLowercase() {

    const input = document.getElementById("textInput");

    input.value = input.value.toLowerCase();

    updateTextStats();

}


function removeExtraSpaces() {

    const input = document.getElementById("textInput");

    input.value = input.value.replace(/\s+/g, " ").trim();

    updateTextStats();

}


function clearText() {

    document.getElementById("textInput").value = "";

    updateTextStats();

}


function escapeHTML(text) {

    return text.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);

}


function downloadTextPDF() {

    const text = document.getElementById("textInput").value;

    if (!text.trim()) {
        alert("पहले टेक्स्ट लिखें।");
        return;
    }

    const win = window.open("", "_blank");

    if (!win) {
        alert("PDF बनाने के लिए Pop-up अनुमति दें।");
        return;
    }

    win.document.write(`
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Smart Tools 360 Text PDF</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 30px; }
                pre { white-space: pre-wrap; font-size: 15px; }
            </style>
        </head>
        <body>
            <pre>${escapeHTML(text)}</pre>
            <script>window.onload = function(){ window.print(); }<\/script>
        </body>
        </html>
    `);

    win.document.close();

}


// ============================================
// 9. POSTER MAKER
// ============================================

async function createPoster() {

    const canvas = document.getElementById("posterCanvas");
    const ctx = canvas.getContext("2d");

    const title = document.getElementById("posterTitle").value;
    const message = document.getElementById("posterMessage").value;
    const name = document.getElementById("posterName").value;
    const background = document.getElementById("posterBackground").value;
    const size = document.getElementById("posterSize").value;
    const file = document.getElementById("posterImage").files[0];

    if (size === "story") {
        canvas.width = 1080;
        canvas.height = 1920;
    } else if (size === "landscape") {
        canvas.width = 1200;
        canvas.height = 675;
    } else if (size === "portrait") {
        canvas.width = 1080;
        canvas.height = 1350;
    } else {
        canvas.width = 1080;
        canvas.height = 1080;
    }

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (file) {

        const image = await loadImage(file);

        drawImageCover(
            ctx,
            image,
            0,
            0,
            canvas.width,
            canvas.height * 0.55
        );

    }

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "bold 65px Arial";

    wrapCanvasText(
        ctx,
        title,
        canvas.width / 2,
        canvas.height * 0.68,
        canvas.width * 0.85,
        85
    );

    ctx.font = "35px Arial";

    wrapCanvasText(
        ctx,
        message,
        canvas.width / 2,
        canvas.height * 0.80,
        canvas.width * 0.85,
        55
    );

    ctx.font = "bold 30px Arial";

    ctx.fillText(name, canvas.width / 2, canvas.height * 0.95);

    document.getElementById("posterStatus").innerText = "पोस्टर तैयार है।";

}


function drawImageCover(ctx, image, x, y, width, height) {

    const scale = Math.max(width / image.width, height / image.height);

    const w = image.width * scale;
    const h = image.height * scale;

    ctx.drawImage(
        image,
        x + (width - w) / 2,
        y + (height - h) / 2,
        w,
        h
    );

}


function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {

    const words = (text || "").split(" ");

    let line = "";

    for (let i = 0; i < words.length; i++) {

        const testLine = line + words[i] + " ";

        if (ctx.measureText(testLine).width > maxWidth && i > 0) {

            ctx.fillText(line, x, y);

            line = words[i] + " ";

            y += lineHeight;

        } else {

            line = testLine;

        }

    }

    ctx.fillText(line, x, y);

}


function downloadPoster() {

    const canvas = document.getElementById("posterCanvas");

    if (!canvas.width) {
        alert("पहले पोस्टर बनाएं।");
        return;
    }

    canvas.toBlob(blob => {
        downloadImageBlob(blob, "smart-tools-poster.png");
    });

}


// ============================================
// 10. AI HELPER TOOLS
// ============================================

function generateWriting() {

    const type = document.getElementById("writerType").value;
    const language = document.getElementById("writerLanguage").value;
    const topic = document.getElementById("writerTopic").value.trim();
    const details = document.getElementById("writerDetails").value.trim();
    const output = document.getElementById("writerOutput");

    if (!topic) {
        output.value = "कृपया विषय लिखें।";
        return;
    }

    const hindi = language === "hi";

    const headings = {
        letter: hindi ? "सेवा में," : "To,",
        application: hindi ? "सेवा में," : "To,",
        essay: hindi ? "निबंध: " : "Essay: ",
        notice: hindi ? "सूचना" : "NOTICE",
        speech: hindi ? "भाषण: " : "Speech: "
    };

    const intro = {
        letter: hindi
            ? "महोदय/महोदया,\n\nसविनय निवेदन है कि "
            : "Respected Sir/Madam,\n\nI would like to state that ",

        application: hindi
            ? "महोदय/महोदया,\n\nसविनय निवेदन है कि "
            : "Respected Sir/Madam,\n\nI respectfully submit that ",

        essay: "",

        notice: hindi
            ? "सभी संबंधित लोगों को सूचित किया जाता है कि "
            : "This is to inform everyone that ",

        speech: hindi
            ? "आदरणीय अतिथिगण एवं प्रिय साथियों,\n\n"
            : "Respected guests and dear friends,\n\n"
    };

    output.value =
        headings[type] + topic + "\n\n" +
        intro[type] +
        (details || topic) +
        (hindi
            ? "\n\nधन्यवाद।\nसादर।"
            : "\n\nThank you.\nRegards.");

}


function summarizeText() {

    const text = document.getElementById("summaryInput").value.trim();
    const length = document.getElementById("summaryLength").value;
    const output = document.getElementById("summaryOutput");

    if (!text) {
        output.value = "कृपया टेक्स्ट डालें।";
        return;
    }

    const sentences = text.match(/[^.!?।]+[.!?।]?/g) || [text];

    const count = length === "short" ? 2 : length === "medium" ? 4 : 6;

    output.value = sentences.slice(0, count).join(" ").trim();

}


function generateCaption() {

    const topic = document.getElementById("captionTopic").value.trim();
    const language = document.getElementById("captionLanguage").value;
    const style = document.getElementById("captionStyle").value;
    const output = document.getElementById("captionOutput");

    if (!topic) {
        output.value = "कृपया विषय लिखें।";
        return;
    }

    if (language === "hi") {

        output.value = style === "funny"
            ? `${topic} के साथ थोड़ा मजाक और ढेर सारी मस्ती! 😄`
            : style === "professional"
                ? `${topic} — मेहनत, समर्पण और सफलता की एक नई पहचान।`
                : `${topic} के खूबसूरत पल हमेशा याद रहेंगे। ❤️`;

    } else {

        output.value = style === "funny"
            ? `A little fun and lots of memories with ${topic}! 😄`
            : style === "professional"
                ? `${topic} — A symbol of dedication, hard work and success.`
                : `Beautiful moments with ${topic}. Making memories! ❤️`;

    }

}


function generatePrompt() {

    const topic = document.getElementById("promptTopic").value.trim();
    const language = document.getElementById("promptLanguage").value;
    const output = document.getElementById("promptOutput");

    if (!topic) {
        output.value = "कृपया विषय लिखें।";
        return;
    }

    output.value = language === "hi"
        ? `${topic} पर एक उच्च गुणवत्ता वाला, आकर्षक और विस्तृत परिणाम तैयार करें। स्पष्ट विवरण, सुंदर डिजाइन और पेशेवर प्रस्तुति का ध्यान रखें।`
        : `Create a high-quality, attractive and detailed result about ${topic}. Use clear details, beautiful design and professional presentation.`;

}


function copyAIOutput(id) {

    const element = document.getElementById(id);

    if (!element || !element.value) {
        alert("कॉपी करने के लिए टेक्स्ट उपलब्ध नहीं है।");
        return;
    }

    navigator.clipboard.writeText(element.value)
        .then(() => alert("कॉपी हो गया।"))
        .catch(() => alert("कॉपी नहीं हो सका।"));

}


function openTranslator() {

    const text = document.getElementById("translateInput").value.trim();
    const direction = document.getElementById("translateDirection").value;

    if (!text) {
        alert("पहले टेक्स्ट लिखें।");
        return;
    }

    const target = direction === "hi-en" ? "en" : "hi";

    const url =
        "https://translate.google.com/?sl=auto&tl=" +
        target + "&text=" + encodeURIComponent(text) + "&op=translate";

    window.open(url, "_blank");

}


// ============================================
// 11. GPS CAMERA
// ============================================

let gpsStream = null;
let gpsFacingMode = "environment";
let gpsPosition = null;
let gpsPhotoBlob = null;
let gpsPlaceName = "स्थान प्राप्त किया जा रहा है";


function getGPSPosition() {

    return new Promise((resolve, reject) => {

        if (!navigator.geolocation) {
            reject("आपके ब्राउज़र में Location सुविधा उपलब्ध नहीं है।");
            return;
        }

        navigator.geolocation.getCurrentPosition(

            position => {

                gpsPosition = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                };

                resolve(gpsPosition);

            },

            error => reject(error),

            {
                enableHighAccuracy: true,
                timeout: 20000,
                maximumAge: 0
            }

        );

    });

}


async function getGPSPlaceName(latitude, longitude) {

    try {

        const url =
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`;

        const response = await fetch(url);

        const data = await response.json();

        if (data && data.address) {

            const a = data.address;

            return [
                a.village || a.town || a.city || a.suburb || "",
                a.county || a.district || "",
                a.state || ""
            ].filter(Boolean).join(", ") || data.display_name;

        }

        return "स्थान का नाम उपलब्ध नहीं";

    } catch (error) {

        console.error("Place name error:", error);

        return "स्थान का नाम उपलब्ध नहीं";

    }

}


async function startGPSCamera() {

    const video = document.getElementById("gpsVideo");
    const cameraView = document.getElementById("gpsCameraView");
    const startPanel = document.getElementById("gpsStartPanel");
    const preview = document.getElementById("gpsPreviewView");
    const status = document.getElementById("gpsStatus");

    try {

        status.innerText = "कैमरा और GPS शुरू हो रहे हैं...";

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {

            status.innerText = "इस ब्राउज़र में कैमरा उपलब्ध नहीं है। HTTPS पर खोलें।";

            return;

        }

        gpsStream = await navigator.mediaDevices.getUserMedia({

            video: {
                facingMode: gpsFacingMode,
                width: { ideal: 1920 },
                height: { ideal: 1080 }
            },

            audio: false

        });

        video.srcObject = gpsStream;

        await video.play();

        cameraView.style.display = "block";
        startPanel.style.display = "none";
        preview.style.display = "none";

        status.innerText = "GPS Location प्राप्त की जा रही है...";

        try {

            await getGPSPosition();

            status.innerText = "GPS तैयार है। फोटो खींचें।";

        } catch (error) {

            status.innerText = "Location अनुमति दें या GPS चालू करें।";

        }

    } catch (error) {

        console.error(error);

        status.innerText = "कैमरा शुरू नहीं हुआ। कैमरा अनुमति दें।";

    }

}


async function switchGPSCamera() {

    gpsFacingMode = gpsFacingMode === "environment"
        ? "user"
        : "environment";

    if (gpsStream) {
        stopGPSCamera();
    }

    await startGPSCamera();

}


function stopGPSCamera() {

    if (gpsStream) {

        gpsStream.getTracks().forEach(track => track.stop());

        gpsStream = null;

    }

    const video = document.getElementById("gpsVideo");

    if (video) {

        video.pause();

        video.srcObject = null;

    }

}


function closeGPSCamera() {

    stopGPSCamera();

    document.getElementById("gpsCameraView").style.display = "none";

    document.getElementById("gpsPreviewView").style.display = "none";

    document.getElementById("gpsStartPanel").style.display = "block";

}


async function captureGPSPhoto() {

    const video = document.getElementById("gpsVideo");
    const canvas = document.getElementById("gpsCanvas");
    const status = document.getElementById("gpsStatus");

    if (!gpsStream || !video.videoWidth) {

        status.innerText = "कैमरा चालू नहीं है।";

        return;

    }

    status.innerText = "GPS जानकारी प्राप्त हो रही है...";

    try {

        if (!gpsPosition) {
            await getGPSPosition();
        }

        gpsPlaceName = await getGPSPlaceName(
            gpsPosition.latitude,
            gpsPosition.longitude
        );

        const width = video.videoWidth;
        const height = video.videoHeight;

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");

        ctx.drawImage(video, 0, 0, width, height);

        const boxHeight = Math.max(160, height * 0.17);

        ctx.fillStyle = "rgba(0,0,0,0.70)";

        ctx.fillRect(
            0,
            height - boxHeight,
            width,
            boxHeight
        );

        const now = new Date();

        const date = now.toLocaleDateString("en-IN", {
            timeZone: "Asia/Kolkata"
        });

        const time = now.toLocaleTimeString("en-IN", {
            timeZone: "Asia/Kolkata",
            hour12: true
        });

        const fontSize = Math.max(22, width * 0.025);

        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "left";
        ctx.font = `bold ${fontSize}px Arial`;

        const left = width * 0.035;

        let y = height - boxHeight + fontSize * 1.5;

        ctx.fillText(
            "📍 " + gpsPlaceName,
            left,
            y,
            width * 0.92
        );

        y += fontSize * 1.5;

        ctx.font = `${fontSize * 0.85}px Arial`;

        ctx.fillText(
            "Latitude: " + gpsPosition.latitude.toFixed(6),
            left,
            y
        );

        y += fontSize * 1.3;

        ctx.fillText(
            "Longitude: " + gpsPosition.longitude.toFixed(6),
            left,
            y
        );

        y += fontSize * 1.3;

        ctx.fillText(
            "Date: " + date + "   Time: " + time,
            left,
            y
        );

        canvas.toBlob(blob => {

            if (!blob) {
                status.innerText = "फोटो तैयार नहीं हो सकी।";
                return;
            }

            gpsPhotoBlob = blob;

            document.getElementById("gpsCameraView").style.display = "none";

            document.getElementById("gpsPreviewView").style.display = "block";

            stopGPSCamera();

        }, "image/jpeg", 0.95);

    } catch (error) {

        console.error(error);

        status.innerText = "GPS Location नहीं मिल सकी। Location अनुमति जाँचें।";

    }

}


function retakeGPSPhoto() {

    gpsPhotoBlob = null;

    document.getElementById("gpsPreviewView").style.display = "none";

    startGPSCamera();

}


function downloadGPSPhoto() {

    if (!gpsPhotoBlob) {

        alert("पहले फोटो खींचें।");

        return;

    }

    downloadImageBlob(gpsPhotoBlob, "GPS-Location-Photo.jpg");

}


async function shareGPSPhoto() {

    if (!gpsPhotoBlob) {

        alert("पहले फोटो खींचें।");

        return;

    }

    const file = new File(
        [gpsPhotoBlob],
        "GPS-Location-Photo.jpg",
        { type: "image/jpeg" }
    );

    try {

        if (navigator.canShare && navigator.canShare({ files: [file] })) {

            await navigator.share({
                files: [file],
                title: "GPS Camera Photo"
            });

        } else {

            downloadGPSPhoto();

            alert("फोटो डाउनलोड हो गई है। अब इसे शेयर कर सकते हैं।");

        }

    } catch (error) {

        console.error(error);

    }

}


// ============================================
// END OF SMART TOOLS 360
// ============================================
