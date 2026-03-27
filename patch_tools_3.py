import re

with open('austdoor_web/pages.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Replace wizard_content
content_pattern = r'wizard_content: `.*?`,'
content_rep = """wizard_content: `
        <div class="dashboard-content">
            <div class="page-header">
                <button onclick="window.history.back()" class="btn btn-outline" style="margin-bottom:24px; border-radius:8px;">&larr; Quay lại</button>
                <h1 class="page-title">🔥 Nhà máy sản xuất ý tưởng</h1>
                <p class="page-subtitle">Tạo ý tưởng + nội dung viral chỉ trong 1 công cụ, có thể nhập ý tưởng có sẵn.</p>
            </div>
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 900px; box-shadow: var(--shadow-sm);">
                <div style="display:flex; border-bottom:1px solid var(--border); margin-bottom:24px;">
                    <div style="padding:12px 24px; border-bottom:2px solid var(--primary); color:var(--primary); font-weight:600; cursor:pointer;">💡 Tạo ý tưởng mới</div>
                    <div style="padding:12px 24px; color:var(--text-muted); font-weight:500; cursor:pointer;">📥 Nhập ý tưởng có sẵn</div>
                </div>
                
                <div style="margin-bottom: 24px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">Chủ đề / Sản phẩm cốt lõi</label>
                    <textarea id="wizard_content-prompt" style="width:100%; padding:16px; border:1px solid var(--border); border-radius:12px; min-height:100px; outline:none; background:var(--main-bg);" placeholder="VD: Kem dưỡng trắng da Hana, Khóa học marketing online..."></textarea>
                </div>
                
                <div style="display:flex; gap:16px; margin-bottom:24px;">
                    <div style="flex:1;">
                        <label style="display:block; font-weight:600; margin-bottom:8px;">Kênh (Channel)</label>
                        <select style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; outline:none; background:var(--main-bg);">
                            <option>Facebook</option>
                            <option>TikTok</option>
                            <option>Instagram</option>
                        </select>
                    </div>
                    <div style="flex:2;">
                        <label style="display:block; font-weight:600; margin-bottom:8px;">Đối tượng (Audience) <button class="btn btn-outline" style="padding:2px 8px; font-size:11px; float:right;">🪄 Tự điền</button></label>
                        <input type="text" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; outline:none;" placeholder="VD: Chủ spa mới mở, Freelancer 25-35">
                    </div>
                </div>

                <div style="margin-bottom:24px; background:#fafafa; border:1px solid var(--border); border-radius:8px; padding:16px; cursor:pointer;">
                    <div style="font-weight:600; display:flex; justify-content:space-between;">⚙️ Cài đặt nâng cao (Góc nhìn, Bối cảnh) <span>+</span></div>
                </div>

                <div style="margin-bottom:24px;">
                    <label style="display:block; font-weight:600; margin-bottom:12px;">Nút bấm Smart Combo (Kết hợp insight)</label>
                    <div style="display:flex; flex-wrap:wrap; gap:8px;">
                        <button class="btn btn-outline" style="border-radius:20px; padding:6px 12px; font-size:13px; background:var(--abg-orange); color:var(--c-orange); border-color:var(--c-orange);">Đa năng</button>
                        <button class="btn btn-outline" style="border-radius:20px; padding:6px 12px; font-size:13px;">Sản phẩm Focus</button>
                        <button class="btn btn-outline" style="border-radius:20px; padding:6px 12px; font-size:13px;">Insight sâu</button>
                        <button class="btn btn-outline" style="border-radius:20px; padding:6px 12px; font-size:13px;">SCAMPER</button>
                        <button class="btn btn-outline" style="border-radius:20px; padding:6px 12px; font-size:13px;">5W1H</button>
                        <button class="btn btn-outline" style="border-radius:20px; padding:6px 12px; font-size:13px; color:red; border-color:red;">Gây tranh cãi</button>
                        <button class="btn btn-outline" style="border-radius:20px; padding:6px 12px; font-size:13px;">Kể chuyện</button>
                        <button class="btn btn-outline" style="border-radius:20px; padding:6px 12px; font-size:13px; background:var(--abg-green); color:var(--c-green); border-color:var(--c-green);">Chốt đơn</button>
                        <button class="btn btn-outline" style="border-radius:20px; padding:6px 12px; font-size:13px;">Giáo dục</button>
                        <button class="btn btn-outline" style="border-radius:20px; padding:6px 12px; font-size:13px;">Hook Viral</button>
                        <button class="btn btn-outline" style="border-radius:20px; padding:6px 12px; font-size:13px;">Social Proof</button>
                    </div>
                </div>

                <div style="display:flex; gap:16px; margin-bottom:32px; align-items:center;">
                    <label style="font-weight:600;">Số lượng:</label>
                    <input type="number" value="3" style="width:60px; padding:8px; border:1px solid var(--border); border-radius:8px; text-align:center;"> Sáng tạo &nbsp;&nbsp;
                    <input type="number" value="2" style="width:60px; padding:8px; border:1px solid var(--border); border-radius:8px; text-align:center;"> Viral
                </div>

                <div style="display:flex; justify-content:flex-end;">
                    <button id="wizard_content-btn" class="btn btn-primary" style="padding:16px 32px; border-radius:12px; font-weight:700; font-size:16px;">Vận hành Nhà Máy Ý Tưởng 🚀</button>
                </div>
            </div>
            <div id="wizard_content-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 900px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
        </div>
    `,"""

# Replace wizard_sales
sales_pattern = r'wizard_sales: `.*?`,'
sales_rep = """wizard_sales: `
        <div class="dashboard-content">
            <div class="page-header">
                <button onclick="window.history.back()" class="btn btn-outline" style="margin-bottom:24px; border-radius:8px;">&larr; Quay lại</button>
                <h1 class="page-title">📝 Viết bài bán hàng/marketing</h1>
                <p class="page-subtitle">Viết copy bán hàng chuyên nghiệp: Tâm lý học, Frameworks, A/B Test.</p>
            </div>
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 900px; box-shadow: var(--shadow-sm);">
                <div style="display:flex; justify-content:space-between; margin-bottom:32px; position:relative;">
                    <div style="position:absolute; top:50%; left:0; right:0; height:2px; background:var(--border); z-index:0;"></div>
                    <div style="background:var(--primary); color:white; padding:8px 16px; border-radius:20px; font-weight:600; z-index:1;">1. SP & Mục tiêu</div>
                    <div style="background:white; border:2px solid var(--border); color:var(--text-muted); padding:8px 16px; border-radius:20px; font-weight:600; z-index:1;">2. Góc Content</div>
                    <div style="background:white; border:2px solid var(--border); color:var(--text-muted); padding:8px 16px; border-radius:20px; font-weight:600; z-index:1;">3. Quảng Cáo</div>
                    <div style="background:white; border:2px solid var(--border); color:var(--text-muted); padding:8px 16px; border-radius:20px; font-weight:600; z-index:1;">4. AI Gen</div>
                </div>

                <h3 style="margin-bottom:16px;">Bước 1: Thông tin Sản Phẩm & Mục Tiêu</h3>
                <div style="margin-bottom: 16px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">Tên Sản Phẩm / Dịch vụ</label>
                    <input type="text" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; outline:none;" placeholder="Ví dụ: Giày chạy bộ CloudFoam Pro">
                </div>
                
                <div style="margin-bottom: 16px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">Mô tả chi tiết</label>
                    <div style="display:flex; gap:8px; margin-bottom:8px;">
                         <button class="btn btn-outline active" style="padding:4px 12px; font-size:12px;">📝 Nhập text</button>
                         <button class="btn btn-outline" style="padding:4px 12px; font-size:12px;">🔗 URL/Link</button>
                         <button class="btn btn-outline" style="padding:4px 12px; font-size:12px;" disabled>📁 Tải lên</button>
                    </div>
                    <textarea id="wizard_sales-prompt" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; min-height:100px; outline:none;" placeholder="Mô tả càng chi tiết AI viết càng mượt..."></textarea>
                </div>

                <div style="display:flex; gap:16px; margin-bottom:24px;">
                    <div style="flex:1;">
                        <label style="display:block; font-weight:600; margin-bottom:8px;">Giọng Văn (Brand Voice)</label>
                        <select style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; outline:none; background:var(--main-bg);">
                            <option>Thân thiện - Gần gũi</option>
                            <option>Chuyên gia - Uy tín</option>
                            <option>Hài hước - Tự nhiên</option>
                        </select>
                    </div>
                    <div style="flex:1;">
                        <label style="display:block; font-weight:600; margin-bottom:8px;">Mục Tiêu Doanh Nghiệp</label>
                        <select style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; outline:none; background:var(--main-bg);">
                            <option>💰 Tăng doanh số</option>
                            <option>🎯 Thu thập Leads</option>
                            <option>🌟 Xây dựng thương hiệu</option>
                        </select>
                    </div>
                </div>

                <div style="display:flex; justify-content:flex-end;">
                    <button id="wizard_sales-btn" class="btn btn-primary" style="padding:12px 32px; border-radius:12px; font-weight:600;">Tiếp tục Bước 2 ➡️</button>
                </div>
            </div>
            <div id="wizard_sales-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 900px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
        </div>
    `,"""

text = re.sub(content_pattern, content_rep, text, flags=re.DOTALL)
text = re.sub(sales_pattern, sales_rep, text, flags=re.DOTALL)

with open('austdoor_web/pages.js', 'w', encoding='utf-8') as f:
    f.write(text)
