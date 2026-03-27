import re

with open('austdoor_web/pages.js', 'r', encoding='utf-8') as f:
    text = f.read()

ads_pattern = r'wizard_ads: `.*?`,'
ads_replacement = """wizard_ads: `
        <div class="dashboard-content">
            <div class="page-header">
                <button onclick="window.history.back()" class="btn btn-outline" style="margin-bottom:24px; border-radius:8px;">&larr; Quay lại</button>
                <h1 class="page-title">🎯 Chiến dịch Marketing A-Z</h1>
                <p class="page-subtitle">Tạo chiến dịch marketing hoàn chỉnh cho mọi mục tiêu: bán hàng, event, ra mắt sản phẩm.</p>
            </div>
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm);">
                <h3 style="margin-bottom:16px;">Bước 1: Chọn mục tiêu chiến dịch</h3>
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px; margin-bottom: 24px;">
                    <button class="btn btn-outline active" style="border-color:var(--primary); color:var(--primary); background:var(--abg-blue);">🛒 Bán Sản Phẩm</button>
                    <button class="btn btn-outline">🎉 Sự Kiện Mùa Vụ</button>
                    <button class="btn btn-outline">🚀 Ra Mắt Sản Phẩm</button>
                    <button class="btn btn-outline">👁️ Tăng Sự Nhận Biết</button>
                </div>
                
                <h3 style="margin-bottom:16px;">Bước 2: Nguồn dữ liệu (Bán Sản Phẩm)</h3>
                <div style="margin-bottom: 16px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px; font-size:13px;">🔗 Link sản phẩm (Shopee, Lazada, Tiktok...)</label>
                    <input type="text" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; outline:none;" placeholder="https://shopee.vn/...">
                </div>
                <div style="margin-bottom: 16px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px; font-size:13px;">💰 Giá bán (VNĐ)</label>
                    <input type="text" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; outline:none;" placeholder="Ví dụ: 250.000">
                </div>
                <div style="margin-bottom: 16px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px; font-size:13px;">📝 Thông tin khác (tùy chọn)</label>
                    <textarea id="wizard_ads-prompt" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; min-height:80px; resize:none; outline:none;" placeholder="Nhập điểm nổi bật, khuyến mãi đặc biệt..."></textarea>
                </div>
                <div style="margin-bottom: 24px; border:2px dashed var(--border); border-radius:12px; padding:24px; text-align:center; background:#fafafa; cursor:pointer;">
                    <span style="font-size:24px;">🖼️</span><br/>
                    <b style="color:var(--text-dark);">Ảnh sản phẩm</b><br/>
                    <span style="font-size:12px; color:var(--text-muted);">Kéo thả hoặc click để tải ảnh lên</span>
                </div>
                
                <div style="display:flex; justify-content:flex-end;">
                    <button id="wizard_ads-btn" class="btn btn-primary" style="padding:12px 32px; border-radius:12px; font-weight:600;">Tiếp tục 🚀</button>
                </div>
            </div>
            <div id="wizard_ads-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
        </div>
    `,"""

rewrite_pattern = r'wizard_rewrite: `.*?`,'
rewrite_replacement = """wizard_rewrite: `
        <div class="dashboard-content">
            <div class="page-header">
                <button onclick="window.history.back()" class="btn btn-outline" style="margin-bottom:24px; border-radius:8px;">&larr; Quay lại</button>
                <h1 class="page-title">✨ Viết lại nội dung siêu hạng</h1>
                <p class="page-subtitle">Tick-tick-tick → 5 biến thể viết lại cực đỉnh ngay lập tức.</p>
            </div>
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm);">
                <h3 style="margin-bottom:16px;">Bước 1: Nhập nội dung</h3>
                <div style="display:flex; border-bottom:1px solid var(--border); margin-bottom:16px;">
                    <div style="padding:12px 24px; border-bottom:2px solid var(--primary); color:var(--primary); font-weight:600; cursor:pointer;">📝 Nhập text</div>
                    <div style="padding:12px 24px; color:var(--text-muted); font-weight:500; cursor:pointer;">🔗 Dán link</div>
                    <div style="padding:12px 24px; color:var(--text-muted); font-weight:500; cursor:pointer;">📁 Upload</div>
                </div>
                <div style="margin-bottom: 24px;">
                    <textarea id="wizard_rewrite-prompt" style="width:100%; padding:16px; border:1px solid var(--border); border-radius:12px; min-height:180px; resize:none; outline:none; background:var(--main-bg);" placeholder="Dán nội dung cần viết lại..."></textarea>
                </div>
                <div style="display:flex; justify-content:flex-end;">
                    <button id="wizard_rewrite-btn" class="btn btn-primary" style="padding:12px 32px; border-radius:12px; font-weight:600;">Tiếp theo ➡️</button>
                </div>
            </div>
            <div id="wizard_rewrite-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
        </div>
    `,"""

video_pattern = r'wizard_video: `.*?`,'
video_replacement = """wizard_video: `
        <div class="dashboard-content">
            <div class="page-header">
                <button onclick="window.history.back()" class="btn btn-outline" style="margin-bottom:24px; border-radius:8px;">&larr; Quay lại</button>
                <h1 class="page-title">🎬 Tạo kịch bản video viral</h1>
                <p class="page-subtitle">Tạo kịch bản viral chuyên nghiệp với AI Director Mode.</p>
            </div>
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm);">
                <h3 style="margin-bottom:16px;">Bước 1: Phân tích Input (Smart Analysis)</h3>
                <div style="margin-bottom: 16px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px; font-size:13px;">Phương thức phân tích</label>
                    <div style="display:flex; gap:12px;">
                        <button class="btn btn-outline active" style="border-color:var(--primary); color:var(--primary); background:var(--abg-blue); flex:1;">🎯 Từ khóa</button>
                        <button class="btn btn-outline" style="flex:1;">🔗 Đường dẫn</button>
                        <button class="btn btn-outline" style="flex:1;">💬 Bình luận</button>
                    </div>
                </div>
                <div style="margin-bottom: 16px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px; font-size:13px;">Từ khóa chính (Tối đa 10)</label>
                    <textarea id="wizard_video-prompt" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; min-height:80px; resize:none; outline:none;" placeholder="marketing online, kinh doanh, tiktok viral..."></textarea>
                </div>
                <div style="display:flex; gap:16px; margin-bottom:24px;">
                    <div style="flex:1;">
                        <label style="display:block; font-weight:600; margin-bottom:8px; font-size:13px;">⏳ Thời lượng video</label>
                        <select style="width:100%; padding:10px; border:1px solid var(--border); border-radius:8px; outline:none; background:var(--main-bg);">
                            <option>🎯 30 giây (Shorts)</option>
                            <option>🎯 60 giây (Tiêu chuẩn)</option>
                            <option>🎯 3 phút (Youtube)</option>
                        </select>
                    </div>
                    <div style="flex:1;">
                        <label style="display:block; font-weight:600; margin-bottom:8px; font-size:13px;">🎯 Đối tượng mục tiêu</label>
                        <select style="width:100%; padding:10px; border:1px solid var(--border); border-radius:8px; outline:none; background:var(--main-bg);">
                            <option>🔥 Gen Z (16-24)</option>
                            <option>🔥 Millennials (25-35)</option>
                            <option>🔥 Phụ huynh (35-50)</option>
                        </select>
                    </div>
                    <div style="flex:1;">
                        <label style="display:block; font-weight:600; margin-bottom:8px; font-size:13px;">🤖 ModelAI</label>
                        <select style="width:100%; padding:10px; border:1px solid var(--border); border-radius:8px; outline:none; background:var(--main-bg);">
                            <option>GPT-4o-Mini (1 credit)</option>
                            <option>Claude 3.5 Sonnet (2 credits)</option>
                        </select>
                    </div>
                </div>
                <div style="display:flex; justify-content:flex-end;">
                    <button id="wizard_video-btn" class="btn btn-primary" style="padding:12px 32px; border-radius:12px; font-weight:600;">Tiếp theo ➡️</button>
                </div>
            </div>
            <div id="wizard_video-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
        </div>
    `,"""

text = re.sub(ads_pattern, ads_replacement, text, flags=re.DOTALL)
text = re.sub(rewrite_pattern, rewrite_replacement, text, flags=re.DOTALL)
text = re.sub(video_pattern, video_replacement, text, flags=re.DOTALL)

with open('austdoor_web/pages.js', 'w', encoding='utf-8') as f:
    f.write(text)
