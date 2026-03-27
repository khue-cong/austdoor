import re
import os

with open('austdoor_web/pages.js', 'r', encoding='utf-8') as f:
    content = f.read()

new_marketing_block = """    marketing: `
        <div class="dashboard-content">
            <div class="page-header" style="margin-bottom: 24px;">
                <h1 class="page-title" style="display:flex; align-items:center; gap:8px;">🚀 AIVA Marketing</h1>
                <p class="page-subtitle">Trung tâm Marketing AI toàn diện - Biến sản phẩm thành tiền từ A đến Z</p>
            </div>

            <!-- Stats section -->
            <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:16px; margin-bottom: 32px;">
                <div style="background:white; padding:20px; border-radius:16px; border:1px solid var(--border); box-shadow:var(--shadow-sm); text-align:center;">
                    <div style="font-size:28px; font-weight:700; color:var(--text-dark);">0</div>
                    <div style="font-size:14px; color:var(--text-muted); margin-top:4px;">Tổng nội dung</div>
                </div>
                <div style="background:white; padding:20px; border-radius:16px; border:1px solid var(--border); box-shadow:var(--shadow-sm); text-align:center;">
                    <div style="font-size:28px; font-weight:700; color:var(--text-dark);">0</div>
                    <div style="font-size:14px; color:var(--text-muted); margin-top:4px;">Hôm nay</div>
                </div>
                <div style="background:white; padding:20px; border-radius:16px; border:1px solid var(--border); box-shadow:var(--shadow-sm); text-align:center;">
                    <div style="font-size:28px; font-weight:700; color:var(--text-dark);">0</div>
                    <div style="font-size:14px; color:var(--text-muted); margin-top:4px;">Đã xuất bản</div>
                </div>
                <div style="background:white; padding:20px; border-radius:16px; border:1px solid var(--border); box-shadow:var(--shadow-sm); text-align:center;">
                    <div style="font-size:28px; font-weight:700; color:var(--text-dark);">0<span style="font-size:16px;">ngày 🔥</span></div>
                    <div style="font-size:14px; color:var(--text-muted); margin-top:4px;">Streak</div>
                </div>
            </div>

            <div class="process-section" style="background:white; border-radius:16px; border:1px solid var(--border); padding:24px; box-shadow:var(--shadow-sm); margin-bottom: 32px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
                    <h2 class="section-title" style="margin:0;">Quy trình làm Content</h2>
                    <div class="process-actions" style="display:flex; gap:12px;">
                        <button class="btn btn-outline" style="border-radius:8px; font-weight:600;" onclick="window.location.hash='#content-factory'">🎯 Bàn làm việc</button>
                        <button class="btn" style="background:var(--sidebar-bg); border-radius:8px; font-weight:600; padding:8px 16px; color:var(--text-dark);" onclick="window.location.hash='#history'">Lịch sử</button>
                    </div>
                </div>
                <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:16px; position:relative;">
                    <div style="position:absolute; top:24px; left:12%; right:12%; height:2px; background:var(--border); z-index:0;"></div>
                    
                    <div style="text-align:center; z-index:1; cursor:pointer;" onclick="window.location.hash='#wizard_content'">
                        <div style="width:48px; height:48px; border-radius:50%; background:var(--abg-orange); color:var(--c-orange); display:flex; align-items:center; justify-content:center; margin:0 auto 12px auto; font-weight:700; font-size:18px; border:4px solid white;">1</div>
                        <h3 style="font-size:15px; margin-bottom:4px;">Kho ý tưởng</h3>
                        <p style="font-size:12px; color:var(--text-muted);">Thu thập & sắp xếp ý tưởng</p>
                    </div>
                    
                    <div style="text-align:center; z-index:1; cursor:pointer;" onclick="window.location.hash='#wizard_multi'">
                        <div style="width:48px; height:48px; border-radius:50%; background:var(--abg-blue); color:var(--c-blue); display:flex; align-items:center; justify-content:center; margin:0 auto 12px auto; font-weight:700; font-size:18px; border:4px solid white;">2</div>
                        <h3 style="font-size:15px; margin-bottom:4px;">Tạo nội dung</h3>
                        <p style="font-size:12px; color:var(--text-muted);">Xưởng sản xuất đa phương tiện</p>
                    </div>
                    
                    <div style="text-align:center; z-index:1; cursor:pointer;" onclick="window.location.hash='#medialab'">
                        <div style="width:48px; height:48px; border-radius:50%; background:var(--abg-green); color:var(--c-green); display:flex; align-items:center; justify-content:center; margin:0 auto 12px auto; font-weight:700; font-size:18px; border:4px solid white;">3</div>
                        <h3 style="font-size:15px; margin-bottom:4px;">Kho nội dung</h3>
                        <p style="font-size:12px; color:var(--text-muted);">Quản lý nội dung đã tạo</p>
                    </div>
                    
                    <div style="text-align:center; z-index:1; cursor:pointer;" onclick="window.location.hash='#calendar'">
                        <div style="width:48px; height:48px; border-radius:50%; background:var(--abg-purple); color:var(--c-purple); display:flex; align-items:center; justify-content:center; margin:0 auto 12px auto; font-weight:700; font-size:18px; border:4px solid white;">4</div>
                        <h3 style="font-size:15px; margin-bottom:4px;">Lịch đăng</h3>
                        <p style="font-size:12px; color:var(--text-muted);">Lên lịch & xuất bản</p>
                    </div>
                </div>
            </div>

            <div class="tools-section">
                <h2 class="section-title">🛠️ Công cụ Marketing</h2>
                <div class="tool-filters">
                    <button class="filter-btn active">Tất cả <span class="count">11</span></button>
                    <button class="filter-btn">Nội dung <span class="count">5</span></button>
                    <button class="filter-btn">Copywriting <span class="count">3</span></button>
                    <button class="filter-btn">Ecommerce <span class="count">4</span></button>
                    <button class="filter-btn">Marketing <span class="count">1</span></button>
                    <button class="filter-btn">Video <span class="count">1</span></button>
                    <button class="filter-btn">Blog <span class="count">1</span></button>
                </div>
                <div class="tools-grid">
                    <a href="#wizard_content" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-orange-light">
                            <div class="card-icon"><span style="font-size:24px;">🔥</span></div>
                            <div class="card-content"><h3>Nhà máy sản xuất ý tưởng</h3><p>Tạo ý tưởng + nội dung viral chỉ trong 1 công cụ, có thể nhập ý tưởng có sẵn</p></div>
                        </div>
                    </a>
                    <a href="#wizard_multi" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-purple-light">
                            <div class="card-icon"><span style="font-size:24px;">🚀</span></div>
                            <div class="card-content"><h3>Tạo nội dung Đa kênh</h3><p>Sinh 10 TikTok + 20 Facebook cùng lúc, nhiều nền tảng trong 1 lần</p></div>
                        </div>
                    </a>
                    <a href="#wizard_ads" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-orange-light">
                            <div class="card-icon"><span style="font-size:24px;">🎯</span></div>
                            <div class="card-content"><h3>Chiến dịch Marketing A-Z</h3><p>Tạo chiến dịch marketing hoàn chỉnh cho mọi mục tiêu: bán hàng, event, ra mắt sản phẩm</p></div>
                        </div>
                    </a>
                    <a href="#wizard_rewrite" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-blue-light">
                            <div class="card-icon"><span style="font-size:24px;">✨</span></div>
                            <div class="card-content"><h3>Viết lại nội dung siêu hạng</h3><p>Tick-tick-tick → 5 biến thể viết lại cực đỉnh ngay lập tức</p></div>
                        </div>
                    </a>
                    <a href="#wizard_sales" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-green-light">
                            <div class="card-icon"><span style="font-size:24px;">📝</span></div>
                            <div class="card-content"><h3>Viết bài bán hàng/marketing</h3><p>Viết copy bán hàng chuyên nghiệp: Tâm lý học, Frameworks, A/B Test</p></div>
                        </div>
                    </a>
                    <a href="#wizard_clone" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-purple-light">
                            <div class="card-icon"><span style="font-size:24px;">🎨</span></div>
                            <div class="card-content"><h3>Bậc thầy sao chép</h3><p>AI phân tích và nhân bản y hệt phong cách viết cho chủ đề mới của bạn</p></div>
                        </div>
                    </a>
                    <a href="#wizard_repurpose" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-orange-light">
                            <div class="card-icon"><span style="font-size:24px;">♻️</span></div>
                            <div class="card-content"><h3>Tái chế mọi nội dung</h3><p>Chuyển đổi nội dung thành nhiều format cho các platform khác nhau</p></div>
                        </div>
                    </a>
                    <a href="#wizard_video" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-pink-light">
                            <div class="card-icon"><span style="font-size:24px;">🎬</span></div>
                            <div class="card-content"><h3>Tạo kịch bản video viral</h3><p>Tạo kịch bản viral chuyên nghiệp với AI Director Mode</p></div>
                        </div>
                    </a>
                    <a href="#wizard_hook" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-blue-light">
                            <div class="card-icon"><span style="font-size:24px;">🎣</span></div>
                            <div class="card-content"><h3>Sáng tạo tiêu đề hook ấn tượng</h3><p>Tạo hooks viral trong 30 giây với AI thông minh</p></div>
                        </div>
                    </a>
                    <a href="#wizard_blog" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-green-light">
                            <div class="card-icon"><span style="font-size:24px;">✍️</span></div>
                            <div class="card-content"><h3>Viết Blog đỉnh cao</h3><p>🚀 PHIÊN BẢN MỚI: Placeholder First → Ảnh tự động nâng cấp từ Unsplash/AI</p></div>
                        </div>
                    </a>
                    <a href="#wizard_master" class="nav-link" style="color:inherit; text-decoration:none; display:block;">
                        <div class="tool-card bg-purple-light">
                            <div class="card-icon"><span style="font-size:24px;">👑</span></div>
                            <div class="card-content"><h3>Triệu hồi Bậc thầy ngôn từ</h3><p>Triệu hồi 23+ bậc thầy copywriting huyền thoại viết cùng lúc cho bạn</p></div>
                        </div>
                    </a>
                </div>
            </div>
            
            <div style="background:var(--abg-purple); border-radius:12px; padding:20px; border:1px solid var(--c-purple); color:var(--c-purple); font-weight:600; text-align:center; cursor:pointer; margin-top:24px;">
                📚 Thư viện mẫu - Khám phá template & nội dung mẫu
            </div>
        </div>
    `"""

new_content = re.sub(r'marketing:\s*`.*?`,\s*"content-factory":', new_marketing_block + ',\n    "content-factory":', content, flags=re.DOTALL)

with open('austdoor_web/pages.js', 'w', encoding='utf-8') as f:
    f.write(new_content)
