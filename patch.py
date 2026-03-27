import re

with open("austdoor_web/pages.js", "r", encoding="utf-8") as f:
    content = f.read()

# Replace images section
images_new = '''    images: `
        <div class="dashboard-content">
            <div class="page-header" style="margin-bottom: 32px;">
                <h1 class="page-title">🖼️ Austdoor Hình ảnh (Tạo ảnh AI)</h1>
                <p class="page-subtitle">Vẽ mọi thứ bạn có thể tưởng tượng với Google Vertex AI Imagen-3.</p>
            </div>
            
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm);">
                <div style="margin-bottom: 24px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">Mô tả hình ảnh bạn muốn tạo</label>
                    <textarea id="image-prompt" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; min-height:100px; resize:none; outline:none;" placeholder="Ví dụ: Một ngôi nhà hiện đại với cửa cuốn Austdoor khe thoáng màu ghi sáng, ánh nắng buổi sáng rọi vào..."></textarea>
                </div>
                <div style="display:flex; gap: 16px; margin-bottom: 24px;">
                    <div style="flex:1;">
                        <label style="display:block; font-weight:600; margin-bottom:8px;">Tỷ lệ khung hình</label>
                        <select id="image-aspect" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; outline:none; background:var(--sidebar-bg);">
                            <option value="1:1">Vuông (1:1)</option>
                            <option value="16:9">Ngang (16:9)</option>
                            <option value="9:16">Dọc (9:16)</option>
                        </select>
                    </div>
                </div>
                <button id="image-btn" class="btn btn-primary" style="padding:12px 24px; border-radius:12px; font-weight:600;">🎨 Bắt đầu Tạo Ảnh</button>
            </div>
            
            <div id="image-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
        </div>
    `,'''
content = re.sub(r'images: `.*?`,\n(.*?)video: `', images_new + r'\n\1video: `', content, flags=re.DOTALL)

# Replace video section
video_new = '''    video: `
        <div class="dashboard-content">
            <div class="page-header" style="margin-bottom: 32px;">
                <h1 class="page-title">🎥 Austdoor Video</h1>
                <p class="page-subtitle">Sản xuất video marketing thế hệ mới bằng trí tuệ nhân tạo.</p>
            </div>
            
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm);">
                <div style="margin-bottom: 24px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">Mô tả kịch bản để tạo Video ngắn</label>
                    <textarea id="video-prompt" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; min-height:100px; resize:none; outline:none;" placeholder="Ví dụ: Đoạn video chậm quay cảnh một cửa cuốn đang cuộn lên mượt mà..."></textarea>
                </div>
                <button id="video-btn" class="btn btn-primary" style="padding:12px 24px; border-radius:12px; font-weight:600;">🎬 Bắt đầu Tạo Video (Alpha)</button>
            </div>
            
            <div id="video-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
        </div>
    `,'''
content = re.sub(r'video: `.*?`,\n', video_new + '\n', content, flags=re.DOTALL)

# Marketing Tools Template 
def make_wizard(key, title, subtitle, btn_text, hints):
    return f"""
    {key}: `
        <div class="dashboard-content">
            <div class="page-header">
                <button onclick="window.history.back()" class="btn btn-outline" style="margin-bottom:24px; border-radius:8px;">&larr; Quay lại</button>
                <h1 class="page-title">🎯 {title}</h1>
                <p class="page-subtitle">{subtitle}</p>
            </div>
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm);">
                <div style="margin-bottom: 24px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">Chi tiết yêu cầu</label>
                    <textarea id="{key}-prompt" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; min-height:150px; resize:none; outline:none;" placeholder="{hints}"></textarea>
                </div>
                <button id="{key}-btn" class="btn btn-primary" style="padding:12px 24px; border-radius:12px; font-weight:600;">{btn_text}</button>
            </div>
            <div id="{key}-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
        </div>
    `,
"""

new_tools = ""
new_tools += make_wizard('wizard_ads', 'Chiến dịch Marketing A-Z', 'Tạo chiến dịch marketing hoàn chỉnh cho mọi mục tiêu.', 'Phân tích & Lên Chiến Dịch 🚀', 'Nhập mục tiêu chiến dịch, sản phẩm, và thời gian chạy...')
new_tools += make_wizard('wizard_rewrite', 'Viết lại nội dung siêu hạng', 'Tạo ra 5 biến thể viết lại cực đỉnh ngay lập tức.', '✨ Viết Lại Siêu Hạng', 'Dán nội dung cũ của bạn vào đây...')
new_tools += make_wizard('wizard_sales', 'Viết bài bán hàng/marketing', 'Viết copy bán hàng chuyên nghiệp với các bộ Framework.', 'Viết Copy Bán Hàng ✍️', 'Sản phẩm của bạn là gì, pain point của KH là gì? ...')
new_tools += make_wizard('wizard_clone', 'Bậc thầy sao chép', 'AI phân tích và nhân bản phong cách viết.', 'Nhân Bản Phong Cách 🎨', 'Dán bài viết mẫu cực hay mà bạn muốn học theo phong cách...')
new_tools += make_wizard('wizard_repurpose', 'Tái chế mọi nội dung', 'Chuyển đổi nội dung thành nhiều format khác nhau.', 'Tái Chế Nội Dung ♻️', 'Dán bài viết cần tái chế...')
new_tools += make_wizard('wizard_video', 'Tạo kịch bản video viral', 'Tạo kịch bản viral chuyên nghiệp với AI Director Mode.', 'Viết Kịch Bản 🎬', 'Nguồn gốc câu chuyện hay nội dung chính của video là gì?')
new_tools += make_wizard('wizard_hook', 'Sáng tạo tiêu đề hook ấn tượng', 'Tạo hooks viral trong 30 giây.', 'Tử Huyệt Cảm Xúc 🎣', 'Chủ đề của bạn là gì? (Ví dụ: 3 sai lầm chống thấm)')
new_tools += make_wizard('wizard_blog', 'Viết Blog đỉnh cao', 'Viết content chuẩn SEO cực nhanh.', 'Bắt Đầu Viết Blog ✍️', 'Từ khóa chính và các ý cần triển khai trong blog...')
new_tools += make_wizard('wizard_master', 'Triệu hồi Bậc thầy ngôn từ', 'Mời các bậc thầy copywriting huyền thoại viết cho bạn.', 'Triệu Hồi Bậc Thầy 👑', 'Thông điệp bạn muốn chuyển tải là gì? Bậc thầy nào bạn chọn?')

content = content.replace('wizard_ads: `<div class="dashboard-content"><h1 class="page-title">🎯 Chiến dịch Ads A-Z</h1><p class="page-subtitle">Tính năng đang được tích hợp nâng cao.</p></div>`,', new_tools)

# Patch the marketing template tools-grid to include all these new tools
marketing_injection = """
                    <a href="#wizard_ads" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-orange-light">
                            <div class="card-icon"><span style="font-size:24px;">🎯</span></div>
                            <div class="card-content"><h3>Chiến dịch Ads A-Z</h3><p>Tạo chiến dịch marketing toàn diện.</p></div>
                        </div>
                    </a>
                    <a href="#wizard_rewrite" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-blue-light">
                            <div class="card-icon"><span style="font-size:24px;">✨</span></div>
                            <div class="card-content"><h3>Viết lại siêu hạng</h3><p>5 biến thể viết lại cực đỉnh.</p></div>
                        </div>
                    </a>
                    <a href="#wizard_sales" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-green-light">
                            <div class="card-icon"><span style="font-size:24px;">📝</span></div>
                            <div class="card-content"><h3>Viết Copy Bán Hàng</h3><p>Framework tâm lý học.</p></div>
                        </div>
                    </a>
                    <a href="#wizard_clone" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-purple-light">
                            <div class="card-icon"><span style="font-size:24px;">🎨</span></div>
                            <div class="card-content"><h3>Bậc thầy sao chép</h3><p>Nhân bản phong cách.</p></div>
                        </div>
                    </a>
                    <a href="#wizard_repurpose" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-orange-light">
                            <div class="card-icon"><span style="font-size:24px;">♻️</span></div>
                            <div class="card-content"><h3>Tái chế mọi nội dung</h3><p>Đa dạng hóa định dạng.</p></div>
                        </div>
                    </a>
                    <a href="#wizard_video" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-pink-light">
                            <div class="card-icon"><span style="font-size:24px;">🎬</span></div>
                            <div class="card-content"><h3>Kịch bản Video Viral</h3><p>Director Mode AI.</p></div>
                        </div>
                    </a>
                    <a href="#wizard_hook" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-blue-light">
                            <div class="card-icon"><span style="font-size:24px;">🎣</span></div>
                            <div class="card-content"><h3>Tiêu đề Hook</h3><p>Tử huyệt cảm xúc siêu hút.</p></div>
                        </div>
                    </a>
                    <a href="#wizard_blog" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-green-light">
                            <div class="card-icon"><span style="font-size:24px;">✍️</span></div>
                            <div class="card-content"><h3>Viết Blog đỉnh cao</h3><p>SEO content lên TOP dễ dàng.</p></div>
                        </div>
                    </a>
                    <a href="#wizard_master" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-purple-light">
                            <div class="card-icon"><span style="font-size:24px;">👑</span></div>
                            <div class="card-content"><h3>Bậc thầy ngôn từ</h3><p>Triệu hồi 23+ Copywriters.</p></div>
                        </div>
                    </a>
"""

content = content.replace('''<a href="#wizard_ads" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-blue-light">
                            <div class="card-icon"><span style="font-size:24px;">🎯</span></div>
                            <div class="card-content"><h3>Chiến dịch Ads A-Z</h3><p>Tạo landing page copy và quảng cáo mượt mà.</p></div>
                        </div>
                    </a>''', marketing_injection)

with open("austdoor_web/pages.js", "w", encoding="utf-8") as f:
    f.write(content)

print("Pages patched.")
