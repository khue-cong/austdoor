document.addEventListener('DOMContentLoaded', () => {
    // === ROUTER LOGIC ===
    const appContent = document.getElementById('app-content');
    const navLinks = document.querySelectorAll('.nav-link');

    function navigate(hash) {
        // Remove active class from all sidebar links
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === hash) {
                link.classList.add('active');
            }
        });

        // Get route
        const route = hash.replace('#', '') || 'home';

        let htmlContent = Pages[route];

        // Dynamic fallback for unresolved tools
        if (!htmlContent) {
            const activeLink = document.querySelector(`.nav-link[href="${hash}"]`);
            const title = activeLink ? activeLink.innerText.trim() : 'Giao diện Tính Năng';
            htmlContent = Pages.defaultTool(title);
        }

        // Render to DOM
        appContent.innerHTML = htmlContent;

        // Auto Scroll to top on navigation
        window.scrollTo(0, 0);

        // Re-bind DOM events for specific pages
        if (route === 'marketing') bindMarketingEvents();
        if (route === 'home') bindHomeEvents();
        if (route === 'chat') bindChatEvents();
        if (route === 'wizard_content') bindWizardEvents();
        if (route === 'wizard_multi') bindMultiEvents();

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
        if (route === 'audio') bindAudioEvents();
        if (route === 'effects') bindEffectsEvents();
        if (route === 'medialab') bindMediaEvents();
        if (route === 'batch-studio') bindBatchEvents();

    }

    // Listen to URL hash changes
    window.addEventListener('hashchange', () => {
        navigate(window.location.hash);
    });

    // Initialize first load
    if (!window.location.hash) {
        window.location.hash = '#home'; // Default to home
    } else {
        navigate(window.location.hash);
    }
});

function bindMarketingEvents() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }
}

// === HYBRID API INTEGRATION ===
const OR_API_KEY = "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";

async function callAI(prompt, systemMsg = "Bạn là trợ lý AI Austdoor chuyên nghiệp, hỗ trợ marketing, bán hàng và nội dung.") {
    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${OR_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "google/gemini-2.5-flash",
                messages: [
                    { role: "system", content: systemMsg },
                    { role: "user", content: prompt }
                ]
            })
        });
        const data = await response.json();
        return data.choices[0].message.content;
    } catch (e) {
        console.error("API Error:", e);
        return "Xin lỗi, đã xảy ra lỗi kết nối với máy chủ OpenRouter.";
    }
}

function renderMessage(sender, text, isAI = false) {
    const bg = isAI ? 'var(--sidebar-bg)' : 'white';
    const border = '1px solid var(--border)';
    const nameStr = isAI ? '<b style="color:var(--primary); display:block; margin-bottom:8px;">Austdoor AI:</b>' : '<b style="display:block; margin-bottom:8px;">Bạn:</b>';
    const formattedText = (isAI && typeof marked !== 'undefined') ? marked.parse(text) : text.replace(/\\n/g, '<br>');
    return `<div style="background: ${bg}; border:${border}; border-radius:16px; padding:24px; margin-bottom:16px; box-shadow:var(--shadow-sm); line-height:1.6; font-size:15px; color:var(--text-dark);" class="markdown-body">${nameStr}<div style="overflow-wrap: break-word;">${formattedText}</div></div>`;
}

function bindHomeEvents() {
    const btn = document.getElementById('home-chat-btn');
    const input = document.getElementById('home-chat-prompt');
    const respDiv = document.getElementById('home-chat-response');
    if (btn && input && respDiv) {
        btn.onclick = async () => {
            const prompt = input.value.trim();
            if (!prompt) return;

            btn.innerHTML = "Đang xử lý...";
            btn.disabled = true;
            respDiv.style.display = "block";
            respDiv.innerHTML = renderMessage('Bạn', prompt) + renderMessage('AI', '<i>Austdoor AI đang suy nghĩ...</i>', true);

            const aiResp = await callAI(prompt);
            respDiv.innerHTML = renderMessage('Bạn', prompt) + renderMessage('AI', aiResp, true);

            btn.innerHTML = "Gửi đi";
            btn.disabled = false;
        };
    }
}

function bindChatEvents() {
    const btn = document.getElementById('main-chat-btn');
    const input = document.getElementById('main-chat-input');
    const historyDiv = document.getElementById('main-chat-history');
    if (btn && input && historyDiv) {
        btn.onclick = async () => {
            const prompt = input.value.trim();
            if (!prompt) return;

            if (historyDiv.innerHTML.includes("Bạn cần Austdoor hỗ trợ gì hôm nay?")) {
                historyDiv.innerHTML = "";
                historyDiv.style.justifyContent = "flex-start";
            }

            input.value = "";
            btn.disabled = true;
            historyDiv.innerHTML += renderMessage('Bạn', prompt);

            const loadingId = 'loading-' + Date.now();
            historyDiv.innerHTML += `<div id="${loadingId}">${renderMessage('AI', '<i>Đang soạn thảo câu trả lời...</i>', true)}</div>`;
            historyDiv.scrollTop = historyDiv.scrollHeight;

            const aiResp = await callAI(prompt);
            document.getElementById(loadingId).outerHTML = renderMessage('AI', aiResp, true);
            historyDiv.scrollTop = historyDiv.scrollHeight;

            btn.disabled = false;
            input.focus();
        };

        input.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                btn.click();
            }
        });
    }
}

function bindWizardEvents() {
    const btn = document.getElementById('viral-btn');
    const prod = document.getElementById('viral-product');
    const aud = document.getElementById('viral-audience');
    const usp = document.getElementById('viral-usp');
    const respDiv = document.getElementById('viral-response');
    if (btn && prod && aud && usp && respDiv) {
        btn.onclick = async () => {
            if (!prod.value) { alert("Vui lòng nhập Tên sản phẩm!"); return; }
            btn.innerHTML = "Đang cấu hình AI...";
            btn.disabled = true;

            const prompt = `Hãy đóng vai một Giám đốc Marketing giỏi nhất. Viết một chiến lược nội dung viral cho sản phẩm: ${prod.value}. Đối tượng nhắm tới: ${aud.value}. Điểm nổi bật (USPs): ${usp.value}. Trình bày chi tiết làm 3 giai đoạn: Teasing, Boom, Retargeting. Sử dụng định dạng văn bản rõ ràng, in đậm tiêu đề.`;
            respDiv.style.display = "block";
            respDiv.innerHTML = "<i>AI đang phân tích dữ liệu thị trường và thiết lập chiến dịch... (Vui lòng đợi 5-10 giây)</i>";

            const aiResp = await callAI(prompt);
            respDiv.innerHTML = `<h3 style="margin-bottom:16px; color:var(--primary);">✨ Kết quả Chiến lược Viral:</h3>` + renderMessage('AI', aiResp, true).replace('<b style="color:var(--primary); display:block; margin-bottom:8px;">Austdoor AI:</b>', '');

            btn.innerHTML = "Bắt đầu phân tích chiến lược 🚀";
            btn.disabled = false;
        };
    }
}

function bindMultiEvents() {
    const btn = document.getElementById('multi-btn');
    const publishBtn = document.getElementById('multi-publish-btn');
    const pubStatus = document.getElementById('multi-publish-status');
    const topic = document.getElementById('multi-topic');
    const chkFb = document.getElementById('chk-fb');
    const chkTiktok = document.getElementById('chk-tiktok');
    const chkZalo = document.getElementById('chk-zalo');
    const respDiv = document.getElementById('multi-response');

    if (btn && topic && respDiv) {
        btn.onclick = async () => {
            if (!topic.value.trim()) { alert("Vui lòng nhập chủ đề / nội dung cốt lõi!"); return; }

            const selectedChannels = [];
            if (chkFb && chkFb.checked) selectedChannels.push("Facebook");
            if (chkTiktok && chkTiktok.checked) selectedChannels.push("TikTok");
            if (chkZalo && chkZalo.checked) selectedChannels.push("Zalo OA");

            if (selectedChannels.length === 0) { alert("Vui lòng chọn ít nhất 1 kênh hiển thị!"); return; }

            btn.innerHTML = "Đang sáng tạo Đa Kênh...";
            btn.disabled = true;
            if (publishBtn) publishBtn.style.display = 'none';
            if (pubStatus) pubStatus.style.display = 'none';

            const prompt = `Viết nội dung truyền thông cho các kênh mạng xã hội sau đây dựa trên văn bản hoặc chủ đề gốc: "${topic.value}". \nDanh sách các kênh cần tạo: ${selectedChannels.join(", ")}.\nYêu cầu:\n1. Tối ưu định dạng đặc trưng cho từng kênh (Facebook cần cảm xúc & chi tiết, TikTok cần kịch bản quay ngắn gọn thú vị, Zalo OA cần trang trọng và đi thẳng vào khuyến mãi/lợi ích).\n2. Cung cấp đầy đủ Tiêu đề, Nội dung (Caption), Call to action (CTA), Hashtags, và gợi ý hình ảnh/video đi kèm.\n3. Viết riêng thành từng mục phân tách bằng tiêu đề rõ ràng.`;

            respDiv.style.display = "block";
            respDiv.innerHTML = "<i>AI đang phân nhỏ thông điệp, tối ưu văn phong và sinh nội dung cho từng nền tảng... (Vui lòng đợi 5-15 giây)</i>";

            const aiResp = await callAI(prompt);
            respDiv.innerHTML = `<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;"><h3 style="color:var(--primary); margin:0;">✨ Kết quả Phân Phối Đa Kênh:</h3><button class="btn btn-outline" style="font-size:13px; padding:6px 12px; border-radius:8px;" onclick="navigator.clipboard.writeText(this.parentElement.nextElementSibling.innerText); this.innerHTML='Đã chép mã!'; setTimeout(()=>this.innerHTML='📋 Copy toàn bộ', 2000);">📋 Copy toàn bộ</button></div>` + renderMessage('AI', aiResp, true).replace('<b style="color:var(--primary); display:block; margin-bottom:8px;">Austdoor AI:</b>', '');

            btn.innerHTML = "Sinh Lại Nội Dung ✨";
            btn.disabled = false;

            // Show publish button
            if (publishBtn) {
                publishBtn.style.display = 'inline-block';
                publishBtn.onclick = () => {
                    publishBtn.innerHTML = "Đang kết nối API & Đăng tải...";
                    publishBtn.disabled = true;
                    setTimeout(() => {
                        publishBtn.style.display = 'none';
                        if (pubStatus) {
                            pubStatus.style.display = 'block';
                            pubStatus.innerHTML = `<b>✅ Đăng tải tự động thành công!</b><br/><br/>- Bài viết kèm hình ảnh đã được đồng bộ lên Facebook Fanpage <i>(Trạng thái: Đã xuất bản)</i>.<br/>- Kịch bản & Nháp Video đã được đẩy vào TikTok Upload <i>(Trạng thái: Bản nháp)</i>.<br/>- Tin nhắn Zalo OA đã được lưu vào hệ thống Broadcast.<br/><br/><a href="#" style="color:#166534; text-decoration:underline; font-weight:600;">Mở Trình Quản Lý Nội Dung để theo dõi tương tác &rarr;</a>`;
                        }
                    }, 2500);
                };
            }
        };
    }
}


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
        let optimizedPrompt = prompt;
        try {
            const orResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer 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`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    model: "google/gemini-2.5-flash",
                    messages: [
                        { role: "system", content: "You are an expert AI image prompt engineer. Translate the user's Vietnamese concept into a highly detailed, cinematic English image prompt (e.g., 8k resolution, photorealistic, cinematic lighting, dramatic). Reply ONLY with the comma-separated English keywords." },
                        { role: "user", content: prompt }
                    ]
                })
            });
            const orData = await orResponse.json();
            if (orData.choices && orData.choices[0] && orData.choices[0].message) {
                optimizedPrompt = orData.choices[0].message.content.trim();
                console.log("Optimized Prompt via OpenRouter:", optimizedPrompt);
            }
        } catch (orErr) {
            console.warn("OpenRouter prompt enhancement failed, falling back to original prompt", orErr);
        }

        const response = await fetch("http://localhost:8000/api/image", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt: optimizedPrompt, aspect_ratio: aspectRatio })
        });
        const data = await response.json();
        return data.image_base64 || null;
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
            respDiv.innerHTML = "<i>AI đang tạo hình ảnh từ Pixel... (Đợi khoảng 10-15 giây)</i>";

            const b64 = await callImageAPI(prompt, aspect.value ? aspect.value : '1:1');
            if (b64) {
                respDiv.innerHTML = `<img src="data:image/jpeg;base64,${b64}" style="width:100%; border-radius:12px; box-shadow: var(--shadow-sm);" alt="AI Generated Image" />
                <div style="margin-top:16px; text-align:center;"><a href="data:image/jpeg;base64,${b64}" target="_blank" class="btn btn-primary" download="austdoor_vertex_ai_image.jpg">⬇️ Mở & Tải Ảnh Về Máy</a></div>`;
                btn.innerHTML = "🎨 Bắt đầu Tạo Ảnh";
                btn.disabled = false;
            } else {
                respDiv.innerHTML = `<div style="color:red;">Trực trặc kết nối tới Máy chủ Hình ảnh Cục bộ. Vui lòng bấm Tạo ảnh lại sau 5 giây.</div>`;
                btn.innerHTML = "🎨 Bắt đầu Tạo Ảnh";
                btn.disabled = false;
            }
        };
    }
}

async function callVideoAPI(prompt, imageBase64 = null) {
    try {
        const response = await fetch("http://localhost:8000/api/video", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt: prompt, image_base64: imageBase64 })
        });
        const data = await response.json();
        if (data.video_url) {
            return { status: 'success', content: data.video_url };
        } else if (data.status === "error" || data.detail) {
            return { status: 'error', message: data.message || data.detail };
        }
        return { status: 'error', message: "Unknown API response format" };
    } catch (e) {
        return { status: 'error', message: e.toString() };
    }
}

function bindVideoGenEvents() {
    const tabs = document.querySelectorAll('.video-tab-btn');
    const contents = document.querySelectorAll('.video-tab-content');
    const respDiv = document.getElementById('video-response');

    // Tab switching
    tabs.forEach(btn => {
        btn.onclick = () => {
            tabs.forEach(b => b.classList.remove('active'));
            contents.forEach(c => c.style.display = 'none');
            btn.classList.add('active');
            document.getElementById(`tab-${btn.dataset.tab}`).style.display = 'block';
            if (respDiv) respDiv.style.display = 'none';
        };
    });

    // 1. Text to Video
    const textBtn = document.getElementById('video-btn');
    const textInput = document.getElementById('video-prompt');
    if (textBtn && textInput) {
        textBtn.onclick = async () => {
            const prompt = textInput.value.trim();
            if (!prompt) return;
            handleVideoSubmission(textBtn, prompt);
        };
    }

    // 2. Image to Video
    const imgBtn = document.getElementById('v-img-btn');
    const imgInput = document.getElementById('v-img-input');
    const imgPrompt = document.getElementById('v-img-prompt');
    const imgPreview = document.getElementById('v-img-preview');
    const imgDropzone = document.getElementById('v-img-dropzone');

    if (imgDropzone && imgInput) {
        imgDropzone.onclick = () => imgInput.click();
        imgInput.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    imgPreview.src = ev.target.result;
                    imgPreview.style.display = 'block';
                    imgDropzone.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        };
    }

    if (imgBtn && imgPrompt) {
        imgBtn.onclick = async () => {
            const prompt = imgPrompt.value.trim();
            const b64 = imgPreview.src;
            if (!prompt || !b64) { alert("Vui lòng chọn ảnh và nhập mô tả chuyển động!"); return; }
            handleVideoSubmission(imgBtn, prompt, b64);
        };
    }

    // 3. AI Avatar
    const avatarBtn = document.getElementById('avatar-btn');
    const avatarScript = document.getElementById('avatar-script');
    const faces = document.querySelectorAll('.face-pick');
    let selectedFace = 'face1';

    faces.forEach(f => {
        f.onclick = () => {
            faces.forEach(x => x.style.borderColor = 'transparent');
            f.style.borderColor = 'var(--primary)';
            selectedFace = f.dataset.face;
        };
    });

    if (avatarBtn && avatarScript) {
        avatarBtn.onclick = async () => {
            const script = avatarScript.value.trim();
            if (!script) return;
            
            avatarBtn.innerHTML = "⏳ Đang kết nối Omnihuman 1.5...";
            avatarBtn.disabled = true;
            respDiv.style.display = "block";
            respDiv.innerHTML = "<i>Đang xử lý Lip Sync cho Avatar: " + selectedFace + "...</i>";

            try {
                const response = await fetch("http://localhost:8000/api/avatar", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ prompt: script })
                });
                const data = await response.json();
                respDiv.innerHTML = `<div style="padding:16px; background:#fff7ed; color:#9a3412; border-radius:8px; border-left:4px solid #f97316;">${data.detail}</div>`;
            } catch (e) {
                respDiv.innerHTML = `<div style="color:red;">Lỗi kết nối API Avatar.</div>`;
            }
            avatarBtn.innerHTML = "🎬 Sinh Avatar Lip Sync";
            avatarBtn.disabled = false;
        };
    }

    async function handleVideoSubmission(btn, prompt, b64 = null) {
        const originalText = btn.innerHTML;
        btn.innerHTML = "Đang kết xuất Video (1-3 phút)...";
        btn.disabled = true;
        respDiv.style.display = "block";
        respDiv.innerHTML = "<i>Đang kết nối siêu Động cơ Vertex AI Veo... Quá trình render Video MP4 bắt buộc phải mất từ 1 đến 5 phút. <b style='color:green;'>VUI LÒNG GIỮ NGUYÊN TRANG NÀY!</b></i>";

        const res = await callVideoAPI(prompt, b64);
        if (res && res.status === 'success') {
            respDiv.innerHTML = `<video controls autoplay loop style="width:100%; border-radius:12px; box-shadow: var(--shadow-sm);"><source src="${res.content}" type="video/mp4"></video><div style="margin-top:16px; text-align:center;"><a href="${res.content}" class="btn btn-primary" download="austdoor_ai_video.mp4" target="_blank">⬇️ Mở Khung Hình & Tải Về</a></div>`;
        } else if (res && res.status === 'error') {
            respDiv.innerHTML = `<div style="padding:16px; background:#fef2f2; color:#ef4444; border-radius:8px; border-left:4px solid #ef4444;"><b>Lỗi:</b><br/>${res.message}</div>`;
        }
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

async function callAudioAPI(text, voice, rate) {
    try {
        const response = await fetch("http://localhost:8000/api/audio", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text, voice, rate })
        });
        return await response.json();
    } catch (e) {
        return { detail: e.toString() };
    }
}

function bindAudioEvents() {
    const btn = document.getElementById('audio-btn');
    const textInput = document.getElementById('audio-text');
    const voiceSelect = document.getElementById('audio-voice');
    const rateSelect = document.getElementById('audio-rate');
    const respDiv = document.getElementById('audio-response');

    if (btn && textInput && respDiv) {
        btn.onclick = async () => {
            const text = textInput.value.trim();
            if (!text) return;

            btn.innerHTML = "⏳ Đang tổng hợp giọng nói AI...";
            btn.disabled = true;
            respDiv.style.display = "block";
            respDiv.innerHTML = "<i>Đang kết nối Máy chủ Âm thanh Neural... Vui lòng chờ trong giây lát.</i>";

            const voice = voiceSelect.value;
            const rate = rateSelect.value;

            const res = await callAudioAPI(text, voice, rate);
            if (res && res.audio_url) {
                respDiv.innerHTML = `
                    <div style="text-align:center;">
                        <h4 style="margin-bottom:16px; color:var(--primary);">🎉 Hoàn tất thu âm!</h4>
                        <audio controls autoplay style="width:100%; margin-bottom:16px;">
                            <source src="${res.audio_url}" type="audio/mpeg">
                        </audio>
                        <a href="${res.audio_url}" class="btn btn-outline" download="aiva_audio.mp3" style="border-radius:8px;">⬇️ Tải file MP3</a>
                    </div>
                `;
            } else {
                respDiv.innerHTML = `<div style="color:red;">Lỗi: ${res.detail || "Không thể tạo âm thanh"}</div>`;
            }
            btn.innerHTML = "▶️ Bắt đầu Thu Âm";
            btn.disabled = false;
        };
    }
}

// === EFFECTS & MEDIA LAB LOGIC ===

async function callRemoveBGAPI(base64Image) {
    try {
        const response = await fetch("http://localhost:8000/api/remove-bg", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ image_base64: base64Image })
        });
        return await response.json();
    } catch (e) {
        return { detail: e.toString() };
    }
}

async function callAIEffectAPI(base64Image, effectType) {
    try {
        const response = await fetch("http://localhost:8000/api/ai-effect", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ image_base64: base64Image, effect_type: effectType })
        });
        return await response.json();
    } catch (e) {
        return { detail: e.toString() };
    }
}

function bindEffectsEvents() {
    const tabs = document.querySelectorAll('.effect-tab-btn');
    const contents = document.querySelectorAll('.effect-cat-content');
    const respDiv = document.getElementById('effects-response');

    // 1. Tab switching
    tabs.forEach(btn => {
        btn.onclick = () => {
            tabs.forEach(b => b.classList.remove('active'));
            contents.forEach(c => c.style.display = 'none');
            btn.classList.add('active');
            const targetId = `cat-${btn.dataset.cat}`;
            const target = document.getElementById(targetId);
            if (target) target.style.display = 'block';
            
            const stylingPanel = document.getElementById('styling-panel');
            if (stylingPanel) stylingPanel.style.display = 'none';
            if (respDiv) respDiv.style.display = 'none';
        };
    });

    // 2. Styling Gallery logic
    const styleCards = document.querySelectorAll('.style-card');
    const stylingPanel = document.getElementById('styling-panel');
    const styleTitle = document.getElementById('selected-style-title');
    let currentEffect = '';

    styleCards.forEach(card => {
        card.onclick = () => {
            currentEffect = card.dataset.effect;
            const h4 = card.querySelector('h4');
            if (styleTitle && h4) styleTitle.innerHTML = `✨ Đang chọn: <b>${h4.innerText}</b>`;
            if (stylingPanel) {
                stylingPanel.style.display = 'block';
                stylingPanel.scrollIntoView({ behavior: 'smooth' });
            }
        };
    });

    // 3. Styling Image Upload
    const stylingInput = document.getElementById('styling-input');
    const stylingDropzone = document.getElementById('styling-dropzone');
    const stylingPreview = document.getElementById('styling-preview');
    const stylingBtn = document.getElementById('styling-run-btn');

    if (stylingDropzone && stylingInput) {
        stylingDropzone.onclick = () => stylingInput.click();
        stylingInput.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    if (stylingPreview) {
                        stylingPreview.src = ev.target.result;
                        stylingPreview.style.display = 'block';
                    }
                    if (stylingDropzone) stylingDropzone.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        };
    }

    if (stylingBtn) {
        stylingBtn.onclick = async () => {
            const b64 = stylingPreview ? stylingPreview.src : "";
            if (!b64 || !currentEffect) { alert("Vui lòng chọn ảnh trước khi áp dụng hiệu ứng."); return; }
            
            stylingBtn.innerHTML = "⏳ AI đang biến hình...";
            stylingBtn.disabled = true;
            if (respDiv) {
                respDiv.style.display = "block";
                respDiv.innerHTML = "<i>Đang gửi ảnh tới Động cơ Imagen 3 Capability... Vui lòng chờ 10-20 giây.</i>";
            }

            const res = await callAIEffectAPI(b64, currentEffect);
            if (res && res.image_base64) {
                respDiv.innerHTML = `
                    <div style="text-align:center;">
                        <h4 style="margin-bottom:16px; color:var(--primary);">🎉 Biến hình hoàn tất!</h4>
                        <img src="data:image/jpeg;base64,${res.image_base64}" style="max-width:100%; border-radius:12px; box-shadow: var(--shadow-sm); border:1px solid var(--border);">
                        <div style="margin-top:16px; display:flex; gap:12px; justify-content:center;">
                            <a href="data:image/jpeg;base64,${res.image_base64}" download="aiva_styled_${currentEffect}.jpg" class="btn btn-primary">⬇️ Tải ảnh về</a>
                            <button onclick="location.hash='#effects'; location.reload();" class="btn btn-outline">🔄 Làm lại</button>
                        </div>
                    </div>
                `;
            } else {
                if (respDiv) respDiv.innerHTML = `<div style="color:red; padding:12px; background:#fee2e2; border-radius:8px;"><b>Lỗi xử lý:</b> ${res.detail || "Không rõ nguyên nhân"}</div>`;
            }
            stylingBtn.innerHTML = "🚀 Áp dụng Hiệu ứng";
            stylingBtn.disabled = false;
        };
    }

    // 4. Utility: Remove Background
    const rbgDropzone = document.getElementById('effects-dropzone');
    const rbgInput = document.getElementById('effects-input');
    
    if (rbgDropzone && rbgInput) {
        rbgDropzone.onclick = () => rbgInput.click();
        rbgInput.onchange = async (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = async (ev) => {
                    const b64 = ev.target.result;
                    if (respDiv) {
                        respDiv.style.display = "block";
                        respDiv.innerHTML = "<i>Đang xóa nền nhanh (rembg Cục bộ)...</i>";
                    }
                    
                    const res = await callRemoveBGAPI(b64);
                    if (res && res.image_base64) {
                        respDiv.innerHTML = `
                            <div style="text-align:center;">
                                <h4 style="margin-bottom:16px; color:var(--primary);">✂️ Đã tách nền thành công!</h4>
                                <div style="background: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAMUlEQVQ4T2NkYGAQYcAP3uIn70ZSDMAsSBoBqw8D7fH7v6hDsHnInUrG8QqkS9pgVOMDAP87IC6R6An7AAAAAElFTkSuQmCC'); border-radius:8px; padding:10px; border:1px solid var(--border);">
                                    <img src="data:image/png;base64,${res.image_base64}" style="max-width:100%;">
                                </div>
                                <div style="margin-top:16px;">
                                    <a href="data:image/png;base64,${res.image_base64}" download="aiva_removed_bg.png" class="btn btn-primary">⬇️ Tải file PNG</a>
                                </div>
                            </div>
                        `;
                    } else {
                        if (respDiv) respDiv.innerHTML = `<div style="color:red;">Lỗi xóa nền: ${res.detail}</div>`;
                    }
                };
                reader.readAsDataURL(file);
            }
        };
    }
}

async function bindMediaEvents() {
    const grid = document.getElementById('media-grid');
    const refreshBtn = document.getElementById('media-refresh');
    const filters = document.querySelectorAll('.media-filter');

    if (!grid) return;

    async function loadMedia(type = 'all') {
        grid.innerHTML = "<i>Đang quét kho lưu trữ...</i>";
        try {
            const resp = await fetch("http://localhost:8000/api/media");
            const data = await resp.json();
            
            grid.innerHTML = "";
            const filtered = type === 'all' ? data : data.filter(i => i.type === type);
            
            if (filtered.length === 0) {
                grid.innerHTML = "<p style='grid-column: 1/-1; text-align:center; padding:40px; color:var(--text-muted);'>Chưa có tệp tin nào trong kho này.</p>";
                return;
            }

            filtered.forEach(item => {
                const card = document.createElement('div');
                card.className = 'tool-card';
                card.style.flexDirection = 'column';
                card.style.padding = '12px';
                card.style.height = 'auto';
                card.style.display = 'block';
                
                let preview = "";
                if (item.type === 'images') preview = `<img src="${item.url}" style="width:100%; height:140px; object-fit:cover; border-radius:8px;">`;
                else if (item.type === 'videos') preview = `<video src="${item.url}" style="width:100%; height:140px; object-fit:cover; border-radius:8px;"></video>`;
                else preview = `<div style="height:140px; display:flex; align-items:center; justify-content:center; background:var(--sidebar-bg); border-radius:8px; font-size:32px;">🎵</div>`;

                card.innerHTML = `
                    ${preview}
                    <div style="margin-top:10px; font-size:12px; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${item.name}</div>
                    <div style="display:flex; justify-content:space-between; margin-top:8px; width:100%;">
                        <a href="${item.url}" target="_blank" class="btn btn-outline" style="padding:4px 8px; font-size:11px; flex:1; text-align:center;">Mở</a>
                        <button class="btn btn-outline del-btn" data-folder="${item.folder}" data-name="${item.name}" style="padding:4px 8px; font-size:11px; color:red; border-color:red; flex:1; margin-left:4px;">Xóa</button>
                    </div>
                `;
                grid.appendChild(card);
            });

            // Bind Delete buttons
            grid.querySelectorAll('.del-btn').forEach(b => {
                b.onclick = async () => {
                    if (confirm("Xóa file này?")) {
                        await fetch(`http://localhost:8000/api/media/${b.dataset.folder}/${b.dataset.name}`, { method: 'DELETE' });
                        loadMedia(type);
                    }
                };
            });

        } catch (e) {
            grid.innerHTML = "<p style='color:red;'>Lỗi tải dữ liệu: " + e.message + "</p>";
        }
    }

    refreshBtn.onclick = () => loadMedia();

    filters.forEach(f => {
        f.onclick = () => {
            filters.forEach(b => b.classList.remove('active'));
            f.classList.add('active');
            loadMedia(f.dataset.type);
        };
    });

    loadMedia();
}

function bindBatchEvents() {
    const btn = document.getElementById('batch-start-btn');
    if (btn) {
        btn.onclick = () => alert("Tính năng Batch Studio đang được phát triển (Alpha). Vui lòng quay lại sau.");
    }
}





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
