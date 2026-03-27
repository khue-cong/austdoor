import re

with open("austdoor_web/main.js", "r", encoding="utf-8") as f:
    content = f.read()

# 1. Add route bindings in navigate() function
route_bindings = """
        if (route === 'wizard_ads') bindToolEvents('wizard_ads', 'Đóng vai chuyên gia chạy Quảng Cáo. Hãy viết copy ads, headlines, body, và CTA tối ưu chuyển đổi cao cho chiến dịch này.');
        if (route === 'wizard_rewrite') bindToolEvents('wizard_rewrite', 'Hãy viết lại đoạn nội dung sau thành 5 phiên bản có phong cách khác nhau (hài hước, chuyên nghiệp, ngắn gọn, kể chuyện, tạo tò mò).');
        if (route === 'wizard_sales') bindToolEvents('wizard_sales', 'Đóng vai 1 Copywriter xuất chúng. Dùng framework AIDA hoặc PAS để viết bài chốt sale cực bén cho sản phẩm này.');
        if (route === 'wizard_clone') bindToolEvents('wizard_clone', 'Nghiên cứu kỹ phong cách viết của đoạn văn mẫu sau. Sau đó, viết nội dung mới bằng đúng phong cách, giọng văn, cách dùng từ đó.');
        if (route === 'wizard_repurpose') bindToolEvents('wizard_repurpose', 'Tái chế đoạn nội dung này thành: 1 Bài Facebook dài, 1 Kịch bản TikTok ngắn, và 1 Kịch bản Podcast.');
        if (route === 'wizard_video') bindToolEvents('wizard_video', 'Viết kịch bản video ngắn dạng viral, phân chia rõ cảnh quay (Visual), Lời thoại (Audio), và Thời gian (Time).');
        if (route === 'wizard_hook') bindToolEvents('wizard_hook', 'Suy nghĩ như 1 chuyên gia viral. Viết 10 tiêu đề/hook cực kỳ cuốn hút, đánh vào tử huyệt cảm xúc của khách hàng cho chủ đề này.');
        if (route === 'wizard_blog') bindToolEvents('wizard_blog', 'Viết 1 bài blog cực kỳ chi tiết, tối ưu SEO, chuẩn Heading 1, 2, 3 và phân đoạn rõ ràng cho từ khóa sau.');
        if (route === 'wizard_master') bindToolEvents('wizard_master', 'Bạn là David Ogilvy hoặc Dan Kennedy. Hãy thể hiện phong cách viết bá đạo nhất của bạn để viết nội dung quảng bá cho thông điệp sau.');
        
        if (route === 'images') bindImageGenEvents();
        if (route === 'video') bindVideoGenEvents();
"""

# Find where bindMultiEvents() is called and inject the new bindings
content = content.replace("if (route === 'wizard_multi') bindMultiEvents();", "if (route === 'wizard_multi') bindMultiEvents();\n" + route_bindings)

# 2. Add the bindToolEvents, bindImageGenEvents, bindVideoGenEvents functions at the end of the file
new_functions = """

function bindToolEvents(toolId, systemPrompt) {
    const btn = document.getElementById(`${toolId}-btn`);
    const promptInput = document.getElementById(`${toolId}-prompt`);
    const respDiv = document.getElementById(`${toolId}-response`);
    
    if (btn && promptInput && respDiv) {
        btn.onclick = async () => {
            const userPrompt = promptInput.value.trim();
            if (!userPrompt) {
                alert("Vui lòng nhập nội dung yêu cầu!");
                return;
            }
            btn.innerHTML = "Đang xử lý...";
            btn.disabled = true;
            respDiv.style.display = "block";
            respDiv.innerHTML = "<i>AI đang sáng tạo nội dung... (Vui lòng đợi 5-10 giây)</i>";
            
            const aiResp = await callAI(userPrompt, systemPrompt);
            respDiv.innerHTML = `<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;"><h3 style="color:var(--primary); margin:0;">✨ Kết quả:</h3><button class="btn btn-outline" style="font-size:13px; padding:6px 12px; border-radius:8px;" onclick="navigator.clipboard.writeText(this.parentElement.nextElementSibling.innerText); this.innerHTML='Đã chép mã!'; setTimeout(()=>this.innerHTML='📋 Copy', 2000);">📋 Copy</button></div>` + renderMessage('AI', aiResp, true).replace('<b style="color:var(--primary); display:block; margin-bottom:8px;">Austdoor AI:</b>', '');
            
            btn.innerHTML = btn.innerText; // revert text but keeps icon if any, it's fine
            btn.innerHTML = "Thực hiện lại ✨";
            btn.disabled = false;
        };
    }
}

async function callImageAPI(prompt, aspectRatio) {
    try {
        const response = await fetch("http://localhost:8000/api/image", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt: prompt, aspect_ratio: aspectRatio })
        });
        const data = await response.json();
        return data.image_base64;
    } catch (e) {
        console.error("Image API Error:", e);
        return null;
    }
}

function bindImageGenEvents() {
    const btn = document.getElementById('image-btn');
    const input = document.getElementById('image-prompt');
    const aspect = document.getElementById('image-aspect');
    const respDiv = document.getElementById('image-response');
    
    if (btn && input && respDiv) {
        btn.onclick = async () => {
            const prompt = input.value.trim();
            if (!prompt) return;
            btn.innerHTML = "Đang vẽ hình...";
            btn.disabled = true;
            respDiv.style.display = "block";
            respDiv.innerHTML = "<i>AI đang tạo hình ảnh từ Pixel... (Đợi khoảng 10 giây)</i>";
            
            const b64 = await callImageAPI(prompt, aspect.value);
            if (b64) {
                respDiv.innerHTML = `<img src="data:image/jpeg;base64,${b64}" style="width:100%; border-radius:12px; box-shadow: var(--shadow-sm);" />
                <div style="margin-top:16px; text-align:center;"><a href="data:image/jpeg;base64,${b64}" download="austdoor_ai_image.jpg" class="btn btn-primary">⬇️ Tải xuống</a></div>`;
            } else {
                respDiv.innerHTML = `<div style="color:red;">Lỗi kết nối tới máy chủ Vertex AI. Vui lòng kiểm tra lại.</div>`;
            }
            btn.innerHTML = "🎨 Bắt đầu Tạo Ảnh";
            btn.disabled = false;
        };
    }
}

async function callVideoAPI(prompt) {
    try {
        const response = await fetch("http://localhost:8000/api/video", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt: prompt })
        });
        const data = await response.json();
        return data; 
    } catch (e) {
        return null;
    }
}

function bindVideoGenEvents() {
    const btn = document.getElementById('video-btn');
    const input = document.getElementById('video-prompt');
    const respDiv = document.getElementById('video-response');
    
    if (btn && input && respDiv) {
        btn.onclick = async () => {
            const prompt = input.value.trim();
            if (!prompt) return;
            btn.innerHTML = "Đang dựng cảnh...";
            btn.disabled = true;
            respDiv.style.display = "block";
            respDiv.innerHTML = "<i>AI đang khởi tạo model Video...</i>";
            
            const res = await callVideoAPI(prompt);
            if (res && res.status === 'error') {
                respDiv.innerHTML = `<div style="padding:16px; background:#fef2f2; color:#ef4444; border-radius:8px; border-left:4px solid #ef4444;"><b>Hệ thống phản hồi:</b><br/>${res.message}</div>`;
            } else {
                respDiv.innerHTML = `<div style="color:red;">Lỗi kết nối tới API Video.</div>`;
            }
            btn.innerHTML = "🎬 Bắt đầu Tạo Video (Alpha)";
            btn.disabled = false;
        };
    }
}
"""

content += new_functions

with open("austdoor_web/main.js", "w", encoding="utf-8") as f:
    f.write(content)

print("Main JS patched.")
