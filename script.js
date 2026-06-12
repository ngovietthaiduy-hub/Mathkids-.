// Ngân hàng câu hỏi
// HÀM TỰ ĐỘNG SINH CÂU HỎI NGẪU NHIÊN (TẠO RA HÀNG NGHÌN CÂU HỎI TỰ ĐỘNG)
function generateRandomQuestion(grade) {
    let questionText = "";
    let correctAnswer = 0;
    let hintText = "";

    if (grade === "cap1") {
        // Tự động sinh ngẫu nhiên các dạng toán Cấp 1 (Cộng, trừ, nhân, chia)
        const dangs = ["cong", "tru", "nhan", "chia"];
        const dangNgauNhien = dangs[Math.floor(Math.random() * dangs.length)];

        if (dangNgauNhien === "cong") {
            let num1 = Math.floor(Math.random() * 90) + 10; // Số từ 10 - 99
            let num2 = Math.floor(Math.random() * 90) + 10;
            questionText = `Bé hãy tính: ${num1} + ${num2} = ?`;
            correctAnswer = num1 + num2;
            hintText = `Hãy lấy hàng đơn vị: ${num1 % 10} cộng với ${num2 % 10} trước nhé.`;
        } 
        else if (dangNgauNhien === "tru") {
            let num1 = Math.floor(Math.random() * 80) + 20; // Số từ 20 - 99
            let num2 = Math.floor(Math.random() * (num1 - 5)) + 5; // Đảm bảo hiệu số dương
            questionText = `Bé hãy tính: ${num1} - ${num2} = ?`;
            correctAnswer = num1 - num2;
            hintText = `Đặt tính rồi tính: bớt dần từ hàng đơn vị sang hàng chục.`;
        } 
        else if (dangNgauNhien === "nhan") {
            let num1 = Math.floor(Math.random() * 8) + 2; // Số từ 2 - 9
            let num2 = Math.floor(Math.random() * 9) + 1; // Số từ 1 - 9
            questionText = `Bé hãy tính: ${num1} x ${num2} = ?`;
            correctAnswer = num1 * num2;
            hintText = `Hãy nhớ lại bảng cửu chương nhân ${num1}.`;
        } 
        else if (dangNgauNhien === "chia") {
            let num2 = Math.floor(Math.random() * 8) + 2; // Số chia từ 2 - 9
            correctAnswer = Math.floor(Math.random() * 9) + 1; // Thương số từ 1 - 9
            let num1 = num2 * correctAnswer; // Số bị chia (đảm bảo chia hết)
            questionText = `Bé hãy tính: ${num1} : ${num2} = ?`;
            hintText = `Phép chia là ngược lại của phép nhân, tìm xem mấy nhân với ${num2} bằng ${num1}.`;
        }
    } 
    else if (grade === "cap2") {
        // Tự động sinh các dạng toán Cấp 2 (Tìm x, Lũy thừa, Căn bậc hai)
        const dangs = ["timx", "luythua", "canbac2"];
        const dangNgauNhien = dangs[Math.floor(Math.random() * dangs.length)];

        if (dangNgauNhien === "timx") {
            let x = Math.floor(Math.random() * 20) + 1;
            let a = Math.floor(Math.random() * 9) + 2;
            let b = Math.floor(Math.random() * 15) + 1;
            let ketqua = a * x + b;
            questionText = `Tìm x biết: ${a}x + ${b} = ${ketqua}`;
            correctAnswer = x;
            hintText = `Chuyển ${b} sang vế phải thành -${b}, sau đó chia cho ${a}.`;
        } 
        else if (dangNgauNhien === "luythua") {
            let coSo = Math.floor(Math.random() * 4) + 2; // Từ 2 - 5
            let mu = Math.floor(Math.random() * 3) + 2; // Từ 2 - 4
            questionText = `Tính giá trị của biểu thức: ${coSo}^${mu}`;
            correctAnswer = Math.pow(coSo, mu);
            hintText = `Lũy thừa bậc ${mu} tức là nhân số ${coSo} liền nhau ${mu} lần.`;
        } 
        else if (dangNgauNhien === "canbac2") {
            let x = Math.floor(Math.random() * 14) + 2; // Số từ 2 - 15
            let binhPhuong = x * x;
            questionText = `Tính căn bậc hai số học của: ${binhPhuong}`;
            correctAnswer = x;
            hintText = `Tìm xem số nào bình phương lên (nhân chính nó) bằng ${binhPhuong}.`;
        }
    } 
    else if (grade === "cap3") {
        // Tự động sinh các dạng toán Cấp 3 (Đạo hàm, Logarit, Cấp số cộng)
        const dangs = ["daoham", "logarit", "capsocong"];
        const dangNgauNhien = dangs[Math.floor(Math.random() * dangs.length)];

        if (dangNgauNhien === "daoham") {
            let heSo = Math.floor(Math.random() * 5) + 2; // Hệ số từ 2 - 6
            let soMu = Math.floor(Math.random() * 3) + 2; // Số mũ từ 2 - 4
            questionText = `Tính đạo hàm của f(x) = ${heSo}x^${soMu} tại x = 1?`;
            correctAnswer = heSo * soMu;
            hintText = `Công thức đạo hàm: (ax^n)' = a * n * x^(n-1). Khi x = 1 thì kết quả là ${heSo} * ${soMu}.`;
        } 
        else if (dangNgauNhien === "logarit") {
            let coSo = Math.floor(Math.random() * 3) + 2; // Cơ số 2 hoặc 3 hoặc 4
            let mu = Math.floor(Math.random() * 3) + 2; // Số mũ từ 2 - 4
            let b = Math.pow(coSo, mu);
            questionText = `Giải phương trình tìm x: log_${coSo}(x) = ${mu}`;
            correctAnswer = b;
            hintText = `Theo định nghĩa logarit: x = ${coSo}^${mu}.`;
        } 
        else if (dangNgauNhien === "capsocong") {
            let u1 = Math.floor(Math.random() * 5) + 1; // u1 từ 1 - 5
            let d = Math.floor(Math.random() * 4) + 2; // d từ 2 - 5
            questionText = `Cho cấp số cộng có u1 = ${u1} và công sai d = ${d}. Tìm u3?`;
            correctAnswer = u1 + 2 * d;
            hintText = `Công thức số hạng tổng quát: u3 = u1 + 2d.`;
        }
    }

    return { q: questionText, a: correctAnswer, hint: hintText };
}
let currentCorrectAnswer = 0;
let currentHint = "";
let userScore = 0;
let playerName = "Người học";

// Biến theo dõi thống kê học tập
let countCorrect = 0;
let countWrong = 0;

// Hệ thống tính giờ
let timeLeft = 30;
let timerInterval;
const MAX_TIME = 30;

let fakeLeaderboard = [
    { name: "Nguyễn Văn Anh", score: 60 },
    { name: "Trần Minh Lộc", score: 40 },
    { name: "Lê Hoa", score: 20 }
];

// 1. Hàm khởi tạo ứng dụng
function initApp() {
    let enteredName = prompt("Chào mừng đến với Mathkids! Hãy nhập tên hoặc biệt danh của bạn:", "");
    if (enteredName && enteredName.trim() !== "") {
        playerName = enteredName.trim();
    }
    document.getElementById("player-name-display").innerText = `👤: ${playerName}`;
    
    changeGrade();
    updateLeaderboard();
}

// 2. Hàm xử lý chuyển đổi cấp học
function changeGrade() {
    const grade = document.getElementById("grade-select").value;
    const body = document.getElementById("app-body");
    const title = document.getElementById("app-title");

    body.className = `theme-${grade}`;

    if (grade === "cap1") title.innerText = "👶 Mathkids Lớp 1-5 🧮";
    else if (grade === "cap2") title.innerText = "🧑‍💻 Mathkids Lớp 6-9 📐";
    else if (grade === "cap3") title.innerText = "🚀 Mathkids Lớp 10-12 📊";

    // 3. Hàm tạo câu hỏi và Khởi động lại đồng hồ
function generateQuestion() {
    const grade = document.getElementById("grade-select").value;
    
    const hintText = document.getElementById("hint-text");
    hintText.className = "hidden-hint";
    document.getElementById("feedback").innerText = ""; 
    document.getElementById("user-answer").value = ""; 

    // GỌI HÀM SINH CÂU HỎI TỰ ĐỘNG THAY VÌ ĐỌC TỪ NGÂN HÀNG CỐ ĐỊNH
    const selectedQuiz = generateRandomQuestion(grade);

    document.getElementById("question").innerText = selectedQuiz.q;
    currentCorrectAnswer = selectedQuiz.a;
    currentHint = selectedQuiz.hint;

    resetTimer();
}


// 4. Quản lý Đồng hồ Đếm Ngược
function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = MAX_TIME;
    updateTimerUI();

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerUI();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            
            // Âm thanh báo hết giờ
            document.getElementById("sound-timeout").play().catch(()=>{});
            
            countWrong++;
            document.getElementById("wrong-count").innerText = countWrong;

            document.getElementById("feedback").innerText = "⏰ Hết giờ rồi! Hãy thử câu hỏi tiếp theo nhé.";
            document.getElementById("feedback").style.color = "red";
            setTimeout(generateQuestion, 2000);
        }
    }, 1000);
}

function updateTimerUI() {
    document.getElementById("timer").innerText = timeLeft;
    const fillPercent = (timeLeft / MAX_TIME) * 100;
    document.getElementById("timer-bar-fill").style.width = `${fillPercent}%`;
}

// 5. Hiển thị gợi ý
function showHint() {
    const hintText = document.getElementById("hint-text");
    hintText.innerText = currentHint;
    hintText.className = "show-hint";
}

// 6. Kiểm tra đáp án & Phát âm thanh
function checkAnswer() {
    const userAnswer = parseFloat(document.getElementById("user-answer").value);
    const feedbackElement = document.getElementById("feedback");
    const scoreElement = document.getElementById("score");

    if (isNaN(userAnswer)) {
        feedbackElement.innerText = "⚠️ Bạn hãy điền con số kết quả nhé!";
        feedbackElement.style.color = "orange";
        return;
    }

    if (userAnswer === currentCorrectAnswer) {
        clearInterval(timerInterval);
        
        // Phát âm thanh đúng 🎉
        document.getElementById("sound-correct").play().catch(()=>{});
        
        countCorrect++;
        document.getElementById("correct-count").innerText = countCorrect;

        feedbackElement.innerText = "🎉 Tuyệt vời! Bạn nhận được +10 điểm!";
        feedbackElement.style.color = "green";
        userScore += 10;
        scoreElement.innerText = userScore;
        
        updateLeaderboard();
        setTimeout(generateQuestion, 1800);
    } else {
        // Phát âm thanh sai ❌
        document.getElementById("sound-wrong").play().catch(()=>{});
        
        countWrong++;
        document.getElementById("wrong-count").innerText = countWrong;

        feedbackElement.innerText = "❌ Chưa chính xác, xem gợi ý để thử lại nha!";
        feedbackElement.style.color = "red";
    }
}

// 7. Xem Báo Cáo Học Tập (Thống kê tổng kết)
function showSummaryReport() {
    const totalQuestions = countCorrect + countWrong;
    let accuracyRate = totalQuestions > 0 ? Math.round((countCorrect / totalQuestions) * 100) : 0;
    
    let evaluation = "Cố gắng lên nhé! Luyện tập nhiều sẽ giỏi hơn.";
    if (accuracyRate >= 80) evaluation = "🏆 Xuất sắc! Bạn là một thiên tài toán học!";
    else if (accuracyRate >= 50) evaluation = "👍 Khá tốt! Hãy duy trì phong độ này nhé.";

    alert(
        `📊 BÁO CÁO HỌC TẬP CỦA: ${playerName.toUpperCase()}\n` +
        `----------------------------------------\n` +
        `• Tổng số câu đã giải: ${totalQuestions}\n` +
        `• Số câu trả lời ĐÚNG: ${countCorrect}\n` +
        `• Số câu trả lời SAI/QUÁ GIỜ: ${countWrong}\n` +
        `• Tỷ lệ chính xác: ${accuracyRate}%\n` +
        `----------------------------------------\n` +
        `👉 Đánh giá: ${evaluation}`
    );
}

function handleKeyPress(event) {
    if (event.key === "Enter") {
        checkAnswer();
    }
}

// 8. Cập nhật bảng xếp hạng
function updateLeaderboard() {
    const listElement = document.getElementById("leaderboard-list");
    listElement.innerHTML = "";

    let allPlayers = [...fakeLeaderboard, { name: `${playerName} (Bạn)`, score: userScore }];
    allPlayers.sort((a, b) => b.score - a.score);

    allPlayers.forEach((player, index) => {
        const li = document.createElement("li");
        if(player.name.includes("(Bạn)")) {
            li.innerHTML = `<strong>#${index + 1}. ${player.name}</strong> <strong>${player.score}đ</strong>`;
            li.style.backgroundColor = "#fff9c4";
        } else {
            li.innerHTML = `<span>#${index + 1}. ${player.name}</span> <span>${player.score}đ</span>`;
        }
        listElement.appendChild(li);
    });
}

window.onload = initApp;
