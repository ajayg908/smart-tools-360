// ============================================
// SMART TOOLS 360 - COMPLETE JAVASCRIPT
// DOCUMENT MAKER EDITION
// ============================================


// ============================================
// 1. HOME NAVIGATION
// ============================================

let currentTab = "home";

const validTabs = [
    "home", "pdf", "photo", "passport", "qr",
    "gps", "calculators", "text", "document", "ai", "about"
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
        document: document.getElementById("document-tools"),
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

    if (currentTab === "document" && tab !== "document") {
        closeDocumentCamera();
    }

    currentTab = tab;

    if (updateURL) {
        history.replaceState(null, "", "#" + tab);
    }

    window.scrollTo(0, 0);
}


// ============================================
// 2. SEARCH AND PAGE RESTORE
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    const searchBox = document.querySelector(".hero input");

    if (searchBox) {
        searchBox.addEventListener("input", function () {

            const searchText = searchBox.value.toLowerCase().trim();

            document.querySelectorAll(".tools-grid .tool-card").forEach(card => {
                card.style.display =
                    card.innerText.toLowerCase().includes(searchText) ? "" : "none";
            });
        });
    }

    let savedTab = window.location.hash.replace("#", "").toLowerCase();

    if (!validTabs.includes(savedTab)) {
        savedTab = "home";
    }

    showTab(savedTab, false);

    updateTextStats();

    const galleryInput = document.getElementById("documentGalleryInput");

    if (galleryInput) {
        galleryInput.addEventListener("change", handleDocumentGallery);
    }

    const cropInput = document.getElementById("cropImage");

    if (cropInput) {
        cropInput.addEventListener("change", handlePhotoCropInput);
    }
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
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1500);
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

            const image = await documentImageToPDFEmbed(pdf, file);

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
// 5. COMMON IMAGE HELPERS
// ============================================

function loadImage(file) {

    return new Promise((resolve, reject) => {

        const image = new Image();
        const url = URL.createObjectURL(file);

        image.onload = () => {
            URL.revokeObjectURL(url);
            resolve(image);
        };

        image.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error("Image load नहीं हुई।"));
        };

        image.src = url;
    });
}


function downloadImageBlob(blob, filename) {

    if (!blob) {
        alert("फोटो तैयार नहीं हो सकी।");
        return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1500);
}


async function documentImageToPDFEmbed(pdf, file) {

    const image = await loadImage(file);

    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;

    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0);

    const blob = await new Promise(resolve => {
        canvas.toBlob(resolve, "image/jpeg", 0.92);
    });

    if (!blob) {
        throw new Error("Image conversion failed");
    }

    return pdf.embedJpg(await blob.arrayBuffer());
}


// ============================================
// 6. PHOTO TOOLS
// ============================================

async function compressPhoto() {

    const file = document.getElementById("compressImage").files[0];

    if (!file) {
        alert("इमेज चुनें।");
        return;
    }

    try {

        const image = await loadImage(file);
        const canvas = document.createElement("canvas");

        canvas.width = image.width;
        canvas.height = image.height;

        canvas.getContext("2d").drawImage(image, 0, 0);

        canvas.toBlob(blob => {
            downloadImageBlob(blob, "compressed-photo.jpg");
        }, "image/jpeg", 0.65);

    } catch (error) {
        alert("फोटो प्रोसेस नहीं हो सकी।");
        console.error(error);
    }
}


async function resizePhoto() {

    const file = document.getElementById("resizeImage").files[0];
    const width = Number(document.getElementById("resizeWidth").value);
    const height = Number(document.getElementById("resizeHeight").value);

    if (!file || width <= 0 || height <= 0) {
        alert("इमेज और सही Width/Height भरें।");
        return;
    }

    try {

        const image = await loadImage(file);
        const canvas = document.createElement("canvas");

        canvas.width = width;
        canvas.height = height;

        canvas.getContext("2d").drawImage(image, 0, 0, width, height);

        canvas.toBlob(blob => {
            downloadImageBlob(blob, "resized-photo.jpg");
        }, "image/jpeg", 0.92);

    } catch (error) {
        alert("फोटो Resize नहीं हो सकी।");
        console.error(error);
    }
}


// PHOTO CROPPER

let cropper = null;

function handlePhotoCropInput() {

    const file = document.getElementById("cropImage").files[0];
    const preview = document.getElementById("cropPreview");

    if (!file || !preview) return;

    const url = URL.createObjectURL(file);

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

    preview.src = url;
    preview.style.display = "block";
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

    try {

        const image = await loadImage(file);
        const canvas = document.createElement("canvas");

        canvas.width = image.width;
        canvas.height = image.height;

        canvas.getContext("2d").drawImage(image, 0, 0);

        canvas.toBlob(blob => {
            downloadImageBlob(blob, "converted-image." + format.split("/")[1]);
        }, format, 0.92);

    } catch (error) {
        alert("इमेज Convert नहीं हो सकी।");
        console.error(error);
    }
}


// ============================================
// 7. PASSPORT PHOTO MAKER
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

        ctx.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);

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
// 8. QR CODE GENERATOR AND SCANNER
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
// 9. TEXT TOOLS
// ============================================

function updateTextStats() {

    const input = document.getElementById("textInput");
    const stats = document.getElementById("textStats");

    if (!input || !stats) return;

    const text = input.value;

    stats.innerText =
        `Characters: ${text.length} | Words: ${text.trim() ? text.trim().split(/\s+/).length : 0}`;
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
// 10. DOCUMENT MAKER
// ============================================

let documentPages = [];
let documentCameraStream = null;
let documentFacingMode = "environment";
let documentCropper = null;
let documentPreviewURL = null;
let documentPageCounter = 0;
let draggedDocumentIndex = null;


// ADD PAGE

function addDocumentPage(blob, name) {

    if (!blob) return;

    const page = {
        id: ++documentPageCounter,
        blob: blob,
        name: name || "Document Page",
        rotation: 0,
        objectURL: URL.createObjectURL(blob)
    };

    documentPages.push(page);

    renderDocumentPages();
}


// OPEN GALLERY

function openDocumentGallery() {

    const input = document.getElementById("documentGalleryInput");

    if (input) {
        input.click();
    }
}


// GALLERY FILES

async function handleDocumentGallery(event) {

    const files = Array.from(event.target.files || []);

    if (!files.length) return;

    const status = document.getElementById("documentStatus");

    if (status) status.innerText = "फोटो जोड़ी जा रही हैं...";

    for (const file of files) {

        if (!file.type.startsWith("image/")) continue;

        addDocumentPage(file, file.name);
    }

    event.target.value = "";

    renderDocumentPages();

    if (status) {
        status.innerText = `${documentPages.length} पेज तैयार हैं।`;
    }
}


// CAMERA START

async function openDocumentCamera() {

    const cameraView = document.getElementById("documentCameraView");
    const video = document.getElementById("documentVideo");

    if (!cameraView || !video) {
        alert("Camera HTML उपलब्ध नहीं है।");
        return;
    }

    try {

        closeDocumentCamera();

        cameraView.style.display = "flex";

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            throw new Error("Camera API उपलब्ध नहीं है।");
        }

        documentCameraStream = await navigator.mediaDevices.getUserMedia({

            video: {
                facingMode: { ideal: documentFacingMode },
                width: { ideal: 1920 },
                height: { ideal: 1080 }
            },

            audio: false
        });

        video.srcObject = documentCameraStream;

        await video.play();

    } catch (error) {

        console.error(error);

        cameraView.style.display = "none";

        alert("कैमरा शुरू नहीं हुआ। कैमरा अनुमति दें और वेबसाइट HTTPS पर खोलें।");
    }
}


// CLOSE CAMERA

function closeDocumentCamera() {

    if (documentCameraStream) {

        documentCameraStream.getTracks().forEach(track => track.stop());

        documentCameraStream = null;
    }

    const video = document.getElementById("documentVideo");

    if (video) {
        video.pause();
        video.srcObject = null;
    }

    const cameraView = document.getElementById("documentCameraView");

    if (cameraView) {
        cameraView.style.display = "none";
    }
}


// SWITCH CAMERA

async function switchDocumentCamera() {

    documentFacingMode =
        documentFacingMode === "environment" ? "user" : "environment";

    await openDocumentCamera();
}


// CAPTURE PHOTO

function captureDocumentPhoto() {

    const video = document.getElementById("documentVideo");

    if (!documentCameraStream || !video || !video.videoWidth) {
        alert("कैमरा अभी तैयार नहीं है।");
        return;
    }

    const canvas = document.createElement("canvas");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(blob => {

        if (blob) {
            addDocumentPage(blob, `Camera Page ${documentPages.length + 1}`);
        }

    }, "image/jpeg", 0.95);
}


// RENDER PAGE THUMBNAILS

function renderDocumentPages() {

    const grid = document.getElementById("documentPagesGrid");
    const count = document.getElementById("documentPageCount");

    if (!grid) return;

    grid.innerHTML = "";

    if (count) {
        count.innerText = `${documentPages.length} Pages`;
    }

    if (!documentPages.length) {

        grid.innerHTML = `
            <div class="document-empty">
                अभी कोई फोटो नहीं जोड़ी गई है।
            </div>
        `;

        return;
    }

    documentPages.forEach((page, index) => {

        const card = document.createElement("div");

        card.className = "document-page-card";
        card.draggable = true;
        card.dataset.index = index;

        const img = document.createElement("img");

        img.src = page.objectURL;
        img.alt = `Page ${index + 1}`;
        img.className = "document-thumbnail";

        img.style.transform = `rotate(${page.rotation}deg)`;

        const title = document.createElement("div");

        title.className = "document-page-title";
        title.innerText = `Page ${index + 1}`;

        const controls = document.createElement("div");

        controls.className = "document-page-controls";

        controls.innerHTML = `
            <button type="button" onclick="moveDocumentPage(${index},-1)">↑</button>
            <button type="button" onclick="moveDocumentPage(${index},1)">↓</button>
            <button type="button" onclick="rotateDocumentPage(${index})">↻</button>
            <button type="button" onclick="cropDocumentPage(${index})">Crop</button>
            <button type="button" onclick="deleteDocumentPage(${index})">✕</button>
        `;

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(controls);

        card.addEventListener("dragstart", function (event) {

            draggedDocumentIndex = index;

            event.dataTransfer.effectAllowed = "move";
        });

        card.addEventListener("dragover", function (event) {

            event.preventDefault();

            card.classList.add("drag-over");
        });

        card.addEventListener("dragleave", function () {
            card.classList.remove("drag-over");
        });

        card.addEventListener("drop", function (event) {

            event.preventDefault();

            card.classList.remove("drag-over");

            if (draggedDocumentIndex === null || draggedDocumentIndex === index) {
                return;
            }

            const moved = documentPages.splice(draggedDocumentIndex, 1)[0];

            documentPages.splice(index, 0, moved);

            draggedDocumentIndex = null;

            renderDocumentPages();
        });

        card.addEventListener("dragend", function () {

            draggedDocumentIndex = null;

            document.querySelectorAll(".document-page-card").forEach(item => {
                item.classList.remove("drag-over");
            });
        });

        grid.appendChild(card);
    });
}


// MOVE PAGE UP OR DOWN

function moveDocumentPage(index, direction) {

    const newIndex = index + direction;

    if (newIndex < 0 || newIndex >= documentPages.length) return;

    const temp = documentPages[index];

    documentPages[index] = documentPages[newIndex];
    documentPages[newIndex] = temp;

    renderDocumentPages();
}


// ROTATE PAGE

function rotateDocumentPage(index) {

    const page = documentPages[index];

    if (!page) return;

    page.rotation = (page.rotation + 90) % 360;

    renderDocumentPages();
}


// DELETE PAGE

function deleteDocumentPage(index) {

    if (!documentPages[index]) return;

    if (!confirm("क्या आप यह पेज हटाना चाहते हैं?")) return;

    URL.revokeObjectURL(documentPages[index].objectURL);

    documentPages.splice(index, 1);

    renderDocumentPages();
}


// CROP PAGE

async function cropDocumentPage(index) {

    const page = documentPages[index];

    if (!page) return;

    const modal = document.getElementById("documentCropModal");
    const image = document.getElementById("documentCropImage");

    if (!modal || !image) {
        alert("Crop सुविधा उपलब्ध नहीं है।");
        return;
    }

    try {

        if (documentCropper) {
            documentCropper.destroy();
            documentCropper = null;
        }

        image.src = page.objectURL;

        modal.style.display = "flex";

        image.onload = function () {

            if (typeof Cropper === "undefined") {
                alert("Cropper Library लोड नहीं हुई।");
                return;
            }

            documentCropper = new Cropper(image, {
                viewMode: 1,
                autoCropArea: 1
            });
        };

        window.currentDocumentCropIndex = index;

    } catch (error) {

        console.error(error);

        alert("फोटो Crop नहीं हो सकी।");
    }
}


// SAVE CROPPED PAGE

function saveDocumentCrop() {

    if (!documentCropper) {
        alert("पहले Crop क्षेत्र चुनें।");
        return;
    }

    const index = window.currentDocumentCropIndex;

    const canvas = documentCropper.getCroppedCanvas();

    if (!canvas) return;

    canvas.toBlob(blob => {

        if (!blob) return;

        const page = documentPages[index];

        if (!page) return;

        URL.revokeObjectURL(page.objectURL);

        page.blob = blob;
        page.objectURL = URL.createObjectURL(blob);
        page.rotation = 0;

        closeDocumentCrop();

        renderDocumentPages();

    }, "image/jpeg", 0.95);
}


// CLOSE CROP

function closeDocumentCrop() {

    if (documentCropper) {

        documentCropper.destroy();

        documentCropper = null;
    }

    const modal = document.getElementById("documentCropModal");

    if (modal) {
        modal.style.display = "none";
    }
}


function cancelDocumentCrop() {
    closeDocumentCrop();
}


// CREATE PDF

async function createDocumentPDF() {

    const status = document.getElementById("documentStatus");

    if (!documentPages.length) {

        if (status) status.innerText = "पहले फोटो जोड़ें।";

        return;
    }

    if (typeof PDFLib === "undefined") {

        if (status) status.innerText = "PDF Library उपलब्ध नहीं है।";

        return;
    }

    try {

        if (status) status.innerText = "PDF बनाई जा रही है...";

        const pdf = await PDFLib.PDFDocument.create();

        const pageSize =
            document.getElementById("documentPageSize")?.value || "A4";

        const quality =
            Number(document.getElementById("documentQuality")?.value || 0.92);

        const A4_WIDTH = 595.28;
        const A4_HEIGHT = 841.89;

        for (const pageData of documentPages) {

            const image = await loadImage(pageData.blob);

            const rotation = pageData.rotation || 0;

            const canvas = document.createElement("canvas");

            const sideways = rotation === 90 || rotation === 270;

            canvas.width = sideways ? image.height : image.width;
            canvas.height = sideways ? image.width : image.height;

            const ctx = canvas.getContext("2d");

            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate(rotation * Math.PI / 180);

            ctx.drawImage(
                image,
                -image.width / 2,
                -image.height / 2
            );

            const convertedBlob = await new Promise(resolve => {
                canvas.toBlob(resolve, "image/jpeg", quality);
            });

            if (!convertedBlob) {
                throw new Error("Image conversion failed");
            }

            const embedded = await pdf.embedJpg(
                await convertedBlob.arrayBuffer()
            );

            let pageWidth = A4_WIDTH;
            let pageHeight = A4_HEIGHT;

            if (pageSize === "Original") {

                pageWidth = embedded.width;
                pageHeight = embedded.height;
            }

            const pdfPage = pdf.addPage([pageWidth, pageHeight]);

            const margin = pageSize === "Original" ? 0 : 20;

            const maxWidth = pageWidth - margin * 2;
            const maxHeight = pageHeight - margin * 2;

            const scale = Math.min(
                maxWidth / embedded.width,
                maxHeight / embedded.height
            );

            const drawWidth = embedded.width * scale;
            const drawHeight = embedded.height * scale;

            pdfPage.drawImage(embedded, {

                x: (pageWidth - drawWidth) / 2,
                y: (pageHeight - drawHeight) / 2,

                width: drawWidth,
                height: drawHeight
            });
        }

        const bytes = await pdf.save();

        const blob = new Blob([bytes], {
            type: "application/pdf"
        });

        if (documentPreviewURL) {
            URL.revokeObjectURL(documentPreviewURL);
        }

        documentPreviewURL = URL.createObjectURL(blob);

        const frame = document.getElementById("documentPreviewFrame");
        const modal = document.getElementById("documentPreviewModal");

        if (frame) frame.src = documentPreviewURL;

        if (modal) modal.style.display = "flex";

        window.generatedDocumentPDF = blob;

        if (status) status.innerText = "PDF तैयार है।";

    } catch (error) {

        console.error(error);

        if (status) {
            status.innerText = "PDF नहीं बन सकी। कृपया दूसरी फोटो से प्रयास करें।";
        }
    }
}


// SAVE PDF

function saveDocumentPDF() {

    const blob = window.generatedDocumentPDF;
// ============================================
// 10. DOCUMENT MAKER - ADVANCED CAMERA EDITION
// ============================================

let documentPages = [];
let documentCameraStream = null;
let documentFacingMode = "environment";
let documentCropper = null;
let documentPreviewURL = null;
let documentPageCounter = 0;
let draggedDocumentIndex = null;

let capturedDocumentBlob = null;
let documentTorchOn = false;
let documentCropMode = false;


// ADD PAGE

function addDocumentPage(blob, name) {

    if (!blob) return;

    const page = {
        id: ++documentPageCounter,
        blob,
        name: name || "Document Page",
        rotation: 0,
        objectURL: URL.createObjectURL(blob)
    };

    documentPages.push(page);
    renderDocumentPages();
}


// OPEN GALLERY

function openDocumentGallery() {

    const input = document.getElementById("documentGalleryInput");

    if (input) input.click();
}


// GALLERY FILES

async function handleDocumentGallery(event) {

    const files = Array.from(event.target.files || []);
    const status = document.getElementById("documentStatus");

    if (!files.length) return;

    if (status) status.innerText = "फोटो जोड़ी जा रही हैं...";

    for (const file of files) {

        if (file.type.startsWith("image/")) {
            addDocumentPage(file, file.name);
        }
    }

    event.target.value = "";

    renderDocumentPages();

    if (status) {
        status.innerText = `${documentPages.length} पेज तैयार हैं।`;
    }
}


// CAMERA SOUND

function playDocumentShutterSound() {

    try {

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) return;

        const audio = new AudioContextClass();
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(1200, audio.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(
            500,
            audio.currentTime + 0.12
        );

        gain.gain.setValueAtTime(0.25, audio.currentTime);
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audio.currentTime + 0.15
        );

        oscillator.connect(gain);
        gain.connect(audio.destination);

        oscillator.start();
        oscillator.stop(audio.currentTime + 0.15);

        oscillator.onended = () => audio.close();

    } catch (error) {
        console.log("Shutter sound unavailable");
    }
}


// SCREEN FLASH EFFECT

function showDocumentFlashEffect() {

    const cameraView = document.getElementById("documentCameraView");

    if (!cameraView) return;

    const flash = document.createElement("div");

    flash.className = "document-screen-flash";

    cameraView.appendChild(flash);

    setTimeout(() => flash.remove(), 250);
}


// CREATE CAMERA PREVIEW INTERFACE

function createDocumentCameraPreview() {

    const cameraView = document.getElementById("documentCameraView");

    if (!cameraView) return;

    let preview = document.getElementById("documentCapturePreview");

    if (preview) return;

    preview = document.createElement("div");

    preview.id = "documentCapturePreview";
    preview.className = "document-capture-preview";

    preview.innerHTML = `
        <div class="document-capture-header">
            <span>📷 फोटो का Preview</span>
            <button type="button" id="documentPreviewClose">✕</button>
        </div>

        <div class="document-capture-image-area">
            <img id="documentCapturedImage" alt="Captured Photo">
        </div>

        <div class="document-edit-tools" id="documentEditTools">

            <button type="button" id="documentCropButton">
                ✂️ Crop
            </button>

            <button type="button" id="documentRotateButton">
                ↻ Rotate
            </button>

        </div>

        <div class="document-crop-actions" id="documentCropActions">

            <button type="button" id="documentSaveCrop">
                ✓ Crop लागू करें
            </button>

            <button type="button" id="documentCancelCrop">
                वापस जाएँ
            </button>

        </div>

        <div class="document-capture-actions">

            <button type="button" id="documentRetakeButton">
                🔄 दोबारा फोटो
            </button>

            <button type="button" id="documentUsePhotoButton">
                ✓ Use Photo
            </button>

        </div>
    `;

    cameraView.appendChild(preview);

    document.getElementById("documentPreviewClose").onclick =
        hideDocumentCapturePreview;

    document.getElementById("documentRetakeButton").onclick =
        hideDocumentCapturePreview;

    document.getElementById("documentUsePhotoButton").onclick =
        useCapturedDocumentPhoto;

    document.getElementById("documentRotateButton").onclick =
        rotateCapturedDocumentPhoto;

    document.getElementById("documentCropButton").onclick =
        startCapturedDocumentCrop;

    document.getElementById("documentSaveCrop").onclick =
        saveCapturedDocumentCrop;

    document.getElementById("documentCancelCrop").onclick =
        cancelCapturedDocumentCrop;
}


// CAMERA START

async function openDocumentCamera() {

    const cameraView = document.getElementById("documentCameraView");
    const video = document.getElementById("documentVideo");

    if (!cameraView || !video) {
        alert("Camera HTML उपलब्ध नहीं है।");
        return;
    }

    closeDocumentCamera();

    try {

        cameraView.style.display = "flex";

        createDocumentCameraPreview();
        setupDocumentCameraButtons();

        if (!navigator.mediaDevices ||
            !navigator.mediaDevices.getUserMedia) {

            throw new Error("Camera API unavailable");
        }

        documentCameraStream =
            await navigator.mediaDevices.getUserMedia({

                video: {
                    facingMode: { ideal: documentFacingMode },
                    width: { ideal: 1920 },
                    height: { ideal: 1080 }
                },

                audio: false
            });

        video.srcObject = documentCameraStream;

        await video.play();

        documentTorchOn = false;
        updateDocumentFlashButton();

    } catch (error) {

        console.error(error);

        cameraView.style.display = "none";

        alert(
            "कैमरा शुरू नहीं हुआ। कैमरा अनुमति दें और HTTPS वेबसाइट खोलें।"
        );
    }
}


// CREATE / UPDATE CAMERA BUTTONS

function setupDocumentCameraButtons() {

    const top = document.querySelector(".document-camera-top");
    const controls = document.querySelector(".document-camera-controls");

    if (top && !document.getElementById("documentFlashButton")) {

        const flashButton = document.createElement("button");

        flashButton.id = "documentFlashButton";
        flashButton.type = "button";
        flashButton.className = "document-camera-btn";
        flashButton.innerHTML = "⚡";
        flashButton.title = "Flash ON/OFF";

        flashButton.onclick = toggleDocumentFlash;

        top.appendChild(flashButton);
    }

    if (controls) {

        const buttons = controls.querySelectorAll("button");

        buttons.forEach(button => {
            button.classList.add("document-camera-btn-large");
        });
    }
}


// FLASH BUTTON

function updateDocumentFlashButton() {

    const button = document.getElementById("documentFlashButton");

    if (!button) return;

    button.innerHTML = documentTorchOn ? "⚡ ON" : "⚡ OFF";
    button.classList.toggle("flash-active", documentTorchOn);
}


// FLASH ON / OFF

async function toggleDocumentFlash() {

    if (!documentCameraStream) return;

    const track = documentCameraStream.getVideoTracks()[0];

    if (!track) return;

    try {

        const capabilities = track.getCapabilities
            ? track.getCapabilities()
            : {};

        if (!capabilities.torch) {

            alert(
                "इस मोबाइल कैमरे या ब्राउज़र में Flash Torch सपोर्ट उपलब्ध नहीं है।"
            );

            return;
        }

        documentTorchOn = !documentTorchOn;

        await track.applyConstraints({
            advanced: [{ torch: documentTorchOn }]
        });

        updateDocumentFlashButton();

    } catch (error) {

        documentTorchOn = false;
        updateDocumentFlashButton();

        alert("Flash चालू नहीं हो सका।");
        console.error(error);
    }
}


// CLOSE CAMERA

function closeDocumentCamera() {

    if (documentCameraStream) {

        documentCameraStream.getTracks().forEach(track => {
            try {
                track.stop();
            } catch (error) {}
        });

        documentCameraStream = null;
    }

    documentTorchOn = false;

    const video = document.getElementById("documentVideo");

    if (video) {
        video.pause();
        video.srcObject = null;
    }

    const cameraView = document.getElementById("documentCameraView");

    if (cameraView) {
        cameraView.style.display = "none";
    }

    hideDocumentCapturePreview();
}


// SWITCH CAMERA

async function switchDocumentCamera() {

    documentFacingMode =
        documentFacingMode === "environment"
            ? "user"
            : "environment";

    await openDocumentCamera();
}


// CAPTURE PHOTO

function captureDocumentPhoto() {

    const video = document.getElementById("documentVideo");

    if (!documentCameraStream || !video || !video.videoWidth) {

        alert("कैमरा अभी तैयार नहीं है।");
        return;
    }

    const canvas = document.createElement("canvas");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    playDocumentShutterSound();
    showDocumentFlashEffect();

    canvas.toBlob(blob => {

        if (!blob) {
            alert("फोटो कैप्चर नहीं हो सकी।");
            return;
        }

        capturedDocumentBlob = blob;

        showDocumentCapturePreview(blob);

    }, "image/jpeg", 0.95);
}


// SHOW CAPTURED PHOTO

function showDocumentCapturePreview(blob) {

    createDocumentCameraPreview();

    const preview = document.getElementById("documentCapturePreview");
    const image = document.getElementById("documentCapturedImage");

    if (documentPreviewURL) {
        URL.revokeObjectURL(documentPreviewURL);
    }

    documentPreviewURL = URL.createObjectURL(blob);

    image.src = documentPreviewURL;

    preview.style.display = "flex";

    image.style.display = "block";

    document.getElementById("documentEditTools").style.display = "flex";

    document.getElementById("documentCropActions").style.display = "none";

    documentCropMode = false;

    if (documentCropper) {
        documentCropper.destroy();
        documentCropper = null;
    }
}


// HIDE CAPTURE PREVIEW

function hideDocumentCapturePreview() {

    const preview = document.getElementById("documentCapturePreview");

    if (preview) preview.style.display = "none";

    if (documentCropper) {
        documentCropper.destroy();
        documentCropper = null;
    }

    documentCropMode = false;

    if (capturedDocumentBlob && documentPreviewURL) {
        URL.revokeObjectURL(documentPreviewURL);
        documentPreviewURL = null;
    }

    capturedDocumentBlob = null;
}


// USE PHOTO

function useCapturedDocumentPhoto() {

    if (!capturedDocumentBlob) {
        alert("पहले फोटो खींचें।");
        return;
    }

    addDocumentPage(
        capturedDocumentBlob,
        `Camera Page ${documentPages.length + 1}`
    );

    hideDocumentCapturePreview();

    const status = document.getElementById("documentStatus");

    if (status) {
        status.innerText = "फोटो डॉक्यूमेंट में जोड़ दी गई है।";
    }
}


// ROTATE CAPTURED PHOTO

async function rotateCapturedDocumentPhoto() {

    if (!capturedDocumentBlob) return;

    try {

        const image = await loadImage(capturedDocumentBlob);

        const canvas = document.createElement("canvas");

        canvas.width = image.height;
        canvas.height = image.width;

        const ctx = canvas.getContext("2d");

        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(Math.PI / 2);

        ctx.drawImage(
            image,
            -image.width / 2,
            -image.height / 2
        );

        const blob = await new Promise(resolve => {
            canvas.toBlob(resolve, "image/jpeg", 0.95);
        });

        if (blob) {
            capturedDocumentBlob = blob;
            showDocumentCapturePreview(blob);
        }

    } catch (error) {

        console.error(error);
        alert("फोटो Rotate नहीं हो सकी।");
    }
}


// START CROP

function startCapturedDocumentCrop() {

    const image = document.getElementById("documentCapturedImage");

    if (!image || !capturedDocumentBlob) return;

    if (typeof Cropper === "undefined") {
        alert("Crop सुविधा लोड नहीं हुई।");
        return;
    }

    if (documentCropper) {
        documentCropper.destroy();
        documentCropper = null;
    }

    documentCropMode = true;

    document.getElementById("documentEditTools").style.display = "none";
    document.getElementById("documentCropActions").style.display = "flex";

    documentCropper = new Cropper(image, {
        viewMode: 1,
        autoCropArea: 1,
        responsive: true,
        background: false
    });
}


// SAVE CROP

function saveCapturedDocumentCrop() {

    if (!documentCropper) return;

    const canvas = documentCropper.getCroppedCanvas({
        imageSmoothingEnabled: true,
        imageSmoothingQuality: "high"
    });

    if (!canvas) return;

    canvas.toBlob(blob => {

        if (!blob) return;

        capturedDocumentBlob = blob;

        if (documentCropper) {
            documentCropper.destroy();
            documentCropper = null;
        }

        showDocumentCapturePreview(blob);

    }, "image/jpeg", 0.95);
}


// CANCEL CROP

function cancelCapturedDocumentCrop() {

    if (documentCropper) {
        documentCropper.destroy();
        documentCropper = null;
    }

    documentCropMode = false;

    const image = document.getElementById("documentCapturedImage");

    if (image && capturedDocumentBlob) {
        showDocumentCapturePreview(capturedDocumentBlob);
    }
}


// RENDER PAGE THUMBNAILS

function renderDocumentPages() {

    const grid = document.getElementById("documentPagesGrid");
    const count = document.getElementById("documentPageCount");

    if (!grid) return;

    grid.innerHTML = "";

    if (count) {
        count.innerText = `${documentPages.length} Pages`;
    }

    if (!documentPages.length) {

        grid.innerHTML = `
            <div class="document-empty">
                अभी कोई फोटो नहीं जोड़ी गई है।
            </div>
        `;

        return;
    }

    documentPages.forEach((page, index) => {

        const card = document.createElement("div");

        card.className = "document-page-card";
        card.draggable = true;
        card.dataset.index = index;

        const img = document.createElement("img");

        img.src = page.objectURL;
        img.alt = `Page ${index + 1}`;
        img.className = "document-thumbnail";
        img.style.transform = `rotate(${page.rotation}deg)`;

        const title = document.createElement("div");

        title.className = "document-page-title";
        title.innerText = `Page ${index + 1}`;

        const controls = document.createElement("div");

        controls.className = "document-page-controls";

        controls.innerHTML = `
            <button type="button" onclick="moveDocumentPage(${index},-1)">↑</button>
            <button type="button" onclick="moveDocumentPage(${index},1)">↓</button>
            <button type="button" onclick="rotateDocumentPage(${index})">↻</button>
            <button type="button" onclick="cropDocumentPage(${index})">✂️</button>
            <button type="button" onclick="deleteDocumentPage(${index})">✕</button>
        `;

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(controls);

        card.addEventListener("dragstart", function (event) {
            draggedDocumentIndex = index;
            event.dataTransfer.effectAllowed = "move";
        });

        card.addEventListener("dragover", function (event) {
            event.preventDefault();
            card.classList.add("drag-over");
        });

        card.addEventListener("dragleave", function () {
            card.classList.remove("drag-over");
        });

        card.addEventListener("drop", function (event) {

            event.preventDefault();
            card.classList.remove("drag-over");

            if (draggedDocumentIndex === null ||
                draggedDocumentIndex === index) return;

            const moved = documentPages.splice(
                draggedDocumentIndex,
                1
            )[0];

            documentPages.splice(index, 0, moved);

            draggedDocumentIndex = null;

            renderDocumentPages();
        });

        card.addEventListener("dragend", function () {

            draggedDocumentIndex = null;

            document.querySelectorAll(".document-page-card")
                .forEach(item => item.classList.remove("drag-over"));
        });

        grid.appendChild(card);
    });
}


// MOVE PAGE

function moveDocumentPage(index, direction) {

    const newIndex = index + direction;

    if (newIndex < 0 || newIndex >= documentPages.length) return;

    const temp = documentPages[index];

    documentPages[index] = documentPages[newIndex];
    documentPages[newIndex] = temp;

    renderDocumentPages();
}


// ROTATE PAGE

function rotateDocumentPage(index) {

    const page = documentPages[index];

    if (!page) return;

    page.rotation = (page.rotation + 90) % 360;

    renderDocumentPages();
}


// DELETE PAGE

function deleteDocumentPage(index) {

    if (!documentPages[index]) return;

    if (!confirm("क्या आप यह पेज हटाना चाहते हैं?")) return;

    URL.revokeObjectURL(documentPages[index].objectURL);

    documentPages.splice(index, 1);

    renderDocumentPages();
}


// CROP EXISTING PAGE

async function cropDocumentPage(index) {

    const page = documentPages[index];

    if (!page) return;

    const modal = document.getElementById("documentCropModal");
    const image = document.getElementById("documentCropImage");

    if (!modal || !image) {
        alert("Crop सुविधा उपलब्ध नहीं है।");
        return;
    }

    if (documentCropper) {
        documentCropper.destroy();
        documentCropper = null;
    }

    image.onload = function () {

        if (typeof Cropper === "undefined") {
            alert("Cropper Library लोड नहीं हुई।");
            return;
        }

        documentCropper = new Cropper(image, {
            viewMode: 1,
            autoCropArea: 1
        });
    };

    image.src = page.objectURL;

    modal.style.display = "flex";

    window.currentDocumentCropIndex = index;
}


// SAVE EXISTING PAGE CROP

function saveDocumentCrop() {

    if (!documentCropper) {
        alert("पहले Crop क्षेत्र चुनें।");
        return;
    }

    const index = window.currentDocumentCropIndex;

    const canvas = documentCropper.getCroppedCanvas();

    if (!canvas) return;

    canvas.toBlob(blob => {

        if (!blob) return;

        const page = documentPages[index];

        if (!page) return;

        URL.revokeObjectURL(page.objectURL);

        page.blob = blob;
        page.objectURL = URL.createObjectURL(blob);
        page.rotation = 0;

        closeDocumentCrop();

        renderDocumentPages();

    }, "image/jpeg", 0.95);
}


// CLOSE EXISTING PAGE CROP

function closeDocumentCrop() {

    if (documentCropper) {
        documentCropper.destroy();
        documentCropper = null;
    }

    const modal = document.getElementById("documentCropModal");

    if (modal) modal.style.display = "none";
}


function cancelDocumentCrop() {
    closeDocumentCrop();
}


// CREATE PDF

async function createDocumentPDF() {

    const status = document.getElementById("documentStatus");

    if (!documentPages.length) {
        if (status) status.innerText = "पहले फोटो जोड़ें।";
        return;
    }

    if (typeof PDFLib === "undefined") {
        if (status) status.innerText = "PDF Library उपलब्ध नहीं है।";
        return;
    }

    try {

        if (status) status.innerText = "PDF बनाई जा रही है...";

        const pdf = await PDFLib.PDFDocument.create();

        const pageSize =
            document.getElementById("documentPageSize")?.value || "A4";

        const quality =
            Number(document.getElementById("documentQuality")?.value || 0.92);

        const A4_WIDTH = 595.28;
        const A4_HEIGHT = 841.89;

        for (const pageData of documentPages) {

            const image = await loadImage(pageData.blob);

            const rotation = pageData.rotation || 0;

            const canvas = document.createElement("canvas");

            const sideways = rotation === 90 || rotation === 270;

            canvas.width = sideways ? image.height : image.width;
            canvas.height = sideways ? image.width : image.height;

            const ctx = canvas.getContext("2d");

            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate(rotation * Math.PI / 180);

            ctx.drawImage(image, -image.width / 2, -image.height / 2);

            const convertedBlob = await new Promise(resolve => {
                canvas.toBlob(resolve, "image/jpeg", quality);
            });

            if (!convertedBlob) {
                throw new Error("Image conversion failed");
            }

            const embedded = await pdf.embedJpg(
                await convertedBlob.arrayBuffer()
            );

            let pageWidth = A4_WIDTH;
            let pageHeight = A4_HEIGHT;

            if (pageSize === "Original") {
                pageWidth = embedded.width;
                pageHeight = embedded.height;
            }

            const pdfPage = pdf.addPage([pageWidth, pageHeight]);

            const margin = pageSize === "Original" ? 0 : 20;

            const maxWidth = pageWidth - margin * 2;
            const maxHeight = pageHeight - margin * 2;

            const scale = Math.min(
                maxWidth / embedded.width,
                maxHeight / embedded.height
            );

            const drawWidth = embedded.width * scale;
            const drawHeight = embedded.height * scale;

            pdfPage.drawImage(embedded, {
                x: (pageWidth - drawWidth) / 2,
                y: (pageHeight - drawHeight) / 2,
                width: drawWidth,
                height: drawHeight
            });
        }

        const bytes = await pdf.save();

        const blob = new Blob([bytes], {
            type: "application/pdf"
        });

        if (documentPreviewURL) {
            URL.revokeObjectURL(documentPreviewURL);
        }

        documentPreviewURL = URL.createObjectURL(blob);

        const frame = document.getElementById("documentPreviewFrame");
        const modal = document.getElementById("documentPreviewModal");

        if (frame) frame.src = documentPreviewURL;
        if (modal) modal.style.display = "flex";

        window.generatedDocumentPDF = blob;

        if (status) status.innerText = "PDF तैयार है।";

    } catch (error) {

        console.error(error);

        if (status) {
            status.innerText = "PDF नहीं बन सकी। कृपया दूसरी फोटो से प्रयास करें।";
        }
    }
}


// SAVE PDF

function saveDocumentPDF() {

    const blob = window.generatedDocumentPDF;

    if (!blob) {
        alert("पहले PDF बनाएं।");
        return;
    }

    let filename =
        document.getElementById("documentPdfName")?.value.trim()
        || "My-Document";

    filename = filename.replace(/[\\/:*?"<>|]/g, "-");

    if (!filename.toLowerCase().endsWith(".pdf")) {
        filename += ".pdf";
    }

    downloadImageBlob(blob, filename);
}


// CLOSE PDF PREVIEW

function closeDocumentPreview() {

    const modal = document.getElementById("documentPreviewModal");
    const frame = document.getElementById("documentPreviewFrame");

    if (modal) modal.style.display = "none";
    if (frame) frame.src = "about:blank";

    if (documentPreviewURL) {
        URL.revokeObjectURL(documentPreviewURL);
        documentPreviewURL = null;
    }
}


// ============================================
// 11. AI HELPER TOOLS
// ============================================

function setAIOutput(element, text) {

    if (!element) return;

    if ("value" in element) {
        element.value = text;
    } else {
        element.textContent = text;
    }
}


function generateWriting() {

    const type = document.getElementById("writerType").value;
    const language = document.getElementById("writerLanguage").value;
    const topic = document.getElementById("writerTopic").value.trim();
    const details = document.getElementById("writerDetails").value.trim();
    const output = document.getElementById("writerOutput");

    if (!topic) {
        setAIOutput(output, "कृपया विषय लिखें।");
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

    setAIOutput(
        output,
        headings[type] + topic + "\n\n" +
        intro[type] +
        (details || topic) +
        (hindi ? "\n\nधन्यवाद।\nसादर।" : "\n\nThank you.\nRegards.")
    );
}


function summarizeText() {

    const text = document.getElementById("summaryInput").value.trim();
    const length = document.getElementById("summaryLength").value;
    const output = document.getElementById("summaryOutput");

    if (!text) {
        setAIOutput(output, "कृपया टेक्स्ट डालें।");
        return;
    }

    const sentences = text.match(/[^.!?।]+[.!?।]?/g) || [text];

    const count = length === "short" ? 2 : length === "medium" ? 4 : 6;

    setAIOutput(output, sentences.slice(0, count).join(" ").trim());
}


function generateCaption() {

    const topic = document.getElementById("captionTopic").value.trim();
    const language = document.getElementById("captionLanguage").value;
    const style = document.getElementById("captionStyle").value;
    const output = document.getElementById("captionOutput");

    if (!topic) {
        setAIOutput(output, "कृपया विषय लिखें।");
        return;
    }

    if (language === "hi") {

        setAIOutput(output,
            style === "funny"
                ? `${topic} के साथ थोड़ा मजाक और ढेर सारी मस्ती! 😄`
                : style === "professional"
                    ? `${topic} — मेहनत, समर्पण और सफलता की एक नई पहचान।`
                    : `${topic} के खूबसूरत पल हमेशा याद रहेंगे। ❤️`
        );

    } else {

        setAIOutput(output,
            style === "funny"
                ? `A little fun and lots of memories with ${topic}! 😄`
                : style === "professional"
                    ? `${topic} — A symbol of dedication, hard work and success.`
                    : `Beautiful moments with ${topic}. Making memories! ❤️`
        );
    }
}


function generatePrompt() {

    const topic = document.getElementById("promptTopic").value.trim();
    const language = document.getElementById("promptLanguage").value;
    const output = document.getElementById("promptOutput");

    if (!topic) {
        setAIOutput(output, "कृपया विषय लिखें।");
        return;
    }

    setAIOutput(output,
        language === "hi"
            ? `${topic} पर एक उच्च गुणवत्ता वाला, आकर्षक और विस्तृत परिणाम तैयार करें। स्पष्ट विवरण, सुंदर डिजाइन और पेशेवर प्रस्तुति का ध्यान रखें।`
            : `Create a high-quality, attractive and detailed result about ${topic}. Use clear details, beautiful design and professional presentation.`
    );
}


function copyAIOutput(id) {

    const element = document.getElementById(id);

    if (!element) {
        alert("कॉपी करने के लिए टेक्स्ट उपलब्ध नहीं है।");
        return;
    }

    const value = element.value || element.textContent || "";

    if (!value.trim()) {
        alert("कॉपी करने के लिए टेक्स्ट उपलब्ध नहीं है।");
        return;
    }

    navigator.clipboard.writeText(value)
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
// 12. GPS CAMERA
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

    gpsFacingMode = gpsFacingMode === "environment" ? "user" : "environment";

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
        ctx.fillRect(0, height - boxHeight, width, boxHeight);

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

        ctx.fillText("📍 " + gpsPlaceName, left, y, width * 0.92);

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

        ctx.fillText("Date: " + date + "   Time: " + time, left, y);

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
