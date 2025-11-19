const URL = "model/"; // โฟลเดอร์โมเดล
let model, maxPredictions;

// โหลดโมเดลครั้งแรก
async function loadModel() {
    if (!model) {
        const modelURL = URL + "model.json";
        const metadataURL = URL + "metadata.json";
        model = await tmImage.load(modelURL, metadataURL);
        maxPredictions = model.getTotalClasses();
    }
}

// เมื่อเลือกรูป
async function predictImage(event) {
    await loadModel();

    const file = event.target.files[0];
    if (!file) return;

    // แสดงภาพที่เลือก
    const img = document.getElementById("preview");
    img.src = URL.createObjectURL(file);
    img.style.display = "block";

    // รอโหลดภาพก่อนประมวลผล
    img.onload = async () => {
        const prediction = await model.predict(img);

        const resultContainer = document.getElementById("result-container");
        resultContainer.innerHTML = "<h3>ผลการทำนาย:</h3>";

        // เรียงผลลัพธ์จากเปอร์เซ็นต์มากไปน้อย
        prediction.sort((a, b) => b.probability - a.probability);

        prediction.forEach(p => {
            const prob = (p.probability * 100).toFixed(1);
            resultContainer.innerHTML += `<div>${p.className}: ${prob}%</div>`;
        });
    };
}
