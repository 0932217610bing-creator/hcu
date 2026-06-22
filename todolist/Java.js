console.log('Javascript已連結，準備進行互動...');

let visitorname = prompt('你好，我是你的助理，請問我應該要怎麼稱呼您：');

if (visitorname === '' || visitorname === null) {
    visitorname = '訪客';
}

window.alert('Hello ' + visitorname + '，歡迎來到我的網站！');

const logoElement = document.getElementById('main-logo');
logoElement.innerText = visitorname + "'s Website";

const titleElement = document.getElementById('hero-title');
titleElement.innerHTML =
`我的未來，由 <span class="highlight" style="color:#38bdf8;">${visitorname}</span> 主宰`;

function changeColor() {
    const highlight = document.querySelector('.highlight');

    if (highlight.style.color === 'red') {
        highlight.style.color = '#38bdf8';
    } else {
        highlight.style.color = 'red';
    }
}

const SendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const aiResponse = document.getElementById('ai-response');

SendBtn.addEventListener('click', function () {

    const userMessage = userInput.value.trim();

    if (userMessage === "") {
        alert('請先輸入指令唷！');
        return;
    }

    if (userMessage.includes('你好') || userMessage.includes('哈囉')) {

        aiResponse.innerText =
        "AI 助理：您好，今天過得如何？";

    }
    else if (userMessage.includes('功能') || userMessage.includes('做什麼')) {

        aiResponse.innerText =
        "AI 助理：我可以陪你聊天、幫你變換標題顏色、切換網站主題。";

    }
    else if (userMessage.includes('學校') || userMessage.includes('東吳')) {

        aiResponse.innerText =
        "AI 助理：東吳大學是個學習網頁設計很棒的地方。";

    }

    /* ===== 駭客模式 ===== */

    else if (
        userMessage.includes('駭客') ||
        userMessage.includes('駭客模式') ||
        userMessage.includes('矩陣')
    ) {

        document.body.classList.remove('theme-light');
        document.body.classList.add('theme-matrix');

        aiResponse.innerText =
        "AI 助理：已切換為駭客任務模式。";

    }

    /* ===== 亮色模式 ===== */

    else if (
        userMessage.includes('亮色') ||
        userMessage.includes('白天')
    ) {

        document.body.classList.remove('theme-matrix');
        document.body.classList.add('theme-light');

        aiResponse.innerText =
        "AI 助理：已切換為亮色模式。";

    }

    /* ===== 預設模式 ===== */

    else if (
        userMessage.includes('正常') ||
        userMessage.includes('預設') ||
        userMessage.includes('深色')
    ) {

        document.body.classList.remove('theme-matrix');
        document.body.classList.remove('theme-light');

        aiResponse.innerText =
        "AI 助理：已恢復預設主題。";

    }

    else {

        aiResponse.innerText =
        "AI 助理：我收到你的訊息「" +
        userMessage +
        "」，不過我目前還沒有開通這樣的功能。";

    }

    userInput.value = "";

});