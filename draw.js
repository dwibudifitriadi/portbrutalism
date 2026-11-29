document.addEventListener("DOMContentLoaded", () => {
        const canvas = document.getElementById("drawCanvas");
        const ctx = canvas.getContext("2d");
        const colorButtons = document.querySelectorAll(".draw-btn[data-color]");
        const clearBtn = document.getElementById("clearCanvasBtn");
        const toolbar = document.querySelector(".draw-toolbar");
        const hint = document.getElementById("drawHint");

        let isDrawing = false;
        let isBrushActive = false;
        let currentColor = "#E04F45";
        let lastX = 0;
        let lastY = 0;

        // Menyesuaikan ukuran canvas dengan seluruh tinggi halaman tanpa menghapus coretan yang sudah ada
        function resizeCanvas() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const width = document.documentElement.clientWidth;
            const height = Math.max(
                document.body.scrollHeight,
                document.documentElement.scrollHeight,
                window.innerHeight
            );

            if (canvas.width === width * dpr && canvas.height === height * dpr) return;

            // Simpan sementara coretan lama sebelum resize
            const tempCanvas = document.createElement("canvas");
            tempCanvas.width = canvas.width;
            tempCanvas.height = canvas.height;
            if (canvas.width > 0 && canvas.height > 0) {
                tempCanvas.getContext("2d").drawImage(canvas, 0, 0);
            }

            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = width + "px";
            canvas.style.height = height + "px";

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.lineWidth = window.innerWidth < 576 ? 4 : 5;

            if (tempCanvas.width > 0 && tempCanvas.height > 0) {
                ctx.drawImage(tempCanvas, 0, 0, tempCanvas.width / dpr, tempCanvas.height / dpr);
            }
        }

        function setBrushMode(active, color = currentColor) {
            isBrushActive = active;
            currentColor = color;

            colorButtons.forEach((btn) => {
                btn.classList.toggle("active", active && btn.dataset.color === color);
            });

            canvas.classList.toggle("is-drawing", active);
            hint.classList.toggle("show", active);
        }

        // Pilih / nonaktifkan warna kuas
        colorButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const chosenColor = btn.dataset.color;
                if (isBrushActive && currentColor === chosenColor) {
                    setBrushMode(false); // Klik warna yang sama untuk matikan mode kuas
                } else {
                    setBrushMode(true, chosenColor);
                }
            });
        });

        // Hapus semua coretan
        clearBtn.addEventListener("click", () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
            setBrushMode(false);

            // Efek animasi getar singkat dari Animate.css
// Efek animasi getar singkat pada tombol hapus
clearBtn.classList.remove("animate__animated", "animate__headShake");
void clearBtn.offsetWidth;
clearBtn.classList.add("animate__animated", "animate__headShake");
        });

        // Event menggambar (mendukung Mouse, Touch Mobile, dan Stylus)
        canvas.addEventListener("pointerdown", (e) => {
            if (!isBrushActive) return;
            isDrawing = true;
            lastX = e.pageX;
            lastY = e.pageY;

            // Gambar titik awal saat tap/klik singkat
            ctx.beginPath();
            ctx.fillStyle = currentColor;
            ctx.arc(lastX, lastY, (window.innerWidth < 576 ? 4 : 5) / 2, 0, Math.PI * 2);
            ctx.fill();
        });

        canvas.addEventListener("pointermove", (e) => {
            if (!isDrawing || !isBrushActive) return;
            ctx.beginPath();
            ctx.strokeStyle = currentColor;
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(e.pageX, e.pageY);
            ctx.stroke();

            lastX = e.pageX;
            lastY = e.pageY;
        });

        ["pointerup", "pointercancel", "pointerleave"].forEach((evt) => {
            canvas.addEventListener(evt, () => {
                isDrawing = false;
            });
        });

        // Update ukuran canvas saat layar di-resize atau saat data GitHub/Feedback selesai dimuat
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);
        const bodyObserver = new ResizeObserver(() => resizeCanvas());
        bodyObserver.observe(document.body);
    });