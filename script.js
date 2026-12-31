// =====================================
// SMART TOOLS 360 - COMPLETE SCRIPT
// =====================================


// SEARCH TOOLS
const searchBox = document.querySelector(".hero input");

if (searchBox) {
    searchBox.addEventListener("input", function () {

        const searchText = searchBox.value.toLowerCase().trim();

        const toolCards = document.querySelectorAll(".tool-card");

        toolCards.forEach(function (card) {

            const toolName = card.innerText.toLowerCase();

            card.style.display =
                toolName.includes(searchText) ? "" : "none";

        });

    });
}


// =====================================
// AGE CALCULATOR
// =====================================

function calculateAge() {

    const dob = document.getElementById("dob").value;
    const result = document.getElementById("ageResult");

    if (!dob) {
        result.innerText = "Please select your date of birth.";
        return;
    }

    const birth = new Date(dob + "T00:00:00");
    const today = new Date();

    if (birth > today) {
        result.innerText = "Future date is not valid.";
        return;
    }

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
        months--;

        days += new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerText =
        years + " Years, " +
        months + " Months, " +
        days + " Days";
}


// =====================================
// PERCENTAGE CALCULATOR
// =====================================

function calculatePercentage() {

    const obtainedInput = document.getElementById("obtained");
    const totalInput = document.getElementById("total");
    const result = document.getElementById("percentageResult");

    const obtained = Number(obtainedInput.value);
    const total = Number(totalInput.value);

    if (
        obtainedInput.value === "" ||
        totalInput.value === "" ||
        obtained < 0 ||
        total <= 0 ||
        obtained > total
    ) {
        result.innerText = "Please enter valid marks.";
        return;
    }

    const percentage = (obtained / total) * 100;

    result.innerText =
        "Percentage: " + percentage.toFixed(2) + "%";
}


// =====================================
// GST CALCULATOR
// =====================================

function calculateGST() {

    const amountInput = document.getElementById("amount");
    const rateInput = document.getElementById("gstRate");
    const result = document.getElementById("gstResult");

    const amount = Number(amountInput.value);
    const rate = Number(rateInput.value);

    if (
        amountInput.value === "" ||
        rateInput.value === "" ||
        amount < 0 ||
        rate < 0
    ) {
        result.innerText = "Please enter valid amount and GST rate.";
        return;
    }

    const gst = amount * rate / 100;
    const total = amount + gst;

    result.innerText =
        "GST Amount: ₹" + gst.toFixed(2) +
        " | Total Amount: ₹" + total.toFixed(2);
}


// =====================================
// EMI CALCULATOR
// =====================================

function calculateEMI() {

    const loanInput = document.getElementById("loan");
    const interestInput = document.getElementById("interest");
    const yearsInput = document.getElementById("years");
    const result = document.getElementById("emiResult");

    const loan = Number(loanInput.value);
    const interest = Number(interestInput.value);
    const years = Number(yearsInput.value);

    if (
        loanInput.value === "" ||
        interestInput.value === "" ||
        yearsInput.value === "" ||
        loan <= 0 ||
        interest < 0 ||
        years <= 0
    ) {
        result.innerText = "Please enter valid loan details.";
        return;
    }

    const monthlyRate = interest / 12 / 100;
    const months = years * 12;

    let emi;

    if (monthlyRate === 0) {
        emi = loan / months;
    } else {
        emi = loan * monthlyRate *
            Math.pow(1 + monthlyRate, months) /
            (Math.pow(1 + monthlyRate, months) - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - loan;

    result.innerText =
        "Monthly EMI: ₹" + emi.toFixed(2) +
        " | Total Interest: ₹" + totalInterest.toFixed(2) +
        " | Total Payment: ₹" + totalPayment.toFixed(2);
}


// =====================================
// PDF WORKER SETUP
// =====================================

if (window.pdfjsLib) {

    pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

}


// =====================================
// DOWNLOAD HELPER
// =====================================

function downloadPDF(data, filename, type = "application/pdf") {

    const blob = new Blob([data], { type });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(function () {
        URL.revokeObjectURL(url);
    }, 3000);

}


// =====================================
// PDF MERGE
// =====================================

async function mergePDF() {

    const files = document.getElementById("mergeFiles").files;
    const result = document.getElementById("mergeResult");

    if (files.length < 2) {
        result.innerText = "Please select at least 2 PDF files.";
        return;
    }

    try {

        const merged = await PDFLib.PDFDocument.create();

        for (const file of files) {

            const bytes = await file.arrayBuffer();

            const pdf = await PDFLib.PDFDocument.load(bytes);

            const pages = await merged.copyPages(
                pdf,
                pdf.getPageIndices()
            );

            pages.forEach(page => merged.addPage(page));

        }

        const output = await merged.save();

        downloadPDF(output, "Merged-PDF.pdf");

        result.innerText = "PDF files merged successfully!";

    } catch (error) {

        console.error(error);

        result.innerText = "Error: PDF could not be merged.";

    }

}


// =====================================
// PDF SPLIT
// =====================================

async function splitPDF() {

    const file = document.getElementById("splitFile").files[0];

    const pageNumber = Number(
        document.getElementById("splitPage").value
    );

    const result = document.getElementById("splitResult");

    if (!file || !Number.isInteger(pageNumber) || pageNumber < 1) {
        result.innerText = "Select PDF and enter a valid page number.";
        return;
    }

    try {

        const pdf = await PDFLib.PDFDocument.load(
            await file.arrayBuffer()
        );

        if (pageNumber > pdf.getPageCount()) {
            result.innerText = "This page does not exist.";
            return;
        }

        const outputPDF = await PDFLib.PDFDocument.create();

        const [page] = await outputPDF.copyPages(
            pdf,
            [pageNumber - 1]
        );

        outputPDF.addPage(page);

        const output = await outputPDF.save();

        downloadPDF(output, "Extracted-Page.pdf");

        result.innerText = "Page extracted successfully!";

    } catch (error) {

        console.error(error);

        result.innerText = "Unable to split this PDF.";

    }

}


// =====================================
// PDF COMPRESS
// =====================================

async function compressPDF() {

    const file = document.getElementById("compressFile").files[0];

    const result = document.getElementById("compressResult");

    if (!file) {
        result.innerText = "Please select a PDF file.";
        return;
    }

    try {

        const pdf = await PDFLib.PDFDocument.load(
            await file.arrayBuffer()
        );

        const output = await pdf.save({
            useObjectStreams: true
        });

        downloadPDF(output, "Optimized-PDF.pdf");

        result.innerText =
            "Optimized file downloaded. Size reduction is not guaranteed.";

    } catch (error) {

        console.error(error);

        result.innerText = "Unable to process this PDF.";

    }

}


// =====================================
// PDF TO IMAGE
// =====================================

async function pdfToImage() {

    const file = document.getElementById("pdfImageFile").files[0];

    const result = document.getElementById("pdfImageResult");

    if (!file) {
        result.innerText = "Please select a PDF file.";
        return;
    }

    try {

        const bytes = await file.arrayBuffer();

        const pdf = await pdfjsLib.getDocument({
            data: new Uint8Array(bytes)
        }).promise;

        result.innerText = "Converting pages...";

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

            const blob = await new Promise(resolve => {
                canvas.toBlob(resolve, "image/png");
            });

            if (!blob) {
                throw new Error("Image conversion failed");
            }

            downloadPDF(
                await blob.arrayBuffer(),
                "PDF-Page-" + i + ".png",
                "image/png"
            );

        }

        result.innerText = "All PDF pages converted to images!";

    } catch (error) {

        console.error(error);

        result.innerText = "Unable to convert this PDF.";

    }

}


// =====================================
// IMAGE TO PDF
// =====================================

async function imageToPDF() {

    const files = document.getElementById("imageFiles").files;

    const result = document.getElementById("imagePDFResult");

    if (!files.length) {
        result.innerText = "Please select images.";
        return;
    }

    try {

        const pdf = await PDFLib.PDFDocument.create();

        for (const file of files) {

            const bytes = await file.arrayBuffer();

            let image;

            if (file.type === "image/jpeg") {

                image = await pdf.embedJpg(bytes);

            } else if (file.type === "image/png") {

                image = await pdf.embedPng(bytes);

            } else {

                continue;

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

        if (pdf.getPageCount() === 0) {
            result.innerText = "Please select JPG or PNG images.";
            return;
        }

        const output = await pdf.save();

        downloadPDF(output, "Images-to-PDF.pdf");

        result.innerText = "PDF created successfully!";

    } catch (error) {

        console.error(error);

        result.innerText = "Unable to create PDF.";

    }

}


// =====================================
// BOTTOM NAVIGATION
// =====================================

function showTab(tab) {

    localStorage.setItem("smartToolsTab", tab);

    const sections = {

        home: [
            document.querySelector(".header"),
            document.querySelector(".hero"),
            document.querySelector(".container"),
            document.querySelector("footer")
        ],

        pdf: [
            document.getElementById("pdf-tools")
        ],

        photo: [
            document.getElementById("photo-tools")
        ],

        passport: [
            document.getElementById("passport-tools")
        ],

        calculators: [
            document.getElementById("calculators")
        ],

        about: [
            document.getElementById("about")
        ]

    };

    Object.values(sections).flat().forEach(section => {

        if (section) {
            section.style.display = "none";
        }

    });

    const selectedSection = sections[tab] || sections.home;

    selectedSection.forEach(section => {

        if (section) {
            section.style.display = "";
        }

    });

    if (tab === "calculators") {

        const calculatorSection =
            document.getElementById("calculators");

        if (calculatorSection) {
            calculatorSection.style.display = "grid";
        }

    }

    const backButton = document.getElementById("backButton");

    if (backButton) {

        backButton.style.display =
            tab === "home" ? "none" : "inline-block";

    }

    window.scrollTo(0, 0);

}


// OPEN SAVED TAB

const savedTab = localStorage.getItem("smartToolsTab") || "home";

showTab(savedTab);


// =====================================
// PHOTO COMPRESSOR
// =====================================

function compressPhoto() {

    const fileInput = document.getElementById("compressImage");

    const quality = document.getElementById("compressQuality").value;

    const status = document.getElementById("compressStatus");

    if (!fileInput.files.length) {
        status.innerText = "Please select a photo first!";
        return;
    }

    const file = fileInput.files[0];

    const reader = new FileReader();

    reader.onload = function (event) {

        const img = new Image();

        img.onload = function () {

            const canvas = document.createElement("canvas");

            canvas.width = img.width;
            canvas.height = img.height;

            const ctx = canvas.getContext("2d");

            ctx.drawImage(img, 0, 0);

            canvas.toBlob(function (blob) {

                if (!blob) {
                    status.innerText = "Photo compression failed!";
                    return;
                }

                const url = URL.createObjectURL(blob);

                const link = document.createElement("a");

                link.href = url;
                link.download = "compressed-photo.jpg";

                link.click();

                setTimeout(() => URL.revokeObjectURL(url), 3000);

                status.innerText = "Photo compressed successfully!";

            }, "image/jpeg", Number(quality));

        };

        img.onerror = function () {
            status.innerText = "Photo could not be opened!";
        };

        img.src = event.target.result;

    };

    reader.readAsDataURL(file);

}


// =====================================
// PHOTO RESIZER
// =====================================

function resizePhoto() {

    const fileInput = document.getElementById("resizeImage");

    const widthInput = document.getElementById("resizeWidth");

    const heightInput = document.getElementById("resizeHeight");

    const keepRatio = document.getElementById("keepRatio");

    const status = document.getElementById("resizeStatus");

    if (!fileInput.files.length) {
        status.innerText = "Please select a photo!";
        return;
    }

    const file = fileInput.files[0];

    const reader = new FileReader();

    reader.onload = function (event) {

        const img = new Image();

        img.onload = function () {

            let width = Number(widthInput.value);

            let height = Number(heightInput.value);

            if (!width && !height) {
                status.innerText = "Please enter Width or Height!";
                return;
            }

            if (keepRatio.checked) {

                const ratio = img.width / img.height;

                if (width && !height) {

                    height = Math.round(width / ratio);

                } else if (height && !width) {

                    width = Math.round(height * ratio);

                } else if (width && height) {

                    height = Math.round(width / ratio);

                }

            } else {

                if (!width || !height) {
                    status.innerText = "Enter both Width and Height!";
                    return;
                }

            }

            if (
                width <= 0 ||
                height <= 0 ||
                width > 10000 ||
                height > 10000
            ) {
                status.innerText = "Enter valid dimensions up to 10000 px!";
                return;
            }

            const canvas = document.createElement("canvas");

            canvas.width = width;
            canvas.height = height;

            const ctx = canvas.getContext("2d");

            ctx.drawImage(img, 0, 0, width, height);

            canvas.toBlob(function (blob) {

                if (!blob) {
                    status.innerText = "Photo resize failed!";
                    return;
                }

                const url = URL.createObjectURL(blob);

                const link = document.createElement("a");

                link.href = url;
                link.download = "resized-photo.jpg";

                link.click();

                setTimeout(() => URL.revokeObjectURL(url), 3000);

                status.innerText = "Photo resized successfully!";

            }, "image/jpeg", 0.95);

        };

        img.onerror = function () {
            status.innerText = "Photo could not be opened!";
        };

        img.src = event.target.result;

    };

    reader.readAsDataURL(file);

}


// =====================================
// PHOTO CROPPER
// =====================================

let photoCropper = null;

const cropImageInput = document.getElementById("cropImage");

if (cropImageInput) {

    cropImageInput.addEventListener("change", function (event) {

        const file = event.target.files[0];

        const preview = document.getElementById("cropPreview");

        const status = document.getElementById("cropStatus");

        if (!file) return;

        if (photoCropper) {

            photoCropper.destroy();

            photoCropper = null;

        }

        if (preview.dataset.url) {
            URL.revokeObjectURL(preview.dataset.url);
        }

        const url = URL.createObjectURL(file);

        preview.dataset.url = url;

        preview.src = url;

        preview.style.display = "block";

        preview.onload = function () {

            if (typeof Cropper === "undefined") {
                status.innerText = "Cropper library लोड नहीं हुई!";
                return;
            }

            photoCropper = new Cropper(preview, {

                viewMode: 1,

                dragMode: "move",

                autoCropArea: 0.8,

                responsive: true,

                aspectRatio: NaN

            });

            status.innerText = "अब फोटो पर Crop Area चुनें।";

        };

    });

}


const cropRatioInput = document.getElementById("cropRatio");

if (cropRatioInput) {

    cropRatioInput.addEventListener("change", function () {

        if (photoCropper) {
            photoCropper.setAspectRatio(Number(this.value));
        }

    });

}


function cropPhoto() {

    const status = document.getElementById("cropStatus");

    if (!photoCropper) {
        status.innerText = "पहले फोटो चुनें!";
        return;
    }

    const canvas = photoCropper.getCroppedCanvas();

    if (!canvas) {
        status.innerText = "Crop नहीं हो पाया!";
        return;
    }

    canvas.toBlob(function (blob) {

        if (!blob) {
            status.innerText = "Download तैयार नहीं हुआ!";
            return;
        }

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "cropped-photo.jpg";

        link.click();

        setTimeout(() => URL.revokeObjectURL(url), 3000);

        status.innerText = "Photo Crop सफल हुआ!";

    }, "image/jpeg", 0.95);

}


// =====================================
// IMAGE CONVERTER
// =====================================

function convertImage() {

    const input = document.getElementById("convertImage");

    const format = document.getElementById("convertFormat").value;

    const status = document.getElementById("convertStatus");

    if (!input.files.length) {
        status.innerText = "पहले फोटो चुनें!";
        return;
    }

    const file = input.files[0];

    const reader = new FileReader();

    reader.onload = function (event) {

        const img = new Image();

        img.onload = function () {

            const canvas = document.createElement("canvas");

            canvas.width = img.width;
            canvas.height = img.height;

            const ctx = canvas.getContext("2d");

            ctx.drawImage(img, 0, 0);

            canvas.toBlob(function (blob) {

                if (!blob) {
                    status.innerText = "Conversion असफल हुआ!";
                    return;
                }

                const extension =
                    format === "image/jpeg" ? "jpg" :
                    format === "image/png" ? "png" : "webp";

                const url = URL.createObjectURL(blob);

                const link = document.createElement("a");

                link.href = url;

                link.download = "converted-photo." + extension;

                link.click();

                setTimeout(() => URL.revokeObjectURL(url), 3000);

                status.innerText = "Image Conversion सफल हुआ!";

            }, format, 0.95);

        };

        img.onerror = function () {
            status.innerText = "यह फोटो पढ़ी नहीं जा सकी!";
        };

        img.src = event.target.result;

    };

    reader.readAsDataURL(file);

}


// =====================================
// PASSPORT PHOTO MAKER
// =====================================

async function makePassportPhoto() {

    const input = document.getElementById("passportImage");

    const size = document.getElementById("passportSize").value;

    const sheet = document.getElementById("passportSheet").value;

    const bg = document.getElementById("passportBg").value;

    const status = document.getElementById("passportStatus");

    if (!input.files.length) {
        status.innerText = "पहले फोटो चुनें!";
        return;
    }

    status.innerText = "फोटो तैयार हो रही है...";

    let imageUrl = null;

    try {

        let file = input.files[0];

        // HEIC / HEIF SUPPORT

        if (
            /\.hei[cf]$/i.test(file.name) ||
            file.type === "image/heic" ||
            file.type === "image/heif" ||
            file.type === "image/heic-sequence" ||
            file.type === "image/heif-sequence"
        ) {

            if (typeof heic2any !== "function") {
                throw new Error("HEIC converter लोड नहीं हुआ।");
            }

            let converted = await heic2any({

                blob: file,

                toType: "image/jpeg",

                quality: 0.95

            });

            file = Array.isArray(converted) ? converted[0] : converted;

        }

        imageUrl = URL.createObjectURL(file);

        const img = new Image();

        img.onload = function () {

            try {

                // PROCESSING IMAGE

                const work = document.createElement("canvas");

                const factor = Math.min(
                    1,
                    1200 / Math.max(img.width, img.height)
                );

                work.width = Math.max(1, Math.round(img.width * factor));

                work.height = Math.max(1, Math.round(img.height * factor));

                const wctx = work.getContext("2d");

                wctx.drawImage(
                    img,
                    0,
                    0,
                    work.width,
                    work.height
                );

                const imageData = wctx.getImageData(
                    0,
                    0,
                    work.width,
                    work.height
                );

                const data = imageData.data;

                const w = work.width;

                const h = work.height;

                const total = w * h;


                // SAMPLE BACKGROUND FROM FOUR CORNERS

                const corners = [
                    0,
                    w - 1,
                    (h - 1) * w,
                    h * w - 1
                ];

                const reference = [0, 0, 0];

                corners.forEach(i => {

                    reference[0] += data[i * 4] / 4;

                    reference[1] += data[i * 4 + 1] / 4;

                    reference[2] += data[i * 4 + 2] / 4;

                });


                // TARGET BACKGROUND COLORS

                const colors = {

                    white: [255, 255, 255],

                    blue: [70, 150, 235],

                    red: [230, 70, 70]

                };

                const target = colors[bg] || colors.white;


                // BACKGROUND FLOOD FILL

                const visited = new Uint8Array(total);

                const queue = new Int32Array(total);

                let head = 0;

                let tail = 0;


                function addPixel(i) {

                    if (
                        i < 0 ||
                        i >= total ||
                        visited[i]
                    ) {
                        return;
                    }

                    const p = i * 4;

                    const r = data[p];

                    const g = data[p + 1];

                    const b = data[p + 2];

                    const dr = r - reference[0];

                    const dg = g - reference[1];

                    const db = b - reference[2];

                    const distance = Math.sqrt(
                        dr * dr +
                        dg * dg +
                        db * db
                    );

                    if (distance < 85) {

                        visited[i] = 1;

                        queue[tail++] = i;

                    }

                }


                // START FROM EDGES

                for (let x = 0; x < w; x++) {

                    addPixel(x);

                    addPixel((h - 1) * w + x);

                }

                for (let y = 0; y < h; y++) {

                    addPixel(y * w);

                    addPixel(y * w + w - 1);

                }


                // REPLACE BACKGROUND

                while (head < tail) {

                    const i = queue[head++];

                    const p = i * 4;

                    data[p] = target[0];

                    data[p + 1] = target[1];

                    data[p + 2] = target[2];

                    const x = i % w;

                    const y = Math.floor(i / w);

                    if (x > 0) addPixel(i - 1);

                    if (x < w - 1) addPixel(i + 1);

                    if (y > 0) addPixel(i - w);

                    if (y < h - 1) addPixel(i + w);

                }


                wctx.putImageData(imageData, 0, 0);


                // PHOTO SIZE

                let width, height;

                if (size === "3.5,4.5") {

                    width = 413;

                    height = 531;

                } else if (size === "2,2") {

                    width = 600;

                    height = 600;

                } else if (size === "3,4") {

                    width = 354;

                    height = 472;

                } else {

                    width = 472;

                    height = 709;

                }


                // SHEET SIZE

                let sheetWidth, sheetHeight;

                if (sheet === "4x6") {

                    sheetWidth = 1200;

                    sheetHeight = 1800;

                } else if (sheet === "a4") {

                    sheetWidth = 2480;

                    sheetHeight = 3508;

                } else {

                    sheetWidth = width;

                    sheetHeight = height;

                }


                const canvas = document.createElement("canvas");

                canvas.width = sheetWidth;

                canvas.height = sheetHeight;

                const ctx = canvas.getContext("2d");

                ctx.fillStyle = "#ffffff";

                ctx.fillRect(
                    0,
                    0,
                    sheetWidth,
                    sheetHeight
                );


                // PHOTO GAP

                const gap = sheet === "single" ? 0 : 25;

                const columns = sheet === "single" ? 1 :
                    Math.max(
                        1,
                        Math.floor(
                            (sheetWidth + gap) / (width + gap)
                        )
                    );

                const rows = sheet === "single" ? 1 :
                    Math.max(
                        1,
                        Math.floor(
                            (sheetHeight + gap) / (height + gap)
                        )
                    );


                const totalWidth =
                    columns * width + (columns - 1) * gap;

                const totalHeight =
                    rows * height + (rows - 1) * gap;


                const startX = Math.floor(
                    (sheetWidth - totalWidth) / 2
                );

                const startY = Math.floor(
                    (sheetHeight - totalHeight) / 2
                );


                // DRAW PHOTOS

                for (let row = 0; row < rows; row++) {

                    for (let col = 0; col < columns; col++) {

                        const x = startX + col * (width + gap);

                        const y = startY + row * (height + gap);


                        // FIT PHOTO

                        const scale = Math.max(
                            width / work.width,
                            height / work.height
                        );

                        const sw = width / scale;

                        const sh = height / scale;

                        const sx = (work.width - sw) / 2;

                        const sy = (work.height - sh) / 2;


                        ctx.drawImage(
                            work,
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

                }


                // DOWNLOAD PHOTO

                canvas.toBlob(function (blob) {

                    URL.revokeObjectURL(imageUrl);

                    if (!blob) {

                        status.innerText = "फोटो तैयार नहीं हुई!";

                        return;

                    }

                    const url = URL.createObjectURL(blob);

                    const link = document.createElement("a");

                    link.href = url;

                    link.download = "passport-photo.jpg";

                    link.click();

                    setTimeout(() => URL.revokeObjectURL(url), 3000);

                    status.innerText = "फोटो तैयार हो गई!";

                }, "image/jpeg", 0.95);

            } catch (error) {

                URL.revokeObjectURL(imageUrl);

                console.error(error);

                status.innerText = "फोटो तैयार करने में समस्या हुई।";

            }

        };


        img.onerror = function () {

            URL.revokeObjectURL(imageUrl);

            status.innerText = "फोटो खुल नहीं सकी!";

        };

        img.src = imageUrl;

    } catch (error) {

        if (imageUrl) {
            URL.revokeObjectURL(imageUrl);
        }

        console.error(error);

        status.innerText = "Error: " + error.message;

    }

}


// =====================================
// END OF SMART TOOLS 360 SCRIPT
// =====================================
