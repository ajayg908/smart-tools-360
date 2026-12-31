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
        calculators: document.getElementById("calculators"),
        text: document.getElementById("text-tools"),
        about: document.getElementById("about")
    };

    if (tab === "poster" || tab === "ai") {
        alert(
            tab === "poster"
                ? "Poster Maker is coming soon!"
                : "AI Tools are coming soon!"
        );
        return;
    }

    if (tab !== "home" && tab !== "about" && !sections[tab]) {
        tab = "home";
    }

    currentTab = tab;

    // Header always visible
    if (header) header.style.display = "flex";

    // Hide all sections
    if (hero) hero.style.display = "none";
    if (home) home.style.display = "none";
    if (footer) footer.style.display = "none";

    Object.values(sections).forEach(section => {
        if (section) section.style.display = "none";
    });

    // Show selected section
    if (tab === "home") {

        if (hero) hero.style.display = "block";
        if (home) home.style.display = "block";
        if (footer) footer.style.display = "block";

    } else if (tab === "about") {

        sections.about.style.display = "block";

    } else {

        sections[tab].style.display = "block";
    }

    // Back button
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

    const dob = document.getElementById("dob").value;
    const result = document.getElementById("ageResult");

    if (!dob) {
        result.innerText = "Please select your date of birth.";
        return;
    }

    const birthDate = new Date(dob + "T00:00:00");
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

    const obtained = Number(
        document.getElementById("obtained").value
    );

    const total = Number(
        document.getElementById("total").value
    );

    const result = document.getElementById("percentageResult");

    if (
        document.getElementById("obtained").value === "" ||
        document.getElementById("total").value === "" ||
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

    const amount = Number(amountInput.value);

    const rate = Number(
        document.getElementById("gstRate").value
    );

    const result = document.getElementById("gstResult");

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

    const loan = Number(loanInput.value);
    const annualInterest = Number(interestInput.value);
    const years = Number(yearsInput.value);

    const result = document.getElementById("emiResult");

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

        emi =
            loan * monthlyRate * power / (power - 1);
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

        const files = document.getElementById("mergeFiles").files;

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

        document.getElementById("mergeResult").innerText =
            "PDF files merged successfully!";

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

        const file = document.getElementById("splitFile").files[0];

        const pageNumber = Number(
            document.getElementById("splitPage").value
        );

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

        document.getElementById("splitResult").innerText =
            "Page extracted successfully!";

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

        const file = document.getElementById("compressFile").files[0];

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

        document.getElementById("compressResult").innerText =
            "PDF optimized. Image-heavy files may not shrink significantly.";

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

        const file = document.getElementById("pdfImageFile").files[0];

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

        const files = document.getElementById("imageFiles").files;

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

        document.getElementById("imagePDFResult").innerText =
            "PDF created successfully!";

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

    const file = document.getElementById("compressImage").files[0];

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

    const file = document.getElementById("resizeImage").files[0];

    const width = Number(
        document.getElementById("resizeWidth").value
    );

    const height = Number(
        document.getElementById("resizeHeight").value
    );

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

    const file = document.getElementById("convertImage").files[0];

    const format = document.getElementById("convertFormat").value;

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

            document.getElementById("passportStatus").innerText =
                "Photo uploaded successfully!";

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

                downloadImageBlob(blob, "passport-photo.jpg");

                status.innerText = "Passport photo created!";

            }, "image/jpeg", 0.95);

            return;
        }

        let sheetCanvas = document.createElement("canvas");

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

            downloadImageBlob(blob, "passport-photo-sheet.jpg");

            status.innerText = "Passport photo sheet created!";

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

    // Best-effort background segmentation
    if (typeof SelfieSegmentation !== "undefined") {

        try {

            const segmentation = new SelfieSegmentation({

                locateFile: file =>
                    `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/${file}`

            });

            segmentation.setOptions({
                modelSelection: 1
            });

            const maskCanvas = document.createElement("canvas");

            maskCanvas.width = image.width;
            maskCanvas.height = image.height;

            const maskContext = maskCanvas.getContext("2d");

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

            await segmentation.close();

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

    const text = document.getElementById("qrText").value.trim();

    const result = document.getElementById("qrResult");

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

        result.innerText = "Starting camera...";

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

                result.innerText = "Scanned: " + decodedText;

                stopQRScanner();

            },

            errorMessage => {
                // Normal scanning attempts may report no QR found.
            }

        );

        result.innerText = "Camera started. Scan a QR code.";

    } catch (error) {

        result.innerText = "Camera could not start.";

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

    const text = document.getElementById("textInput").value;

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

    document.getElementById("textStats").innerText =
        `Words: ${words} | Characters: ${characters} | शब्द: ${words} | अक्षर: ${characters}`;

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

    input.value = input.value
        .split("\n")
        .map(line => line.replace(/[ \t]+/g, " ").trim())
        .join("\n");

    updateTextStats();

}


function clearText() {

    document.getElementById("textInput").value = "";

    updateTextStats();

}


// ============================================
// 21. TEXT TO PDF
// ============================================

async function downloadTextPDF() {

    const text = document.getElementById("textInput").value;

    if (!text.trim()) {

        alert("Please enter some text first.");

        return;

    }

    // Browser print supports Hindi and English.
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
// 22. INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", function() {

    showTab("home");

    updateTextStats();

    console.log("Smart Tools 360 loaded successfully!");

});


// ============================================
// END OF SMART TOOLS 360
// ============================================
