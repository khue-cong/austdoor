import re

with open('austdoor_web/pages.js', 'r', encoding='utf-8') as f:
    text = f.read()

repurpose_pattern = r'wizard_repurpose: `.*?`,'
repurpose_rep = """wizard_repurpose: `
    <div class="dashboard-content">
        <div class="page-header">
            <button onclick="window.history.back()" class="btn btn-outline" style="margin-bottom:24px; border-radius:8px;">&larr; Quay lại</button>
            <h1 class="page-title">♻️ Tái chế mọi nội dung</h1>
            <p class="page-subtitle">Nhập đầu vào bất kỳ, xuất đa định dạng cho mọi nền tảng.</p>
        </div>
        <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
                <h3 style="margin:0;">Bước 1: Cung cấp nội dung mộc</h3>
                <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:600; color:var(--c-purple); background:var(--abg-purple); padding:6px 12px; border-radius:8px;">
                    <input type="checkbox"> 🎨 Kích hoạt Bậc thầy Sao chép Tone Giọng
                </label>
            </div>

            <div style="display:flex; gap:12px; margin-bottom:16px;">
                 <button class="btn btn-outline active" style="padding:6px 16px;">📝 Văn bản</button>
                 <button class="btn btn-outline" style="padding:6px 16px;">🔗 URL</button>
                 <button class="btn btn-outline" style="padding:6px 16px;">📁 File</button>
                 <button class="btn btn-outline" style="padding:6px 16px;">🎙️ Audio/Video</button>
            </div>

            <div style="margin-bottom: 24px;">
                <textarea id="wizard_repurpose-prompt" style="width:100%; padding:16px; border:1px solid var(--border); border-radius:12px; min-height:150px; resize:none; outline:none; background:var(--main-bg);" placeholder="Nhập bản thảo, kịch bản, hay nội dung thô cần xào nấu lại..."></textarea>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center;">
                <div style="display:flex; align-items:center; gap:8px;">
                    <b>🤖 Động cơ AI:</b> 
                    <select style="padding:8px; border-radius:8px; border:1px solid var(--border); outline:none;">
                       <option>Gemini 2.5 Pro</option>
                       <option>Claude 3.5 Sonnet</option>
                    </select>
                </div>
                <button id="wizard_repurpose-btn" class="btn btn-primary" style="padding:12px 32px; border-radius:12px; font-weight:600;">Tiếp theo ➡️</button>
            </div>
        </div>
        <div id="wizard_repurpose-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
    </div>
`,"""

hook_pattern = r'wizard_hook: `.*?`,'
hook_rep = """wizard_hook: `
    <div class="dashboard-content">
        <div class="page-header">
            <button onclick="window.history.back()" class="btn btn-outline" style="margin-bottom:24px; border-radius:8px;">&larr; Quay lại</button>
            <h1 class="page-title">🎣 Sáng tạo tiêu đề hook ấn tượng</h1>
            <p class="page-subtitle">Tạo hàng chục hooks kích thích người đọc ngay giây đầu tiên.</p>
        </div>
        <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm);">
            
            <div style="display:flex; justify-content:center; gap:16px; margin-bottom:24px;">
                 <button class="btn btn-primary" style="padding:8px 32px; border-radius:20px;">📌 Từ Chủ đề</button>
                 <button class="btn btn-outline" style="padding:8px 32px; border-radius:20px;">📄 Từ Nội dung</button>
            </div>

            <div style="margin-bottom: 24px;">
                <label style="display:block; font-weight:600; margin-bottom:8px;">Nhập chủ đề mồi ngòi</label>
                <textarea id="wizard_hook-prompt" style="width:100%; padding:16px; border:1px solid var(--border); border-radius:12px; min-height:80px; resize:none; outline:none; background:var(--main-bg);" placeholder="VD: Khóa học chốt sale, Sản phẩm xà phòng than tre..."></textarea>
            </div>

            <div style="margin-bottom: 24px;">
                <label style="display:block; font-weight:600; margin-bottom:12px;">🎭 Tử huyệt cảm xúc (Chọn tối đa 2)</label>
                <div style="display:flex; flex-wrap:wrap; gap:12px;">
                    <label style="cursor:pointer; background:#f0fdf4; color:#166534; padding:8px 16px; border-radius:8px; border:1px solid #bbf7d0;"><input type="checkbox" checked> 🤔 Tò mò</label>
                    <label style="cursor:pointer; background:#fefce8; color:#854d0e; padding:8px 16px; border-radius:8px; border:1px solid #fef08a;"><input type="checkbox"> ⚡ Cấp bách</label>
                    <label style="cursor:pointer; background:#eff6ff; color:#1e3a8a; padding:8px 16px; border-radius:8px; border:1px solid #bfdbfe;"><input type="checkbox"> 😱 Bất ngờ</label>
                    <label style="cursor:pointer; background:#fef2f2; color:#991b1b; padding:8px 16px; border-radius:8px; border:1px solid #fecaca;"><input type="checkbox" checked> 🔥 Tranh cãi</label>
                    <label style="cursor:pointer; background:#f5f3ff; color:#5b21b6; padding:8px 16px; border-radius:8px; border:1px solid #ddd6fe;"><input type="checkbox"> 😰 Lo lắng</label>
                    <label style="cursor:pointer; background:#fdf2f8; color:#9d174d; padding:8px 16px; border-radius:8px; border:1px solid #fbcfe8;"><input type="checkbox"> 💖 Khao khát</label>
                </div>
            </div>

            <div style="display:flex; gap:16px; margin-bottom:24px;">
                <div style="flex:1;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">📱 Nền tảng</label>
                    <select style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; outline:none; background:var(--main-bg);">
                        <option>TikTok (Hook ngắn)</option>
                        <option>Facebook Reels</option>
                        <option>Youtube Shorts</option>
                    </select>
                </div>
                <div style="flex:1;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">🎯 Đối tượng mục tiêu (Optional)</label>
                    <input type="text" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; outline:none;" placeholder="VD: Sinh viên, Mẹ bỉm sữa...">
                </div>
            </div>

            <div style="display:flex; justify-content:flex-end;">
                <button id="wizard_hook-btn" class="btn btn-primary" style="padding:12px 32px; border-radius:12px; font-weight:600;">Sáng tạo Hook 🔥</button>
            </div>
        </div>
        <div id="wizard_hook-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
    </div>
`,"""

blog_pattern = r'wizard_blog: `.*?`,'
blog_rep = """wizard_blog: `
    <div class="dashboard-content">
        <div class="page-header">
            <button onclick="window.history.back()" class="btn btn-outline" style="margin-bottom:24px; border-radius:8px;">&larr; Quay lại</button>
            <h1 class="page-title">✍️ Viết Blog đỉnh cao (SEO V4)</h1>
            <p class="page-subtitle">Auto Gen Outline, Research Web Deep & Plugin WordPress.</p>
        </div>
        <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 900px; box-shadow: var(--shadow-sm);">
            
            <div style="display:flex; justify-content:space-between; margin-bottom:32px; position:relative;">
                <div style="position:absolute; top:50%; left:0; right:0; height:2px; background:var(--border); z-index:0;"></div>
                <div style="background:var(--primary); color:white; padding:8px 16px; border-radius:20px; font-weight:600; z-index:1;">1. Nhập liệu</div>
                <div style="background:white; border:2px solid var(--border); color:var(--text-muted); padding:8px 16px; border-radius:20px; font-weight:600; z-index:1;">2. Smart Outline</div>
                <div style="background:white; border:2px solid var(--border); color:var(--text-muted); padding:8px 16px; border-radius:20px; font-weight:600; z-index:1;">3. Generation</div>
                <div style="background:white; border:2px solid var(--border); color:var(--text-muted); padding:8px 16px; border-radius:20px; font-weight:600; z-index:1;">4. Publish</div>
            </div>

            <div style="margin-bottom: 24px; display:flex; justify-content:space-between; align-items:center;">
                 <h3 style="margin:0;">Bước 1: Thiết lập Thông tin Bài Viết</h3>
                 <span style="font-size:12px; color:var(--c-blue); background:var(--abg-blue); padding:4px 8px; border-radius:4px; font-weight:600;">Hỗ trợ tối đa 15 bài cùng lúc</span>
            </div>

            <div style="margin-bottom: 16px;">
                <label style="display:block; font-weight:600; margin-bottom:8px;">Chủ đề / Tiêu đề (Mỗi dòng 1 bài)</label>
                <textarea id="wizard_blog-prompt" style="width:100%; padding:16px; border:1px solid var(--border); border-radius:12px; min-height:100px; resize:none; outline:none; background:var(--main-bg);" placeholder="VD: 5 Cách tối ưu chuyển đổi Landing Page..."></textarea>
            </div>

             <div style="display:flex; gap:16px; margin-bottom:24px;">
                <div style="flex:1;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">Giọng điệu (Tone)</label>
                    <select style="width:100%; padding:10px; border:1px solid var(--border); border-radius:8px; outline:none; background:var(--main-bg);">
                        <option>Chuyên gia phân tích</option>
                        <option>Kể chuyện thân thiện</option>
                    </select>
                </div>
                <div style="flex:1;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">Đối tượng người đọc</label>
                    <input type="text" style="width:100%; padding:10px; border:1px solid var(--border); border-radius:8px; outline:none;" placeholder="VD: Doanh nghiệp SMEs...">
                </div>
            </div>

            <div style="margin-bottom:24px;">
                 <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:600;">
                    <input type="checkbox" checked> 🌐 Bật Nghiên Cứu Mạng (Live Web Research for truth)
                </label>
            </div>

            <div style="display:flex; justify-content:flex-end;">
                <button id="wizard_blog-btn" class="btn btn-primary" style="padding:12px 32px; border-radius:12px; font-weight:600;">Tạo Smart Outline 🎯</button>
            </div>
        </div>
        <div id="wizard_blog-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 900px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
    </div>
`,"""

master_pattern = r'wizard_master: `.*?`,'
master_rep = """wizard_master: `
    <div class="dashboard-content">
        <div class="page-header">
            <button onclick="window.history.back()" class="btn btn-outline" style="margin-bottom:24px; border-radius:8px;">&larr; Quay lại</button>
            <h1 class="page-title">👑 Triệu hồi Bậc thầy Copywriting Studio</h1>
            <p class="page-subtitle">23+ Copywriters viết cùng lúc chốt mọi điểm chạm kịch bản đa nền tảng.</p>
        </div>
        <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 900px; box-shadow: var(--shadow-sm);">
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
                 <h3 style="margin:0;">Bước 1: Chọn Nền Tảng Khởi Tạo</h3>
                 <span style="font-weight:700; color:var(--primary);">Đã chọn: <span style="font-size:18px;">2</span> nền tảng</span>
            </div>

            <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:12px; margin-bottom: 24px;">
                  <button class="btn btn-outline active" style="background:var(--abg-blue); border-color:var(--c-blue); color:var(--c-blue); font-weight:600; padding:16px 0;">🔵 Facebook Fanpage</button>
                  <button class="btn btn-outline active" style="background:#f0fdf4; border-color:#166534; color:#166534; font-weight:600; padding:16px 0;">🎵 TikTok Script</button>
                  <button class="btn btn-outline" style="padding:16px 0;">👔 LinkedIn Post</button>
                  <button class="btn btn-outline" style="padding:16px 0;">📧 Email Sequence</button>
                  <button class="btn btn-outline" style="padding:16px 0;">🌐 Landing Page</button>
                  <button class="btn btn-outline" style="padding:16px 0;">💌 Sales Letter</button>
                  <button class="btn btn-outline" style="padding:16px 0;">💬 Zalo/WhatsApp</button>
                  <button class="btn btn-outline" style="padding:16px 0; color:var(--text-muted); font-size:13px; font-style:italic;">+ 7 nền tảng khác...</button>
            </div>

            <div style="margin-bottom: 24px;">
                <label style="display:block; font-weight:600; margin-bottom:8px;">Brief cốt lõi chung cho mọi Master</label>
                <textarea id="wizard_master-prompt" style="width:100%; padding:16px; border:1px solid var(--border); border-radius:12px; min-height:120px; resize:none; outline:none; background:var(--main-bg);" placeholder="Nhập tóm tắt chiến dịch chung (Unique Selling Point, Giá, Target) tại đây..."></textarea>
            </div>

            <div style="display:flex; justify-content:flex-end;">
                <button id="wizard_master-btn" class="btn btn-primary" style="padding:12px 32px; border-radius:12px; font-weight:600;">Tiến hành Triệu Hồi Hàng Loạt 🚀</button>
            </div>
        </div>
        <div id="wizard_master-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 900px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
    </div>
`,"""

text = re.sub(repurpose_pattern, repurpose_rep, text, flags=re.DOTALL)
text = re.sub(hook_pattern, hook_rep, text, flags=re.DOTALL)
text = re.sub(blog_pattern, blog_rep, text, flags=re.DOTALL)
text = re.sub(master_pattern, master_rep, text, flags=re.DOTALL)

with open('austdoor_web/pages.js', 'w', encoding='utf-8') as f:
    f.write(text)
