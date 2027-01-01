// ============================================
// SMART TOOLS 360 - COMPLETE JAVASCRIPT
// ============================================

// ============================================
// 1. HOME NAVIGATION
// ============================================

let currentTab = "home";

function showTab(tab) {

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

    if (tab !== "home" && !sections[tab]) {
        tab = "home";
    }

    // दूसरे टैब पर जाने पर GPS कैमरा बंद करें
    if (currentTab === "gps" && tab !== "gps") {
        stopGPSCamera();
    }

    currentTab = tab;

    if (header) header.style.display = "flex";

    if (hero) hero.style.display = "none";
    if (home) home.style.display = "none";
    if (footer) footer.style.display = "none";

    Object.values(sections).forEach(section => {
        if (section) section.style.display = "none";
    });

    if (tab === "home") {

        if (hero) hero.style.display = "block";
        if (home) home.style.display = "block";
        if (footer) footer.style.display = "block";

    } else {

        if (sections[tab]) {
            sections[tab].style.display = "block";
        }

    }

    if (backButton) {
        backButton.style.display =
            tab === "home" ? "none" : "inline-block";
    }

    try {
        localStorage.setItem("smartToolsTab", tab);
    } catch (error) {
        console.log("Storage unavailable");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// ============================================
// 2. SEARCH TOOLS
// ============================================

const searchBox = document.querySelector(".hero input");

if (searchBox) {

    searchBox.addEventListener("input", function () {

        const searchText = searchBox.value.toLowerCase().trim();

        const toolCards = document.querySelectorAll(
            ".tools-grid .tool-card"
        );

        toolCards.forEach(card => {

            const toolName = card.innerText.toLowerCase();

            card.style.display =
                toolName.includes(searchText) ? "" : "none";

        });

    });

}

// ============================================
// 3. AGE CALCULATOR
// ============================================

function calculateAge() {

    const dob = document.getElementById("dob");
    const result = document.getElementById("ageResult");

    if (!dob || !result) return;

    if (!dob.value) {
        result.innerText = "Please select your date of birth.";
        return;
    }

    const birthDate = new Date(dob.value + "T00:00:00");
    const today = new Date();

    if (birthDate > today) {
        result.innerText = "Date of birth cannot be in the future.";
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {

        months--;

        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );

        days += previousMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerText =
        `Age: ${years} Years, ${months} Months, ${days} Days`;

}

// ============================================
// 4. PERCENTAGE CALCULATOR
// ============================================

function calculatePercentage() {

    const obtainedInput = document.getElementById("obtained");
    const totalInput = document.getElementById("total");
    const result = document.getElementById("percentageResult");

    if (!obtainedInput || !totalInput || !result) return;

    const obtained = Number(obtainedInput.value);
    const total = Number(totalInput.value);

    if (
        obtainedInput.value === "" ||
        totalInput.value === "" ||
        total <= 0 ||
        obtained < 0 ||
        obtained > total
    ) {
        result.innerText = "Please enter valid marks.";
        return;
    }

    const percentage = (obtained / total) * 100;

    result.innerText =
        "Percentage: " + percentage.toFixed(2) + "%";

}

// ============================================
// 5. GST CALCULATOR
// ============================================

function calculateGST() {

    const amountInput = document.getElementById("amount");
    const rateInput = document.getElementById("gstRate");
    const result = document.getElementById("gstResult");

    if (!amountInput || !rateInput || !result) return;

    const amount = Number(amountInput.value);
    const rate = Number(rateInput.value);

    if (amountInput.value === "" || amount < 0) {
        result.innerText = "Please enter a valid amount.";
        return;
    }

    const gst = amount * rate / 100;
    const total = amount + gst;

    result.innerText =
        `GST Amount: ₹${gst.toFixed(2)} | Total: ₹${total.toFixed(2)}`;

}

// ============================================
// 6. EMI CALCULATOR
// ============================================

function calculateEMI() {

    const loanInput = document.getElementById("loan");
    const interestInput = document.getElementById("interest");
    const yearsInput = document.getElementById("years");
    const result = document.getElementById("emiResult");

    if (!loanInput || !interestInput || !yearsInput || !result) return;

    const loan = Number(loanInput.value);
    const annualInterest = Number(interestInput.value);
    const years = Number(yearsInput.value);

    if (
        loanInput.value === "" ||
        interestInput.value === "" ||
        yearsInput.value === "" ||
        loan <= 0 ||
        annualInterest < 0 ||
        years <= 0
    ) {
        result.innerText = "Please enter valid loan details.";
        return;
    }

    const monthlyRate = annualInterest / 12 / 100;
    const months = years * 12;

    let emi;

    if (monthlyRate === 0) {

        emi = loan / months;

    } else {

        const power = Math.pow(1 + monthlyRate, months);

        emi = loan * monthlyRate * power / (power - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - loan;

    result.innerText =
        `Monthly EMI: ₹${emi.toFixed(2)}

Total Interest: ₹${totalInterest.toFixed(2)}
Total Payment: ₹${totalPayment.toFixed(2)}`;

}

// ============================================
// 7. PDF.JS SETUP
// ============================================

if (typeof pdfjsLib !== "undefined") {

    pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

}

// ============================================
// PDF DOWNLOAD HELPER
// ============================================

function downloadPDF(bytes, fileName) {

    const blob = new Blob(
        [bytes],
        { type: "application/pdf" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = fileName;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 2000);

}

// ============================================
// 8. MERGE PDF
// ============================================

async function mergePDF() {

    try {

        const input = document.getElementById("mergeFiles");

        if (!input) return;

        const files = input.files;

        if (files.length < 2) {
            alert("Please select at least two PDF files.");
            return;
        }

        const mergedPDF = await PDFLib.PDFDocument.create();

        for (const file of files) {

            const bytes = await file.arrayBuffer();

            const pdf = await PDFLib.PDFDocument.load(bytes);

            const pages = await mergedPDF.copyPages(
                pdf,
                pdf.getPageIndices()
            );

            pages.forEach(page => mergedPDF.addPage(page));
        }

        const result = await mergedPDF.save();

        downloadPDF(result, "merged.pdf");

        const output = document.getElementById("mergeResult");

        if (output) {
            output.innerText = "PDF files merged successfully!";
        }

    } catch (error) {

        alert("Unable to merge PDF. Please check your files.");
        console.error(error);

    }

}

// ============================================
// 9. SPLIT PDF
// ============================================

async function splitPDF() {

    try {

        const input = document.getElementById("splitFile");
        const pageInput = document.getElementById("splitPage");

        if (!input || !pageInput) return;

        const file = input.files[0];
        const pageNumber = Number(pageInput.value);

        if (!file || !pageNumber || pageNumber < 1) {
            alert("Select a PDF and enter a valid page number.");
            return;
        }

        const bytes = await file.arrayBuffer();

        const sourcePDF = await PDFLib.PDFDocument.load(bytes);

        const totalPages = sourcePDF.getPageCount();

        if (pageNumber > totalPages) {
            alert("Page number is greater than total PDF pages.");
            return;
        }

        const newPDF = await PDFLib.PDFDocument.create();

        const [page] = await newPDF.copyPages(
            sourcePDF,
            [pageNumber - 1]
        );

        newPDF.addPage(page);

        const result = await newPDF.save();

        downloadPDF(result, "split-page.pdf");

        const output = document.getElementById("splitResult");

        if (output) {
            output.innerText = "Page extracted successfully!";
        }

    } catch (error) {

        alert("Unable to split PDF.");
        console.error(error);

    }

}

// ============================================
// 10. COMPRESS / OPTIMIZE PDF
// ============================================

async function compressPDF() {

    try {

        const input = document.getElementById("compressFile");

        if (!input) return;

        const file = input.files[0];

        if (!file) {
            alert("Please select a PDF file.");
            return;
        }

        const bytes = await file.arrayBuffer();

        const pdf = await PDFLib.PDFDocument.load(bytes);

        const compressedBytes = await pdf.save({
            useObjectStreams: true
        });

        downloadPDF(compressedBytes, "optimized.pdf");

        const output = document.getElementById("compressResult");

        if (output) {
            output.innerText =
                "PDF optimized. Image-heavy files may not shrink significantly.";
        }

    } catch (error) {

        alert("Unable to optimize PDF.");
        console.error(error);

    }

}

// ============================================
// 11. PDF TO IMAGE
// ============================================

async function pdfToImage() {

    try {

        const input = document.getElementById("pdfImageFile");

        if (!input) return;

        const file = input.files[0];

        if (!file) {
            alert("Please select a PDF file.");
            return;
        }

        if (typeof pdfjsLib === "undefined") {
            alert("PDF library is not loaded.");
            return;
        }

        const bytes = await file.arrayBuffer();

        const pdf = await pdfjsLib.getDocument({
            data: bytes
        }).promise;

        const result = document.getElementById("pdfImageResult");

        if (!result) return;

        result.innerHTML = "";

        for (let i = 1; i <= pdf.numPages; i++) {

            const page = await pdf.getPage(i);

            const viewport = page.getViewport({
                scale: 1.5
            });

            const canvas = document.createElement("canvas");

            const context = canvas.getContext("2d");

            canvas.width = viewport.width;
            canvas.height = viewport.height;

            await page.render({
                canvasContext: context,
                viewport: viewport
            }).promise;

            const image = document.createElement("img");

            image.src = canvas.toDataURL("image/jpeg", 0.9);

            image.style.width = "100%";
            image.style.marginTop = "12px";

            const download = document.createElement("a");

            download.href = image.src;
            download.download = `pdf-page-${i}.jpg`;
            download.innerText = `Download Page ${i}`;

            download.style.display = "block";
            download.style.margin = "10px 0";

            result.appendChild(image);
            result.appendChild(download);
        }

    } catch (error) {

        alert("Unable to convert PDF to image.");
        console.error(error);

    }

}

// ============================================
// 12. IMAGE TO PDF
// ============================================

async function imageToPDF() {

    try {

        const input = document.getElementById("imageFiles");

        if (!input) return;

        const files = input.files;

        if (!files.length) {
            alert("Please select images.");
            return;
        }

        const pdf = await PDFLib.PDFDocument.create();

        for (const file of files) {

            const bytes = await file.arrayBuffer();

            let image;

            if (file.type === "image/png") {

                image = await pdf.embedPng(bytes);

            } else if (
                file.type === "image/jpeg" ||
                file.type === "image/jpg"
            ) {

                image = await pdf.embedJpg(bytes);

            } else {

                const converted = await convertFileToJPG(file);

                image = await pdf.embedJpg(converted);
            }

            const page = pdf.addPage([
                image.width,
                image.height
            ]);

            page.drawImage(image, {
                x: 0,
                y: 0,
                width: image.width,
                height: image.height
            });
        }

        const result = await pdf.save();

        downloadPDF(result, "images-to-pdf.pdf");

        const output = document.getElementById("imagePDFResult");

        if (output) {
            output.innerText = "PDF created successfully!";
        }

    } catch (error) {

        alert("Unable to convert images to PDF.");
        console.error(error);

    }

}

// ============================================
// IMAGE TO JPG HELPER
// ============================================

function convertFileToJPG(file) {

    return new Promise((resolve, reject) => {

        const image = new Image();

        const url = URL.createObjectURL(file);

        image.onload = function () {

            const canvas = document.createElement("canvas");

            canvas.width = image.width;
            canvas.height = image.height;

            const context = canvas.getContext("2d");

            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, canvas.width, canvas.height);

            context.drawImage(image, 0, 0);

            canvas.toBlob(blob => {

                URL.revokeObjectURL(url);

                if (!blob) {
                    reject(new Error("Image conversion failed"));
                    return;
                }

                blob.arrayBuffer().then(resolve).catch(reject);

            }, "image/jpeg", 0.92);
        };

        image.onerror = function () {
            URL.revokeObjectURL(url);
            reject(new Error("Image loading failed"));
        };

        image.src = url;

    });

}

// ============================================
// 13. PHOTO COMPRESSOR
// ============================================

async function compressPhoto() {

    const input = document.getElementById("compressImage");

    if (!input) return;

    const file = input.files[0];

    if (!file) {
        alert("Please select a photo.");
        return;
    }

    try {

        const image = await loadImage(file);

        const canvas = document.createElement("canvas");

        canvas.width = image.width;
        canvas.height = image.height;

        canvas.getContext("2d").drawImage(image, 0, 0);

        canvas.toBlob(blob => {

            if (!blob) {
                alert("Photo compression failed.");
                return;
            }

            downloadImageBlob(blob, "compressed-photo.jpg");

        }, "image/jpeg", 0.65);

    } catch (error) {

        alert("Unable to compress photo.");
        console.error(error);

    }

}

// ============================================
// 14. PHOTO RESIZER
// ============================================

async function resizePhoto() {

    const input = document.getElementById("resizeImage");
    const widthInput = document.getElementById("resizeWidth");
    const heightInput = document.getElementById("resizeHeight");

    if (!input || !widthInput || !heightInput) return;

    const file = input.files[0];

    const width = Number(widthInput.value);
    const height = Number(heightInput.value);

    if (!file || width <= 0 || height <= 0) {
        alert("Select photo and enter valid dimensions.");
        return;
    }

    try {

        const image = await loadImage(file);

        const canvas = document.createElement("canvas");

        canvas.width = width;
        canvas.height = height;

        canvas.getContext("2d").drawImage(
            image,
            0,
            0,
            width,
            height
        );

        canvas.toBlob(blob => {

            if (blob) {
                downloadImageBlob(blob, "resized-photo.jpg");
            }

        }, "image/jpeg", 0.92);

    } catch (error) {

        alert("Unable to resize photo.");
        console.error(error);

    }

}

// ============================================
// 15. PHOTO CROPPER
// ============================================

let cropper = null;

const cropInput = document.getElementById("cropImage");
const cropPreview = document.getElementById("cropPreview");
const cropRatio = document.getElementById("cropRatio");

if (cropInput && cropPreview) {

    cropInput.addEventListener("change", function () {

        const file = this.files[0];

        if (!file) return;

        if (cropper) {
            cropper.destroy();
            cropper = null;
        }

        cropPreview.src = URL.createObjectURL(file);

        cropPreview.style.display = "block";

        cropPreview.onload = function () {

            if (typeof Cropper !== "undefined") {

                cropper = new Cropper(cropPreview, {
                    aspectRatio: NaN,
                    viewMode: 1,
                    autoCropArea: 0.8
                });

            }

        };

    });

}

if (cropRatio) {

    cropRatio.addEventListener("change", function () {

        if (cropper) {

            const ratio = this.value === "NaN"
                ? NaN
                : Number(this.value);

            cropper.setAspectRatio(ratio);
        }

    });

}

function cropPhoto() {

    if (!cropper) {
        alert("Please upload a photo first.");
        return;
    }

    const canvas = cropper.getCroppedCanvas();

    if (!canvas) {
        alert("Unable to crop photo.");
        return;
    }

    canvas.toBlob(blob => {

        if (blob) {
            downloadImageBlob(blob, "cropped-photo.jpg");
        }

    }, "image/jpeg", 0.95);

}

// ============================================
// 16. IMAGE FORMAT CONVERTER
// ============================================

async function convertImage() {

    const input = document.getElementById("convertImage");
    const formatInput = document.getElementById("convertFormat");

    if (!input || !formatInput) return;

    const file = input.files[0];
    const format = formatInput.value;

    if (!file) {
        alert("Please select an image.");
        return;
    }

    try {

        const image = await loadImage(file);

        const canvas = document.createElement("canvas");

        canvas.width = image.width;
        canvas.height = image.height;

        canvas.getContext("2d").drawImage(image, 0, 0);

        canvas.toBlob(blob => {

            if (!blob) {
                alert("Image conversion failed.");
                return;
            }

            const extension = format.split("/")[1];

            downloadImageBlob(
                blob,
                "converted-image." + extension
            );

        }, format, 0.92);

    } catch (error) {

        alert("Unable to convert image.");
        console.error(error);

    }

}

// ============================================
// IMAGE HELPER FUNCTIONS
// ============================================

function loadImage(file) {

    return new Promise((resolve, reject) => {

        const image = new Image();

        const url = URL.createObjectURL(file);

        image.onload = function () {
            URL.revokeObjectURL(url);
            resolve(image);
        };

        image.onerror = function () {
            URL.revokeObjectURL(url);
            reject(new Error("Image could not be loaded"));
        };

        image.src = url;

    });

}

function downloadImageBlob(blob, fileName) {

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = fileName;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 2000);

}

// ============================================
// 17. PASSPORT PHOTO MAKER
// ============================================

let selfieSegmentation = null;
let passportPhotoImage = null;

const passportInput = document.getElementById("passportImage");

if (passportInput) {

    passportInput.addEventListener("change", async function () {

        const file = this.files[0];

        if (!file) return;

        try {

            let imageFile = file;

            if (
                file.type === "image/heic" ||
                file.type === "image/heif" ||
                file.name.toLowerCase().endsWith(".heic") ||
                file.name.toLowerCase().endsWith(".heif")
            ) {

                if (typeof heic2any === "undefined") {
                    alert("HEIC converter is not loaded.");
                    return;
                }

                const converted = await heic2any({
                    blob: file,
                    toType: "image/jpeg",
                    quality: 0.95
                });

                imageFile = Array.isArray(converted)
                    ? converted[0]
                    : converted;
            }

            passportPhotoImage = await loadImage(imageFile);

            const status = document.getElementById("passportStatus");

            if (status) {
                status.innerText = "Photo uploaded successfully!";
            }

        } catch (error) {

            alert("Unable to load photo.");
            console.error(error);

        }

    });

}

async function makePassportPhoto() {

    const status = document.getElementById("passportStatus");

    if (!passportPhotoImage) {
        alert("Please upload a photo first.");
        return;
    }

    if (!status) return;

    status.innerText = "Processing photo... Please wait.";

    try {

        const size = document.getElementById("passportSize").value;
        const background = document.getElementById("passportBg").value;
        const sheet = document.getElementById("passportSheet").value;

        const dimensions = {
            "3.5x4.5": [413, 531],
            "2x2": [600, 600],
            "3x4": [354, 472],
            "4x6": [472, 709]
        };

        const [width, height] = dimensions[size];

        const photoCanvas = await createPassportCanvas(
            passportPhotoImage,
            width,
            height,
            background
        );

        if (sheet === "single") {

            photoCanvas.toBlob(blob => {

                if (blob) {
                    downloadImageBlob(blob, "passport-photo.jpg");
                    status.innerText = "Passport photo created!";
                }

            }, "image/jpeg", 0.95);

            return;
        }

        const sheetCanvas = document.createElement("canvas");
        const ctx = sheetCanvas.getContext("2d");

        const margin = 30;
        const gap = 20;

        let columns;
        let rows;

        if (sheet === "4x6") {
            columns = 2;
            rows = 2;
        } else {
            columns = 3;
            rows = 4;
        }

        sheetCanvas.width =
            margin * 2 + columns * width + (columns - 1) * gap;

        sheetCanvas.height =
            margin * 2 + rows * height + (rows - 1) * gap;

        ctx.fillStyle = "#ffffff";

        ctx.fillRect(
            0,
            0,
            sheetCanvas.width,
            sheetCanvas.height
        );

        for (let row = 0; row < rows; row++) {

            for (let col = 0; col < columns; col++) {

                ctx.drawImage(
                    photoCanvas,
                    margin + col * (width + gap),
                    margin + row * (height + gap)
                );

            }

        }

        sheetCanvas.toBlob(blob => {

            if (blob) {
                downloadImageBlob(blob, "passport-photo-sheet.jpg");
                status.innerText = "Passport photo sheet created!";
            }

        }, "image/jpeg", 0.95);

    } catch (error) {

        status.innerText = "Photo creation failed.";

        alert("Unable to create passport photo.");

        console.error(error);

    }

}

async function createPassportCanvas(image, width, height, background) {

    const canvas = document.createElement("canvas");

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");

    const outputRatio = width / height;
    const imageRatio = image.width / image.height;

    let sx = 0;
    let sy = 0;
    let sw = image.width;
    let sh = image.height;

    if (imageRatio > outputRatio) {

        sw = image.height * outputRatio;
        sx = (image.width - sw) / 2;

    } else {

        sh = image.width / outputRatio;
        sy = (image.height - sh) / 2;

    }

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);

    if (typeof SelfieSegmentation !== "undefined") {

        let segmentation = null;

        try {

            segmentation = new SelfieSegmentation({

                locateFile: file =>
                    `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/${file}`

            });

            segmentation.setOptions({
                modelSelection: 1
            });

            const maskResult = await new Promise((resolve, reject) => {

                let finished = false;

                segmentation.onResults(results => {

                    if (!finished) {
                        finished = true;
                        resolve(results);
                    }

                });

                try {

                    const sendResult = segmentation.send({
                        image: image
                    });

                    if (
                        sendResult &&
                        typeof sendResult.catch === "function"
                    ) {
                        sendResult.catch(reject);
                    }

                } catch (error) {
                    reject(error);
                }

                setTimeout(() => {

                    if (!finished) {
                        reject(new Error("Segmentation timed out"));
                    }

                }, 20000);

            });

            const maskCanvas = document.createElement("canvas");

            maskCanvas.width = image.width;
            maskCanvas.height = image.height;

            const maskContext = maskCanvas.getContext("2d");

            maskContext.drawImage(
                maskResult.segmentationMask,
                0,
                0,
                image.width,
                image.height
            );

            const personCanvas = document.createElement("canvas");

            personCanvas.width = image.width;
            personCanvas.height = image.height;

            const personContext = personCanvas.getContext("2d");

            personContext.drawImage(image, 0, 0);

            personContext.globalCompositeOperation = "destination-in";

            personContext.drawImage(maskCanvas, 0, 0);

            ctx.drawImage(
                personCanvas,
                sx,
                sy,
                sw,
                sh,
                0,
                0,
                width,
                height
            );

        } catch (error) {

            console.warn(
                "Background removal unavailable; using original photo.",
                error
            );

            ctx.fillStyle = background;
            ctx.fillRect(0, 0, width, height);

            ctx.drawImage(
                image,
                sx,
                sy,
                sw,
                sh,
                0,
                0,
                width,
                height
            );

        } finally {

            if (segmentation) {
                try {
                    await segmentation.close();
                } catch (error) {
                    console.log("Segmentation cleanup skipped.");
                }
            }

        }

    } else {

        ctx.drawImage(
            image,
            sx,
            sy,
            sw,
            sh,
            0,
            0,
            width,
            height
        );

    }

    return canvas;

}

// ============================================
// 18. QR CODE GENERATOR
// ============================================

let qrCodeObject = null;

function generateQR() {

    const input = document.getElementById("qrText");
    const result = document.getElementById("qrResult");

    if (!input || !result) return;

    const text = input.value.trim();

    if (!text) {
        alert("Please enter text or URL.");
        return;
    }

    if (typeof QRCode === "undefined") {
        alert("QR library is not loaded.");
        return;
    }

    result.innerHTML = "";

    qrCodeObject = new QRCode(result, {
        text: text,
        width: 220,
        height: 220,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });

}

function downloadQR() {

    const result = document.getElementById("qrResult");

    if (!result) return;

    const image = result.querySelector("img");
    const canvas = result.querySelector("canvas");

    let imageURL = "";

    if (image && image.src) {
        imageURL = image.src;
    } else if (canvas) {
        imageURL = canvas.toDataURL("image/png");
    }

    if (!imageURL) {
        alert("Please generate QR code first.");
        return;
    }

    const link = document.createElement("a");

    link.href = imageURL;
    link.download = "smart-tools-qr.png";

    document.body.appendChild(link);
    link.click();
    link.remove();

}

// ============================================
// 19. QR CODE SCANNER
// ============================================

let html5QrCode = null;

async function startQRScanner() {

    const result = document.getElementById("qrScanResult");

    if (typeof Html5Qrcode === "undefined") {
        alert("QR scanner library is not loaded.");
        return;
    }

    try {

        if (!html5QrCode) {
            html5QrCode = new Html5Qrcode("qr-reader");
        }

        if (html5QrCode.isScanning) {
            return;
        }

        if (result) {
            result.innerText = "Starting camera...";
        }

        await html5QrCode.start(

            { facingMode: "environment" },

            {
                fps: 10,
                qrbox: {
                    width: 220,
                    height: 220
                }
            },

            decodedText => {

                if (result) {
                    result.innerText = "Scanned: " + decodedText;
                }

                stopQRScanner();

            },

            errorMessage => {}

        );

        if (result) {
            result.innerText = "Camera started. Scan a QR code.";
        }

    } catch (error) {

        if (result) {
            result.innerText = "Camera could not start.";
        }

        alert(
            "Please allow camera permission and open the website using HTTPS."
        );

        console.error(error);

    }

}

async function stopQRScanner() {

    if (html5QrCode && html5QrCode.isScanning) {

        try {

            await html5QrCode.stop();
            html5QrCode.clear();

        } catch (error) {

            console.error("Scanner stop error:", error);

        }

    }

}

// ============================================
// 20. TEXT TOOLS
// ============================================

const textInput = document.getElementById("textInput");

if (textInput) {
    textInput.addEventListener("input", updateTextStats);
}

function updateTextStats() {

    const input = document.getElementById("textInput");
    const stats = document.getElementById("textStats");

    if (!input || !stats) return;

    const text = input.value;

    const words = text.trim()
        ? text.trim().split(/\s+/).length
        : 0;

    let characters;

    if (typeof Intl.Segmenter !== "undefined") {

        const segmenter = new Intl.Segmenter(
            undefined,
            { granularity: "grapheme" }
        );

        characters = Array.from(
            segmenter.segment(text)
        ).length;

    } else {

        characters = Array.from(text).length;

    }

    stats.innerText =
        `Words: ${words} | Characters: ${characters} | शब्द: ${words} | अक्षर: ${characters}`;

}

function convertUppercase() {

    const input = document.getElementById("textInput");

    if (!input) return;

    input.value = input.value.toUpperCase();

    updateTextStats();

}

function convertLowercase() {

    const input = document.getElementById("textInput");

    if (!input) return;

    input.value = input.value.toLowerCase();

    updateTextStats();

}

function removeExtraSpaces() {

    const input = document.getElementById("textInput");

    if (!input) return;

    input.value = input.value
        .split("\n")
        .map(line => line.replace(/[ \t]+/g, " ").trim())
        .join("\n");

    updateTextStats();

}

function clearText() {

    const input = document.getElementById("textInput");

    if (!input) return;

    input.value = "";

    updateTextStats();

}

// ============================================
// 21. TEXT TO PDF
// ============================================

async function downloadTextPDF() {

    const input = document.getElementById("textInput");

    if (!input) return;

    const text = input.value;

    if (!text.trim()) {
        alert("Please enter some text first.");
        return;
    }

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups to save your PDF.");
        return;
    }

    const safeText = escapeHTML(text);

    printWindow.document.open();

    printWindow.document.write(`

        <!DOCTYPE html>

        <html lang="hi">

        <head>

            <meta charset="UTF-8">

            <title>Smart Tools 360 - Text PDF</title>

            <link
                href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;700&display=swap"
                rel="stylesheet"
            >

            <style>

                body {
                    font-family: 'Noto Sans Devanagari', Arial, sans-serif;
                    padding: 30px;
                    color: #172b4d;
                    line-height: 1.8;
                    overflow-wrap: anywhere;
                }

                h2 {
                    color: #1455c0;
                    margin-bottom: 20px;
                }

                .content {
                    white-space: pre-wrap;
                    overflow-wrap: anywhere;
                }

                @media print {
                    body {
                        padding: 15px;
                    }
                }

            </style>

        </head>

        <body>

            <h2>Smart Tools 360</h2>

            <div class="content">${safeText}</div>

            <script>

                window.onload = async function() {

                    if (document.fonts && document.fonts.ready) {
                        await document.fonts.ready;
                    }

                    setTimeout(function() {
                        window.print();
                    }, 500);

                };

            <\/script>

        </body>

        </html>

    `);

    printWindow.document.close();

}

function escapeHTML(text) {

    return text.replace(/[&<>"']/g, function(character) {

        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return replacements[character];

    });

}

// ============================================
// 22. POSTER MAKER
// ============================================

let posterUploadedImage = null;

const posterImageInput = document.getElementById("posterImage");

if (posterImageInput) {

    posterImageInput.addEventListener("change", async function () {

        const file = this.files[0];

        if (!file) {
            posterUploadedImage = null;
            return;
        }

        try {

            posterUploadedImage = await loadImage(file);

            const status = document.getElementById("posterStatus");

            if (status) {
                status.innerText = "Photo uploaded successfully!";
            }

        } catch (error) {

            posterUploadedImage = null;

            alert("Unable to load poster image.");

            console.error(error);

        }

    });

}

function createPoster() {

    const canvas = document.getElementById("posterCanvas");

    if (!canvas) {
        alert("Poster canvas not found.");
        return;
    }

    const titleInput = document.getElementById("posterTitle");
    const messageInput = document.getElementById("posterMessage");
    const nameInput = document.getElementById("posterName");
    const backgroundInput = document.getElementById("posterBackground");
    const sizeInput = document.getElementById("posterSize");
    const status = document.getElementById("posterStatus");

    const title = titleInput ? titleInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";
    const name = nameInput ? nameInput.value.trim() : "";

    const background = backgroundInput
        ? backgroundInput.value
        : "#1455c0";

    const size = sizeInput ? sizeInput.value : "square";

    const sizes = {
        square: [1080, 1080],
        portrait: [1080, 1350],
        story: [1080, 1920],
        landscape: [1200, 628]
    };

    const dimensions = sizes[size] || sizes.square;

    const width = dimensions[0];
    const height = dimensions[1];

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");

    const gradient = ctx.createLinearGradient(
        0,
        0,
        width,
        height
    );

    gradient.addColorStop(0, background);
    gradient.addColorStop(1, "#101d45");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.globalAlpha = 0.12;
    ctx.fillStyle = "#ffffff";

    ctx.beginPath();
    ctx.arc(width * 0.85, height * 0.15, width * 0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(width * 0.08, height * 0.85, width * 0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 1;

    ctx.fillStyle = "#ffd43b";

    ctx.fillRect(
        width * 0.12,
        height * 0.07,
        width * 0.76,
        Math.max(5, width * 0.006)
    );

    let textStartY = height * 0.24;

    if (posterUploadedImage) {

        const photoSize = Math.min(width * 0.34, height * 0.22);

        const photoX = (width - photoSize) / 2;
        const photoY = height * 0.12;

        ctx.save();

        ctx.beginPath();

        ctx.arc(
            width / 2,
            photoY + photoSize / 2,
            photoSize / 2,
            0,
            Math.PI * 2
        );

        ctx.clip();

        drawImageCover(
            ctx,
            posterUploadedImage,
            photoX,
            photoY,
            photoSize,
            photoSize
        );

        ctx.restore();

        ctx.strokeStyle = "#ffd43b";
        ctx.lineWidth = Math.max(5, width * 0.008);

        ctx.beginPath();

        ctx.arc(
            width / 2,
            photoY + photoSize / 2,
            photoSize / 2,
            0,
            Math.PI * 2
        );

        ctx.stroke();

        textStartY = photoY + photoSize + height * 0.09;
    }

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#ffd43b";

    ctx.font =
        `bold ${Math.round(width * 0.075)}px "Noto Sans Devanagari", Arial, sans-serif`;

    const titleLines = wrapCanvasText(
        ctx,
        title || "आपका पोस्टर",
        width * 0.82
    );

    let currentY = textStartY;
    const titleLineHeight = height * 0.095;

    titleLines.forEach(line => {

        ctx.fillText(
            line,
            width / 2,
            currentY
        );

        currentY += titleLineHeight;

    });

    ctx.fillStyle = "#ffffff";

    ctx.font =
        `${Math.round(width * 0.038)}px "Noto Sans Devanagari", Arial, sans-serif`;

    const messageLines = wrapCanvasText(
        ctx,
        message || "यहाँ अपना संदेश लिखें",
        width * 0.78
    );

    currentY += height * 0.025;

    const messageLineHeight = height * 0.055;

    messageLines.forEach(line => {

        ctx.fillText(
            line,
            width / 2,
            currentY
        );

        currentY += messageLineHeight;

    });

    ctx.fillStyle = "#ffd43b";

    ctx.font =
        `bold ${Math.round(width * 0.042)}px "Noto Sans Devanagari", Arial, sans-serif`;

    ctx.fillText(
        name || "Smart Tools 360",
        width / 2,
        height * 0.91,
        width * 0.85
    );

    ctx.fillStyle = "#ffd43b";

    ctx.fillRect(
        width * 0.25,
        height * 0.95,
        width * 0.5,
        Math.max(4, width * 0.005)
    );

    if (status) {
        status.innerText = "Poster created successfully!";
    }

}

function drawImageCover(ctx, image, x, y, width, height) {

    const imageRatio = image.width / image.height;
    const boxRatio = width / height;

    let sx = 0;
    let sy = 0;
    let sw = image.width;
    let sh = image.height;

    if (imageRatio > boxRatio) {

        sw = image.height * boxRatio;
        sx = (image.width - sw) / 2;

    } else {

        sh = image.width / boxRatio;
        sy = (image.height - sh) / 2;

    }

    ctx.drawImage(
        image,
        sx,
        sy,
        sw,
        sh,
        x,
        y,
        width,
        height
    );

}

function wrapCanvasText(ctx, text, maxWidth) {

    const words = text.split(/\s+/);
    const lines = [];

    let line = "";

    words.forEach(word => {

        const testLine = line
            ? line + " " + word
            : word;

        if (
            ctx.measureText(testLine).width > maxWidth &&
            line
        ) {

            lines.push(line);
            line = word;

        } else {

            line = testLine;

        }

    });

    if (line) {
        lines.push(line);
    }

    return lines;

}

function downloadPoster() {

    const canvas = document.getElementById("posterCanvas");

    if (!canvas || !canvas.width || !canvas.height) {
        alert("Please create a poster first.");
        return;
    }

    canvas.toBlob(blob => {

        if (!blob) {
            alert("Unable to download poster.");
            return;
        }

        downloadImageBlob(blob, "smart-tools-poster.png");

        const status = document.getElementById("posterStatus");

        if (status) {
            status.innerText = "Poster downloaded successfully!";
        }

    }, "image/png");

}

// ============================================
// 23. AI WRITING ASSISTANT
// ============================================

function generateWriting() {

    const typeInput = document.getElementById("writerType");
    const languageInput = document.getElementById("writerLanguage");
    const topicInput = document.getElementById("writerTopic");
    const detailsInput = document.getElementById("writerDetails");
    const output = document.getElementById("writerOutput");

    if (!typeInput || !languageInput || !topicInput || !output) return;

    const type = typeInput.value;
    const language = languageInput.value;
    const topic = topicInput.value.trim();

    const details = detailsInput
        ? detailsInput.value.trim()
        : "";

    if (!topic) {
        output.innerText = "कृपया विषय लिखें।";
        return;
    }

    let result = "";

    if (language === "hi") {

        const templates = {

            letter:
                `सेवा में,\nसंबंधित अधिकारी महोदय,\n\nविषय: ${topic}\n\nमहोदय,\n\nसविनय निवेदन है कि ${details || topic}। अतः आपसे विनम्र अनुरोध है कि कृपया इस विषय पर आवश्यक कार्यवाही करने की कृपा करें।\n\nधन्यवाद।\n\nभवदीय,\nनाम: __________\nदिनांक: __________`,

            application:
                `सेवा में,\nश्रीमान अधिकारी महोदय,\n\nविषय: ${topic} हेतु आवेदन।\n\nमहोदय,\n\nसविनय निवेदन है कि ${details || topic}। कृपया मेरे आवेदन पर सहानुभूतिपूर्वक विचार करते हुए आवश्यक अनुमति/कार्यवाही प्रदान करने की कृपा करें।\n\nइसके लिए मैं आपका आभारी रहूँगा।\n\nसधन्यवाद,\nआवेदक: __________\nदिनांक: __________`,

            essay:
                `${topic}\n\nप्रस्तावना:\n${topic} हमारे जीवन का एक महत्वपूर्ण विषय है। इसका हमारे समाज और दैनिक जीवन पर विशेष प्रभाव पड़ता है।\n\nमुख्य विचार:\n${details || topic + " के विभिन्न पहलुओं को समझना आवश्यक है। इसके प्रति जागरूकता और सकारात्मक प्रयास बहुत महत्वपूर्ण हैं।"}\n\nउपसंहार:\nअंततः हमें इस विषय के महत्व को समझते हुए सकारात्मक कदम उठाने चाहिए।`,

            notice:
                `सूचना\n\nविषय: ${topic}\n\nसभी संबंधित व्यक्तियों को सूचित किया जाता है कि ${details || topic}। अतः सभी से अनुरोध है कि आवश्यक निर्देशों का पालन करें।\n\nदिनांक: __________\nहस्ताक्षर: __________`,

            speech:
                `आदरणीय अध्यक्ष महोदय, सम्मानित अतिथिगण एवं उपस्थित सभी साथियों,\n\nआज मैं ${topic} विषय पर अपने विचार प्रस्तुत करना चाहता हूँ।\n\n${details || "यह विषय हमारे लिए अत्यंत महत्वपूर्ण है। हमें इसके प्रति जागरूक रहना चाहिए और मिलकर सकारात्मक प्रयास करने चाहिए।"}\n\nआइए, हम सभी इस दिशा में अपना योगदान दें।\n\nधन्यवाद!`

        };

        result = templates[type] || templates.essay;

    } else {

        const templates = {

            letter:
                `To,\nThe Concerned Officer,\n\nSubject: ${topic}\n\nRespected Sir/Madam,\n\nI would like to respectfully bring to your attention that ${details || topic}. I kindly request you to look into this matter and take the necessary action.\n\nThank you.\n\nYours faithfully,\nName: __________\nDate: __________`,

            application:
                `To,\nThe Concerned Authority,\n\nSubject: Application regarding ${topic}\n\nRespected Sir/Madam,\n\nI respectfully submit that ${details || topic}. I request you to kindly consider my application and take the necessary action.\n\nThank you for your consideration.\n\nYours sincerely,\nName: __________\nDate: __________`,

            essay:
                `${topic}\n\nIntroduction:\n${topic} is an important subject in our daily life and society.\n\nMain Discussion:\n${details || "It is important to understand the different aspects of this topic. Awareness, cooperation and positive efforts can make a meaningful difference."}\n\nConclusion:\nWe should understand its importance and take positive steps towards improvement.`,

            notice:
                `NOTICE\n\nSubject: ${topic}\n\nThis is to inform all concerned that ${details || topic}. Everyone is requested to follow the necessary instructions.\n\nDate: __________\nSignature: __________`,

            speech:
                `Respected Chairperson, honoured guests and dear friends,\n\nToday I would like to share my thoughts on ${topic}.\n\n${details || "This is an important topic that deserves our attention. We should work together and take positive steps to make a difference."}\n\nThank you everyone!`

        };

        result = templates[type] || templates.essay;

    }

    output.innerText = result;

}

// ============================================
// 24. TEXT SUMMARIZER
// ============================================

function summarizeText() {

    const input = document.getElementById("summaryInput");
    const lengthInput = document.getElementById("summaryLength");
    const output = document.getElementById("summaryOutput");

    if (!input || !output) return;

    const text = input.value.trim();

    if (!text) {
        output.innerText = "कृपया पहले टेक्स्ट लिखें।";
        return;
    }

    const length = lengthInput
        ? lengthInput.value
        : "short";

    const sentences = text.match(/[^.!?।]+[.!?।]?/g) || [text];

    let count = 2;

    if (length === "medium") count = 4;
    if (length === "long") count = 6;

    const selected = sentences
        .map(sentence => sentence.trim())
        .filter(sentence => sentence.length > 0)
        .slice(0, count);

    output.innerText =
        "बेसिक सारांश:\n\n" + selected.join(" ") +
        "\n\nनोट: यह ब्राउज़र आधारित सरल सारांश है।";

}

// ============================================
// 25. SOCIAL MEDIA CAPTION GENERATOR
// ============================================

function generateCaption() {

    const topicInput = document.getElementById("captionTopic");
    const languageInput = document.getElementById("captionLanguage");
    const styleInput = document.getElementById("captionStyle");
    const output = document.getElementById("captionOutput");

    if (!topicInput || !output) return;

    const topic = topicInput.value.trim();

    const language = languageInput
        ? languageInput.value
        : "hi";

    const style = styleInput
        ? styleInput.value
        : "simple";

    if (!topic) {
        output.innerText = "कृपया विषय लिखें।";
        return;
    }

    let result = "";

    if (language === "hi") {

        if (style === "professional") {

            result =
                `${topic} के माध्यम से एक सकारात्मक संदेश देने का प्रयास।\n\nआइए, मिलकर बेहतर भविष्य की दिशा में आगे बढ़ें।\n\n#${topic.replace(/\s+/g, "")} #सकारात्मकता #नईशुरुआत`;

        } else if (style === "funny") {

            result =
                `${topic} का अपना ही मजा है! 😄\n\nहँसते रहिए, मुस्कुराते रहिए और खुशियाँ बाँटते रहिए। ❤️\n\n#मस्ती #खुशी #${topic.replace(/\s+/g, "")}`;

        } else {

            result =
                `${topic} ❤️\n\nछोटी-छोटी खुशियाँ ही जिंदगी को खूबसूरत बनाती हैं। 😊\n\n#खुशियाँ #जिंदगी #${topic.replace(/\s+/g, "")}`;

        }

    } else {

        if (style === "professional") {

            result =
                `${topic} – sharing a positive message and meaningful thoughts.\n\nLet's move forward together towards a better future.\n\n#${topic.replace(/\s+/g, "")} #Growth #Inspiration`;

        } else if (style === "funny") {

            result =
                `${topic} has its own special vibe! 😄\n\nKeep smiling, keep laughing and spread happiness. ❤️\n\n#Fun #Smile #${topic.replace(/\s+/g, "")}`;

        } else {

            result =
                `${topic} ❤️\n\nSmall moments make life beautiful. Enjoy every moment! 😊\n\n#Happiness #Life #${topic.replace(/\s+/g, "")}`;

        }

    }

    output.innerText = result;

}

// ============================================
// 26. AI PROMPT GENERATOR
// ============================================

function generatePrompt() {

    const topicInput = document.getElementById("promptTopic");
    const languageInput = document.getElementById("promptLanguage");
    const output = document.getElementById("promptOutput");

    if (!topicInput || !output) return;

    const topic = topicInput.value.trim();

    const language = languageInput
        ? languageInput.value
        : "en";

    if (!topic) {
        output.innerText = "कृपया विषय लिखें।";
        return;
    }

    if (language === "hi") {

        output.innerText =
            `आप एक विशेषज्ञ हैं। कृपया "${topic}" विषय पर विस्तृत, स्पष्ट और उपयोगी जानकारी तैयार करें।\n\nउत्तर सरल हिंदी भाषा में दें। आवश्यक उदाहरण, महत्वपूर्ण बिंदु और चरणबद्ध निर्देश शामिल करें। जानकारी व्यवस्थित और समझने में आसान होनी चाहिए।`;

    } else {

        output.innerText =
            `Act as an expert in "${topic}". Create a detailed, clear and useful response about this topic.\n\nUse simple language, include practical examples, important points and step-by-step instructions. Organize your answer with clear headings.`;

    }

}

// ============================================
// 27. COPY AI OUTPUT
// ============================================

async function copyAIOutput(id) {

    const output = document.getElementById(id);

    if (!output) return;

    const text = output.innerText || output.value || "";

    if (!text.trim()) {
        alert("There is no text to copy.");
        return;
    }

    try {

        if (navigator.clipboard && window.isSecureContext) {

            await navigator.clipboard.writeText(text);

        } else {

            const textarea = document.createElement("textarea");

            textarea.value = text;

            textarea.style.position = "fixed";
            textarea.style.opacity = "0";

            document.body.appendChild(textarea);

            textarea.select();

            const copied = document.execCommand("copy");

            textarea.remove();

            if (!copied) {
                throw new Error("Copy failed");
            }

        }

        alert("Text copied successfully!");

    } catch (error) {

        alert("Unable to copy. Please select and copy the text manually.");

        console.error(error);

    }

}

// ============================================
// 28. HINDI-ENGLISH TRANSLATOR
// ============================================

function openTranslator() {

    const input = document.getElementById("translateInput");
    const directionInput = document.getElementById("translateDirection");

    if (!input) return;

    const text = input.value.trim();

    if (!text) {
        alert("कृपया अनुवाद के लिए टेक्स्ट लिखें।");
        return;
    }

    const direction = directionInput
        ? directionInput.value
        : "hi-en";

    let source = "auto";
    let target = "en";

    if (direction === "hi-en") {
        source = "hi";
        target = "en";
    } else if (direction === "en-hi") {
        source = "en";
        target = "hi";
    }

    const url =
        "https://translate.google.com/?sl=" +
        encodeURIComponent(source) +
        "&tl=" +
        encodeURIComponent(target) +
        "&text=" +
        encodeURIComponent(text) +
        "&op=translate";

    window.open(url, "_blank", "noopener");

}

// ============================================
// 29. GPS CAMERA - FULL SCREEN VERSION
// ============================================

let gpsCameraStream = null;
let gpsCapturedBlob = null;
let gpsCurrentLocation = null;
let gpsFacingMode = "environment";
let gpsPlaceName = "Location unavailable";

// GET GPS LOCATION
function getGPSPosition() {

    return new Promise(resolve => {

        const status = document.getElementById("gpsStatus");

        if (!navigator.geolocation) {
            if (status) {
                status.innerText = "GPS सुविधा उपलब्ध नहीं है।";
            }
            resolve(null);
            return;
        }

        if (status) {
            status.innerText = "GPS लोकेशन प्राप्त हो रही है...";
        }

        navigator.geolocation.getCurrentPosition(

            position => {

                gpsCurrentLocation = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    accuracy: position.coords.accuracy
                };

                resolve(gpsCurrentLocation);

            },

            error => {

                gpsCurrentLocation = null;
                resolve(null);

            },

            {
                enableHighAccuracy: true,
                timeout: 20000,
                maximumAge: 0
            }

        );

    });

}

// GET PLACE NAME
async function getGPSPlaceName(latitude, longitude) {

    gpsPlaceName = "Place name unavailable";

    try {

        const url =
            "https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=" +
            encodeURIComponent(latitude) +
            "&lon=" +
            encodeURIComponent(longitude);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Location service error");
        }

        const data = await response.json();
        const address = data.address || {};

        const place =
            address.village ||
            address.town ||
            address.city ||
            address.suburb ||
            address.hamlet ||
            address.locality ||
            address.county ||
            "";

        const district =
            address.state_district ||
            address.district ||
            "";

        const state = address.state || "";

        const parts = [place, district, state]
            .filter((value, index, array) =>
                value && array.indexOf(value) === index
            );

        gpsPlaceName = parts.length
            ? parts.join(", ")
            : (data.display_name || "Place name unavailable");

        return gpsPlaceName;

    } catch (error) {

        console.log("Place name error:", error);
        return gpsPlaceName;

    }

}

// START CAMERA
async function startGPSCamera() {

    const video = document.getElementById("gpsVideo");
    const cameraView = document.getElementById("gpsCameraView");
    const previewView = document.getElementById("gpsPreviewView");
    const startPanel = document.getElementById("gpsStartPanel");
    const status = document.getElementById("gpsStatus");

    if (!video) {
        alert("GPS Camera HTML नहीं मिला।");
        return;
    }

    if (!navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia) {

        alert("Camera के लिए HTTPS वेबसाइट खोलें।");
        return;

    }

    try {

        stopGPSCamera();

        gpsCapturedBlob = null;

        if (previewView) previewView.style.display = "none";
        if (startPanel) startPanel.style.display = "none";
        if (cameraView) cameraView.style.display = "block";

        gpsPlaceName = "Location unavailable";

        gpsCameraStream =
            await navigator.mediaDevices.getUserMedia({

                video: {
                    facingMode: {
                        ideal: gpsFacingMode
                    }
                },

                audio: false

            });

        video.srcObject = gpsCameraStream;

        await video.play();

        if (status) {
            status.innerText = "कैमरा चालू है। GPS प्राप्त हो रहा है...";
        }

        getGPSPosition().then(async location => {

            if (location) {

                await getGPSPlaceName(
                    location.latitude,
                    location.longitude
                );

                if (status && gpsCameraStream) {
                    status.innerText =
                        "📍 " + gpsPlaceName + "\nGPS तैयार है।";
                }

            } else if (status && gpsCameraStream) {

                status.innerText =
                    "कैमरा चालू है। GPS उपलब्ध नहीं है।";

            }

        });

    } catch (error) {

        console.error(error);

        if (cameraView) cameraView.style.display = "none";
        if (startPanel) startPanel.style.display = "block";

        alert("कैमरा शुरू नहीं हुआ। Camera Permission Allow करें।");

    }

}

// SWITCH FRONT / BACK CAMERA
async function switchGPSCamera() {

    if (!gpsCameraStream) {
        alert("पहले कैमरा चालू करें।");
        return;
    }

    gpsFacingMode =
        gpsFacingMode === "environment"
            ? "user"
            : "environment";

    await startGPSCamera();

}

// STOP CAMERA
function stopGPSCamera() {

    if (gpsCameraStream) {

        gpsCameraStream.getTracks().forEach(track => {
            track.stop();
        });

        gpsCameraStream = null;

    }

    const video = document.getElementById("gpsVideo");

    if (video) {
        video.srcObject = null;
    }

}

// CLOSE CAMERA
function closeGPSCamera() {

    stopGPSCamera();

    const cameraView = document.getElementById("gpsCameraView");
    const previewView = document.getElementById("gpsPreviewView");
    const startPanel = document.getElementById("gpsStartPanel");

    if (cameraView) cameraView.style.display = "none";
    if (previewView) previewView.style.display = "none";
    if (startPanel) startPanel.style.display = "block";

}

// CAPTURE PHOTO
async function captureGPSPhoto() {

    const video = document.getElementById("gpsVideo");
    const canvas = document.getElementById("gpsCanvas");
    const status = document.getElementById("gpsStatus");

    if (!video || !canvas || !video.videoWidth) {
        alert("पहले कैमरा चालू करें।");
        return;
    }

    if (status) {
        status.innerText = "फोटो और GPS तैयार हो रहे हैं...";
    }

    const location = await getGPSPosition();

    if (location) {

        await getGPSPlaceName(
            location.latitude,
            location.longitude
        );

    } else {

        gpsPlaceName = "Location unavailable";

    }

    const width = video.videoWidth;
    const height = video.videoHeight;

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");

    // Camera photo
    ctx.save();

    // Front camera photo को mirror करें
    if (gpsFacingMode === "user") {
        ctx.translate(width, 0);
        ctx.scale(-1, 1);
    }

    ctx.drawImage(video, 0, 0, width, height);

    ctx.restore();

    // GPS INFORMATION PANEL
    const stampHeight = Math.max(190, height * 0.27);
    const padding = Math.max(15, width * 0.035);
    const fontSize = Math.max(15, width * 0.025);

    ctx.fillStyle = "rgba(0,0,0,0.82)";

    ctx.fillRect(
        0,
        height - stampHeight,
        width,
        stampHeight
    );

    const now = new Date();

    const date = now.toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });

    const time = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    const lines = [

        "SMART TOOLS 360 | GPS CAMERA",

        "Location: " + gpsPlaceName,

        location
            ? "Latitude: " + location.latitude.toFixed(6)
            : "Latitude: GPS unavailable",

        location
            ? "Longitude: " + location.longitude.toFixed(6)
            : "Longitude: GPS unavailable",

        "Date: " + date + " | Time: " + time + " IST"

    ];

    const lineGap = stampHeight / 6;

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    lines.forEach((line, index) => {

        ctx.font = index === 0
            ? `bold ${fontSize * 1.05}px Arial`
            : `${fontSize}px Arial`;

        ctx.fillStyle = index === 0
            ? "#ffd43b"
            : "#ffffff";

        let text = line;

        while (
            text.length > 10 &&
            ctx.measureText(text).width > width - padding * 2
        ) {
            text = text.slice(0, -1);
        }

        if (text !== line) {
            text = text.slice(0, -3) + "...";
        }

        ctx.fillText(
            text,
            padding,
            height - stampHeight + lineGap * (index + 0.8)
        );

    });

    canvas.toBlob(blob => {

        if (!blob) {

            if (status) {
                status.innerText = "फोटो तैयार नहीं हुई।";
            }

            return;

        }

        gpsCapturedBlob = blob;

        stopGPSCamera();

        const cameraView = document.getElementById("gpsCameraView");
        const previewView = document.getElementById("gpsPreviewView");

        if (cameraView) cameraView.style.display = "none";
        if (previewView) previewView.style.display = "block";

    }, "image/jpeg", 0.95);

}

// RETAKE PHOTO
function retakeGPSPhoto() {

    gpsCapturedBlob = null;

    startGPSCamera();

}

// DOWNLOAD PHOTO
function downloadGPSPhoto() {

    if (!gpsCapturedBlob) {
        alert("पहले फोटो लें।");
        return;
    }

    const url = URL.createObjectURL(gpsCapturedBlob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "GPS-Photo-" + Date.now() + ".jpg";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 3000);

}

// SHARE PHOTO
async function shareGPSPhoto() {

    if (!gpsCapturedBlob) {
        alert("पहले फोटो लें।");
        return;
    }

    const file = new File(
        [gpsCapturedBlob],
        "GPS-Photo.jpg",
        { type: "image/jpeg" }
    );

    try {

        if (
            navigator.share &&
            navigator.canShare &&
            navigator.canShare({ files: [file] })
        ) {

            await navigator.share({

                files: [file],
                title: "GPS Camera Photo",
                text: "Smart Tools 360 GPS Camera"

            });

        } else {

            downloadGPSPhoto();

            alert("फोटो डाउनलोड हो गई है।");

        }

    } catch (error) {

        if (error.name !== "AbortError") {
            console.error(error);
        }

    }

}

// ============================================
// 30. INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", function() {

    showTab("home");

    updateTextStats();

    console.log("Smart Tools 360 loaded successfully!");

});

// ============================================
// END OF SMART TOOLS 360
// ============================================
