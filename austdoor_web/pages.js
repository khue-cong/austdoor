// pages.js - Chứa giao diện (HTML template) của từng trang con riêng biệt

const Pages = {
    home: `
        <div class="dashboard-content">
            <div style="text-align: center; margin-bottom: 32px; margin-top:20px;">
                <h1 style="font-size: 32px; font-weight: 700; margin-bottom: 24px; color: var(--text-dark);">Xin chào! Tôi có thể giúp gì bạn?</h1>
                
                <div style="display: flex; justify-content: center; gap: 8px; margin-bottom: 24px;">
                    <button class="btn btn-outline" style="border-radius: 20px; background: white; font-weight: 600; border-color: var(--border);">🛠️ Công cụ</button>
                    <button class="btn btn-outline" style="border-radius: 20px; background: transparent; color: var(--text-muted); border-color: transparent;">🖼️ Hình ảnh</button>
                    <button class="btn btn-outline" style="border-radius: 20px; background: transparent; color: var(--text-muted); border-color: transparent;">🎬 Video</button>
                </div>
            </div>
            
            <div style="max-width: 800px; margin: 0 auto 40px auto;">
                <div style="background: white; border: 1px solid var(--border); border-radius: 20px; padding: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
                    <div style="display: flex; align-items: flex-start; gap: 12px; margin-bottom: 16px;">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--text-muted); margin-top:2px;"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                        <textarea id="home-chat-prompt" placeholder="Hỏi bất kỳ điều gì..." style="flex: 1; border: none; outline: none; font-size: 16px; resize: none; min-height: 44px; margin-top:2px;"></textarea>
                        <button id="home-chat-btn" class="btn btn-primary" style="padding: 10px 20px; border-radius: 12px; font-weight: 600;">Gửi đi</button>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 16px;">
                        <div style="display: flex; gap: 16px;">
                            <label style="display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--text-muted); cursor: pointer;"><input type="checkbox"> Khám phá</label>
                            <label style="display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--text-muted); cursor: pointer;"><input type="checkbox"> Giọng điệu thương hiệu</label>
                        </div>
                        <div style="display: flex; gap: 8px;">
                            <select class="lang-selector" style="border-radius: 8px; font-weight:500; background:var(--sidebar-bg);"><option>Giọng điệu</option></select>
                            <select class="lang-selector" style="border-radius: 8px; font-weight:500; background:var(--sidebar-bg);"><option>GPT-4o Mini</option></select>
                            <select class="lang-selector" style="border-radius: 8px; font-weight:500; background:var(--sidebar-bg);"><option>Tiếng Việt</option></select>
                        </div>
                    </div>
                </div>
            </div>

            <div id="home-chat-response" style="max-width: 800px; margin: 0 auto 40px auto; display: none;"></div>

            <h2 class="section-title">Tổng quan tài khoản</h2>
            <div class="stats-grid">
                <div class="stat-card blue">
                    <div class="stat-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 12L12 22L22 12L12 2Z"/></svg></div>
                    <div class="stat-info"><div class="stat-value">Gói Pro</div><div class="stat-label">Loại tài khoản</div></div>
                </div>
                <div class="stat-card green">
                    <div class="stat-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M16 12l-4-4-4 4M12 8v8"/></svg></div>
                    <div class="stat-info"><div class="stat-value">800k</div><div class="stat-label">Token cấp tháng</div></div>
                </div>
                <!-- Inline style to replicate existing CSS classes for missed colors -->
                <div class="stat-card" style="background: var(--abg-purple);">
                    <div class="stat-icon" style="background: var(--primary); color: white;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/></svg></div>
                    <div class="stat-info"><div class="stat-value">124</div><div class="stat-label">Lần tạo nội dung</div></div>
                </div>
            </div>

            <h2 class="section-title">Công cụ nổi bật</h2>
            <div class="tools-grid">
                <div class="tool-card bg-orange-light">
                    <div class="card-icon"><span style="font-size:24px;">🔥</span></div>
                    <div class="card-content"><h3>Nhà máy ý tưởng</h3><p>Tạo ý tưởng viral tức thì cho thương hiệu.</p></div>
                </div>
                <div class="tool-card bg-purple-light">
                    <div class="card-icon"><span style="font-size:24px;">✍️</span></div>
                    <div class="card-content"><h3>SEO Copywriting</h3><p>Viết bài chuẩn SEO tối ưu bộ máy tìm kiếm.</p></div>
                </div>
                <div class="tool-card bg-pink-light">
                    <div class="card-icon"><span style="font-size:24px;">✨</span></div>
                    <div class="card-content"><h3>Tạo ảnh AI</h3><p>Tạo từ văn bản ra hình ảnh Marketing chuyên nghiệp.</p></div>
                </div>
            </div>
        </div>
    `,
    chat: `
        <div class="chat-container" style="height: calc(100vh - 64px); display: flex; flex-direction: row;">
            <!-- Chat history sidebar -->
            <div style="width: 250px; border-right: 1px solid var(--border); background: var(--sidebar-bg); padding: 20px; overflow-y:auto; flex-shrink: 0;">
                <button class="btn btn-primary btn-full" style="margin-bottom: 24px; padding: 12px; border-radius: 12px; font-weight:600;">+ Đoạn chat mới</button>
                <p style="font-size:12px; color:var(--text-muted); font-weight:700; margin-bottom:12px; text-transform:uppercase;">Gần đây</p>
                <div style="font-size:13px; font-weight:500; padding:12px; background:var(--border); border-radius:8px; margin-bottom:8px; display:flex; gap:8px; cursor:pointer;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg> Chiến dịch Marketing...</div>
                <div style="font-size:13px; font-weight:500; color:var(--text-muted); padding:12px; margin-bottom:8px; display:flex; gap:8px; cursor:pointer;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg> Tìm ý tưởng mới...</div>
            </div>
            
            <!-- Chat main area -->
            <div style="flex:1; display:flex; flex-direction:column; background: var(--main-bg);">
                <div id="main-chat-history" style="flex:1; padding: 40px; overflow-y:auto; display:flex; flex-direction:column; align-items:center; justify-content: center;">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="1.5"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                    <h2 style="margin-top:20px; margin-bottom: 8px;">Bạn cần Austdoor hỗ trợ gì hôm nay?</h2>
                    <p style="color:var(--text-muted);">Sử dụng mô hình ngôn ngữ LLaMa & GPT-4o để trả lời, phân tích dữ liệu và sáng tạo nội dung.</p>
                </div>
                
                <div class="chat-input-area" style="padding: 24px; max-width: 800px; width:100%; margin:0 auto;">
                    <div style="display:flex; gap:10px; border:1px solid var(--border); border-radius:16px; padding:12px 16px; align-items:center; box-shadow: var(--shadow-sm); background: white;">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"/></svg>
                        <input id="main-chat-input" type="text" placeholder="Gửi tin nhắn cho Austdoor AI..." style="flex:1; border:none; outline:none; font-size:15px; padding:8px;">
                        <button id="main-chat-btn" class="btn btn-primary" style="padding: 10px; border-radius: 12px;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></button>
                    </div>
                </div>
            </div>
        </div>
    `,
    assistants: `
        <div class="dashboard-content">
            <div class="page-header" style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <h1 class="page-title">👥 Trợ lý của tôi</h1>
                    <p class="page-subtitle">Quản lý các nhân viên AI được tùy chỉnh cho riêng doanh nghiệp của bạn.</p>
                </div>
                <button class="btn btn-primary">+ Tạo trợ lý mới</button>
            </div>
            
            <div class="tools-grid">
                <div class="tool-card" style="box-shadow: var(--shadow-sm); border:1px solid var(--border);">
                    <div class="card-icon" style="background:var(--abg-blue);"><span style="font-size:24px;">👨‍💼</span></div>
                    <div class="card-content">
                        <h3>Trợ lý Sale Công Nghiệp</h3>
                        <p>Hỗ trợ chốt sale và kịch bản tư vấn đại lý chuyên nghiệp.</p>
                        <div style="margin-top:12px; font-size:12px; color:var(--primary); font-weight:600;">#Sale #B2B</div>
                    </div>
                </div>
                <div class="tool-card" style="box-shadow: var(--shadow-sm); border:1px solid var(--border);">
                    <div class="card-icon" style="background:var(--abg-orange);"><span style="font-size:24px;">👩‍🦰</span></div>
                    <div class="card-content">
                        <h3>Chuyên gia Content Nhôm Kính</h3>
                        <p>Lên khung bài viết và quản lý lịch biên tập ngành xây dựng.</p>
                        <div style="margin-top:12px; font-size:12px; color:var(--primary); font-weight:600;">#Content #Social</div>
                    </div>
                </div>
            </div>
        </div>
    `,
        marketing: `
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
    `,
    "content-factory": `
        <div class="dashboard-content">
            <div class="page-header">
                <h1 class="page-title">📝 Xưởng nội dung</h1>
                <p class="page-subtitle">Sản xuất nội dung hàng loạt, chuẩn SEO siêu tốc độ với AI lõi.</p>
            </div>
            
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; box-shadow: var(--shadow-sm); margin-bottom: 32px;">
                <h3 style="margin-bottom: 16px; font-size: 16px;">Bạn muốn tạo nội dung gì? (Nhập yêu cầu hoặc mô tả)</h3>
                <textarea style="width: 100%; border: 1px solid var(--border); border-radius: 12px; padding: 16px; min-height: 120px; font-size: 15px; outline: none; margin-bottom: 16px; resize: none; background: var(--main-bg);" placeholder="Ví dụ: Viết 5 bài đăng Facebook giới thiệu dòng cửa cuốn khe thoáng mới của Austdoor, đối tượng là chủ nhà đang xây dựng, giọng điệu chuyên nghiệp nhưng thân thiện..."></textarea>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="display: flex; gap: 12px;">
                        <button class="btn btn-outline" style="border-radius: 8px;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: 4px;"><path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"/></svg> Tải tài liệu nền (PDF, Docs)</button>
                        <select class="lang-selector" style="border-radius: 8px;">
                            <option>Mô hình: GPT-4o</option>
                            <option>Mô hình: Claude 3.5</option>
                        </select>
                    </div>
                    <button class="btn btn-primary" style="padding: 10px 24px;">Bắt đầu tạo nội dung ✨</button>
                </div>
            </div>
            
            <h3 style="margin-bottom: 16px; font-size: 18px;">Lịch sử thế tạo gần đây</h3>
            <div style="display:flex; flex-direction:column; gap:16px;">
                <div style="background: white; border: 1px solid var(--border); border-radius: 12px; padding: 20px; display: flex; justify-content: space-between; align-items: center; box-shadow: var(--shadow-sm); cursor: pointer; transition: 0.2s;">
                    <div style="display: flex; gap: 16px; align-items: center;">
                        <div style="width: 40px; height: 40px; border-radius: 8px; background: var(--abg-purple); color: var(--primary); display: flex; align-items: center; justify-content: center;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/></svg></div>
                        <div>
                            <h4 style="margin-bottom: 4px; font-size: 15px;">5 kịch bản Video TikTok Cửa cuốn an toàn</h4>
                            <p style="color: var(--text-muted); font-size: 13px;">Tạo lúc 09:41 hôm nay • 1.2k tokens</p>
                        </div>
                    </div>
                    <button class="btn btn-outline" style="border-radius:8px;">Xem kết quả</button>
                </div>
            </div>
        </div>
    `,
    calendar: `
        <div class="dashboard-content" style="display:flex; gap: 24px;">
            <div style="flex: 1;">
                <div class="page-header" style="margin-bottom: 24px; display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <h1 class="page-title">📅 Lịch content</h1>
                        <p class="page-subtitle">Tháng 3, 2026</p>
                    </div>
                    <div style="display:flex; gap: 8px;">
                        <button class="btn btn-outline" style="border-radius: 8px; padding: 8px 12px;">&lt;</button>
                        <button class="btn btn-outline" style="border-radius: 8px;">Hôm nay</button>
                        <button class="btn btn-outline" style="border-radius: 8px; padding: 8px 12px;">&gt;</button>
                    </div>
                </div>
                
                <div style="background: white; border: 1px solid var(--border); border-radius: 16px; overflow: hidden; box-shadow: var(--shadow-sm);">
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); background: var(--sidebar-bg); text-align: center; font-size: 13px; font-weight: 600; padding: 16px 0; border-bottom: 1px solid var(--border);">
                        <div>T2</div><div>T3</div><div>T4</div><div>T5</div><div>T6</div><div>T7</div><div>CN</div>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); grid-auto-rows: 120px;">
                        <!-- Mock Calendar Grid -->
                        <div style="border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px; color: var(--text-muted);">1</div>
                        <div style="border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px; color: var(--text-muted);">2</div>
                        <div style="border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px; color: var(--text-muted);">3</div>
                        <div style="border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px; color: var(--text-muted);">4</div>
                        <div style="border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px; color: var(--text-muted);">5</div>
                        <div style="border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px; color: var(--text-muted);">6</div>
                        <div style="border-bottom: 1px solid var(--border); padding: 12px; color: var(--text-muted);">7</div>
                        
                        <div style="border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px; color: var(--text-muted);">8</div>
                        <div style="border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px; color: var(--text-muted);">9</div>
                        <div style="border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px; background: var(--abg-purple); border-left: 3px solid var(--primary); font-weight:bold; color: var(--primary);">
                            10
                            <div style="margin-top: 8px; background: white; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: 500; border: 1px solid var(--primary);">Khai trương đại lý</div>
                        </div>
                        <div style="border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px; color: var(--text-muted);">11</div>
                        <div style="border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px; color: var(--text-muted);">12</div>
                        <div style="border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px; color: var(--text-muted);">13</div>
                        <div style="border-bottom: 1px solid var(--border); padding: 12px; color: var(--text-muted);">14</div>
                    </div>
                </div>
            </div>
            
            <div style="width: 320px; background: white; border: 1px solid var(--border); border-radius: 16px; padding: 24px; box-shadow: var(--shadow-sm); height: fit-content; align-self: flex-start; margin-top: 64px;">
                <h3 style="margin-bottom: 20px; font-size: 16px;">Sắp đăng (hôm nay)</h3>
                <div style="padding: 16px; background: var(--main-bg); border-radius: 12px; margin-bottom: 12px; border-left: 4px solid var(--primary);">
                    <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">Bài đăng khai trương đại lý</div>
                    <div style="font-size: 12px; color: var(--text-muted); display:flex; align-items:center; gap: 4px;">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> 10:00 AM • Facebook
                    </div>
                </div>
                <div style="padding: 16px; background: var(--main-bg); border-radius: 12px; margin-bottom: 12px; border-left: 4px solid var(--c-orange);">
                    <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">Video HDSD Cửa cuốn</div>
                    <div style="font-size: 12px; color: var(--text-muted); display:flex; align-items:center; gap: 4px;">
                         <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> 15:00 PM • TikTok
                    </div>
                </div>
                <button class="btn btn-primary btn-full" style="margin-top: 24px; border-radius: 12px; padding: 10px;">+ Lên lịch nội dung mới</button>
            </div>
        </div>
    `,
    history: `
        <div class="dashboard-content">
            <div class="page-header">
                <h1 class="page-title">🕒 Lịch sử hoạt động</h1>
                <p class="page-subtitle">Theo dõi các mẫu nội dung bạn đã sinh từ trí tuệ nhân tạo.</p>
            </div>
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); box-shadow: var(--shadow-sm); overflow: auto;">
                <table style="width: 100%; border-collapse: collapse; text-align: left;">
                    <thead>
                        <tr style="background: var(--sidebar-bg); border-bottom: 1px solid var(--border); color: var(--text-muted); font-size: 13px;">
                            <th style="padding: 16px 24px; font-weight: 600;">Tên hoạt động</th>
                            <th style="padding: 16px 24px; font-weight: 600;">Công cụ sử dụng</th>
                            <th style="padding: 16px 24px; font-weight: 600;">Thời gian</th>
                            <th style="padding: 16px 24px; font-weight: 600; text-align:right;">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid var(--border); font-size: 14px;">
                            <td style="padding: 16px 24px; font-weight: 500; color: var(--primary);">Kịch bản Video TikTok Cửa cuốn an toàn</td>
                            <td style="padding: 16px 24px;"><span class="badge badge-purple" style="font-size:12px; padding:4px 8px;">Xưởng nội dung</span></td>
                            <td style="padding: 16px 24px; color: var(--text-muted);">10/03/2026 09:41</td>
                            <td style="padding: 16px 24px; text-align:right;"><button class="btn btn-outline" style="border-radius:6px; padding:6px 12px; font-size:13px;">Xem lại</button></td>
                        </tr>
                        <tr style="border-bottom: 1px solid var(--border); font-size: 14px;">
                            <td style="padding: 16px 24px; font-weight: 500; color: var(--primary);">Thiết kế Banner khai trương đại lý mới</td>
                            <td style="padding: 16px 24px;"><span class="badge" style="background:var(--abg-pink); color:var(--c-pink); font-size:12px; padding:4px 8px;">Tạo ảnh AI</span></td>
                            <td style="padding: 16px 24px; color: var(--text-muted);">09/03/2026 15:20</td>
                            <td style="padding: 16px 24px; text-align:right;"><button class="btn btn-outline" style="border-radius:6px; padding:6px 12px; font-size:13px;">Xem lại</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `,
        images: `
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
    `,
    video: `
        <div class="dashboard-content">
            <div class="page-header" style="margin-bottom: 24px;">
                <h1 class="page-title">🎥 Austdoor Video Studio</h1>
                <p class="page-subtitle">Sản xuất video marketing đa phương thức chuyên nghiệp.</p>
            </div>
            
            <div style="display:flex; gap:12px; margin-bottom:24px; border-bottom:1px solid var(--border); padding-bottom:12px;">
                <button class="btn btn-outline active video-tab-btn" data-tab="text-to-video">📝 Văn bản sang Video</button>
                <button class="btn btn-outline video-tab-btn" data-tab="image-to-video">🖼️ Hình ảnh sang Video</button>
                <button class="btn btn-outline video-tab-btn" data-tab="ai-avatar">👤 AI Avatar (Lip Sync)</button>
            </div>

            <!-- Text to Video Tab -->
            <div id="tab-text-to-video" class="video-tab-content">
                <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 24px; box-shadow: var(--shadow-sm); max-width: 800px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">Mô tả kịch bản video</label>
                    <textarea id="video-prompt" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; min-height:100px; resize:none; outline:none;" placeholder="Ví dụ: Một ngôi nhà hiện đại với cửa cuốn Austdoor đang cuộn lên mượt mà..."></textarea>
                    <button id="video-btn" class="btn btn-primary" style="margin-top:16px; width:100%; padding:12px; border-radius:8px; font-weight:600;">🎬 Bắt đầu Tạo Video</button>
                </div>
            </div>

            <!-- Image to Video Tab -->
            <div id="tab-image-to-video" class="video-tab-content" style="display:none;">
                <div style="display:grid; grid-template-columns: 350px 1fr; gap:24px;">
                    <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 24px; box-shadow: var(--shadow-sm);">
                        <h3 style="font-size:15px; margin-bottom:16px;">1. Chọn ảnh gốc</h3>
                        <div id="v-img-dropzone" style="border: 2px dashed var(--border); border-radius: 12px; padding: 40px; text-align: center; background: #fafafa; cursor: pointer;">
                            <span style="font-size:32px;">🖼️</span><br/>
                            <p style="margin-top:12px; font-weight:500;">Bấm để chọn ảnh</p>
                            <input type="file" id="v-img-input" style="display:none;" accept="image/*">
                        </div>
                        <img id="v-img-preview" style="width:100%; border-radius:8px; margin-top:16px; display:none; border:1px solid var(--border);">
                    </div>
                    <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 24px; box-shadow: var(--shadow-sm);">
                        <h3 style="font-size:15px; margin-bottom:16px;">2. Mô tả chuyển động</h3>
                        <textarea id="v-img-prompt" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; min-height:100px; resize:none; outline:none;" placeholder="Ví dụ: Làm cho cửa cuốn trong ảnh cuộn lên từ từ, ánh sáng hắt ra từ bên trong nhà..."></textarea>
                        <button id="v-img-btn" class="btn btn-primary" style="margin-top:16px; width:100%; padding:12px; border-radius:8px; font-weight:600;">🚀 Tạo Video từ Ảnh</button>
                    </div>
                </div>
            </div>

            <!-- AI Avatar Tab -->
            <div id="tab-ai-avatar" class="video-tab-content" style="display:none;">
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:24px;">
                    <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 24px; box-shadow: var(--shadow-sm);">
                        <h3 style="font-size:15px; margin-bottom:16px;">👤 Chọn khuôn mặt (Face)</h3>
                        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:12px; margin-bottom:20px;">
                            <div class="face-pick active" data-face="face1" style="aspect-ratio:1; background:#eee; border-radius:8px; border:2px solid var(--primary); display:flex; align-items:center; justify-content:center; font-size:24px; cursor:pointer;">👩‍💼</div>
                            <div class="face-pick" data-face="face2" style="aspect-ratio:1; background:#eee; border-radius:8px; border:2px solid transparent; display:flex; align-items:center; justify-content:center; font-size:24px; cursor:pointer;">👨‍💼</div>
                        </div>
                    </div>
                    <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 24px; box-shadow: var(--shadow-sm);">
                        <h3 style="font-size:15px; margin-bottom:16px;">🎙️ Kịch bản / File âm thanh</h3>
                        <textarea id="avatar-script" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; min-height:100px; resize:none; outline:none;" placeholder="Nhập lời thoại của Avatar..."></textarea>
                        <button id="avatar-btn" class="btn btn-primary" style="margin-top:16px; width:100%; padding:12px; border-radius:8px; font-weight:600;">🎬 Sinh Avatar Lip Sync</button>
                    </div>
                </div>
            </div>

            <div id="video-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
        </div>
    `,
    effects: `
        <div class="dashboard-content">
            <div class="page-header" style="margin-bottom: 24px;">
                <h1 class="page-title">🎨 Hiệu ứng AI & Biến hình</h1>
                <p class="page-subtitle">Biến đổi hình ảnh của bạn thành các phong cách nghệ thuật độc đáo.</p>
            </div>

            <div style="display:flex; gap:12px; margin-bottom:24px; border-bottom:1px solid var(--border); padding-bottom:12px;">
                <button class="btn btn-outline active effect-tab-btn" data-cat="styling">🎭 Biến hình (Styling)</button>
                <button class="btn btn-outline effect-tab-btn" data-cat="utility">🛠️ Công cụ (Utilities)</button>
            </div>

            <!-- Styling Library -->
            <div id="cat-styling" class="effect-cat-content">
                <div class="effects-grid" style="display:grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap:20px;">
                    <div class="style-card" data-effect="superhero" style="background:white; border-radius:12px; border:1px solid var(--border); overflow:hidden; cursor:pointer; transition:all 0.3s;">
                        <div style="height:150px; background: linear-gradient(135deg, #ef4444, #991b1b); display:flex; align-items:center; justify-content:center; font-size:40px;">🦸‍♂️</div>
                        <div style="padding:12px; text-align:center;"><h4 style="margin:0;">Siêu anh hùng</h4></div>
                    </div>
                    <div class="style-card" data-effect="anime" style="background:white; border-radius:12px; border:1px solid var(--border); overflow:hidden; cursor:pointer; transition:all 0.3s;">
                        <div style="height:150px; background: linear-gradient(135deg, #10b981, #065f46); display:flex; align-items:center; justify-content:center; font-size:40px;">🎎</div>
                        <div style="padding:12px; text-align:center;"><h4 style="margin:0;">Anime Nhật Bản</h4></div>
                    </div>
                    <div class="style-card" data-effect="cartoon" style="background:white; border-radius:12px; border:1px solid var(--border); overflow:hidden; cursor:pointer; transition:all 0.3s;">
                        <div style="height:150px; background: linear-gradient(135deg, #3b82f6, #1e40af); display:flex; align-items:center; justify-content:center; font-size:40px;">🐣</div>
                        <div style="padding:12px; text-align:center;"><h4 style="margin:0;">3D Cartoon (Pixar)</h4></div>
                    </div>
                </div>
            </div>

            <!-- Utilities (Remove BG) -->
            <div id="cat-utility" class="effect-cat-content" style="display:none;">
                <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 600px; box-shadow: var(--shadow-sm);">
                    <h3 style="margin-bottom:16px;">🪄 Xóa nền (Remove Background)</h3>
                    <div id="effects-dropzone" style="border: 2px dashed var(--border); border-radius: 12px; padding: 40px; text-align: center; background: #fafafa; cursor: pointer;">
                        <p style="margin-top: 12px; font-weight: 500;">Bấm để chọn ảnh gốc</p>
                        <input type="file" id="effects-input" style="display:none;" accept="image/*">
                    </div>
                </div>
            </div>

            <!-- Styling Panel -->
            <div id="styling-panel" style="display:none; margin-top:32px;">
                <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 24px; box-shadow: var(--shadow-sm); max-width: 800px; display:grid; grid-template-columns: 1fr 1fr; gap:24px;">
                    <div>
                        <h3 id="selected-style-title" style="margin-bottom:16px;">Đang chọn Style: Super Hero</h3>
                        <div id="styling-dropzone" style="border: 2px dashed var(--border); border-radius: 12px; padding: 40px; text-align: center; background: #fafafa; cursor: pointer;">
                            <span style="font-size:32px;">📸</span><br/>
                            <p style="margin-top:12px; font-weight:500;">Tải ảnh chân dung của bạn lên</p>
                            <input type="file" id="styling-input" style="display:none;" accept="image/*">
                        </div>
                        <img id="styling-preview" style="width:100%; border-radius:8px; margin-top:16px; display:none; border:1px solid var(--border);">
                    </div>
                    <div style="display:flex; flex-direction:column; justify-content:center; align-items:center;">
                        <button id="styling-run-btn" class="btn btn-primary" style="width:100%; padding:16px; border-radius:12px; font-size:18px; font-weight:700;">🚀 Áp dụng Hiệu ứng</button>
                    </div>
                </div>
            </div>

            <div id="effects-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
        </div>
    `,
    audio: `
        <div class="dashboard-content">
            <div class="page-header" style="margin-bottom: 32px;">
                <h1 class="page-title">🎵 Aiva Âm thanh (Text to Speech)</h1>
                <p class="page-subtitle">Chuyển đổi văn bản thành giọng nói AI Cảm xúc Siêu thực (Neural Voices).</p>
            </div>
            
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm);">
                <div style="margin-bottom: 24px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">Nội dung cần đọc (Tối đa 3000 ký tự)</label>
                    <textarea id="audio-text" style="width:100%; padding:16px; border:1px solid var(--border); border-radius:12px; min-height:120px; resize:none; outline:none; font-family:inherit;" placeholder="Nhập kịch bản, lời chào hoặc văn bản bất kỳ..."></textarea>
                </div>
                
                <div style="display:flex; gap:16px; margin-bottom:24px;">
                    <div style="flex:1;">
                        <label style="display:block; font-weight:600; margin-bottom:8px;">Giảng viên thu âm (Voice)</label>
                        <select id="audio-voice" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; outline:none; background:var(--sidebar-bg); font-weight:500;">
                            <option value="vi-VN-HoaiMyNeural">🎙️ Hoài My (Nữ - Trẻ trung, Năng động)</option>
                            <option value="vi-VN-NamMinhNeural">🎙️ Nam Minh (Nam - Trầm ấm, Trưởng thành)</option>
                        </select>
                    </div>
                    <div style="flex:1;">
                        <label style="display:block; font-weight:600; margin-bottom:8px;">Tốc độ đọc</label>
                        <select id="audio-rate" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; outline:none; background:var(--sidebar-bg); font-weight:500;">
                            <option value="-20%">Chậm 0.8x</option>
                            <option value="+0%" selected>Bình thường 1.0x</option>
                            <option value="+20%">Nhanh 1.2x</option>
                            <option value="+50%">Rất nhanh 1.5x</option>
                        </select>
                    </div>
                </div>
                
                <button id="audio-btn" class="btn btn-primary" style="padding:16px 24px; border-radius:12px; font-weight:700; font-size:16px; width:100%; display:flex; justify-content:center; align-items:center; gap:8px;">
                    ▶️ Bắt đầu Thu Âm
                </button>
            </div>
            
            <div id="audio-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
        </div>
    `,
    utils: '<div class="dashboard-content"><div class="page-header"><h1 class="page-title">⚡ Tiện ích AI</h1><p class="page-subtitle">Các công cụ nhỏ bé trợ giúp hằng ngày.</p></div><div class="tools-grid"><div class="tool-card bg-gray-light"><div class="card-icon">📄</div><div class="card-content"><h3>PDF sang Chat</h3><p>Đọc PDF và tóm tắt ngay lập tức.</p></div></div></div></div>',
    medialab: `
        <div class="dashboard-content">
            <div class="page-header" style="margin-bottom: 24px;">
                <h1 class="page-title">📂 Xưởng media (Media Lab)</h1>
                <p class="page-subtitle">Quản lý toàn bộ kho tệp tin Ảnh, Video và Âm thanh đã sinh ra.</p>
            </div>
            
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; background:white; padding:16px 24px; border-radius:12px; border:1px solid var(--border);">
                <div style="display:flex; gap:12px;">
                    <button class="btn btn-outline active media-filter" data-type="all">Tất cả</button>
                    <button class="btn btn-outline media-filter" data-type="images">🖼️ Ảnh</button>
                    <button class="btn btn-outline media-filter" data-type="videos">🎬 Video</button>
                    <button class="btn btn-outline media-filter" data-type="audio">🎵 Âm thanh</button>
                </div>
                <button id="media-refresh" class="btn btn-outline" style="display:flex; align-items:center; gap:8px;">🔄 Làm mới kho</button>
            </div>

            <div id="media-grid" style="display:grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap:20px;">
                <!-- Media cards will be injected here -->
            </div>
        </div>
    `,
    "ai-avatar": '<div class="dashboard-content"><div class="page-header"><h1 class="page-title">👤 AI avatar <span class="badge badge-purple">NEW</span></h1><p class="page-subtitle">Tạo nhân vật MC ảo chuyên biệt cho video của bạn.</p></div><div class="tools-grid"><div class="tool-card bg-orange-light"><div class="card-icon">👱‍♂️</div><div class="card-content"><h3>Clone giọng & Mặt</h3><p>Tạo ra bản sao kỹ thuật số của bạn.</p></div></div></div></div>',
    
    wizard_content: `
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
    `,
    wizard_multi: `
        <div class="dashboard-content">
            <div class="page-header">
                <button onclick="window.history.back()" class="btn btn-outline" style="margin-bottom:24px; border-radius:8px;">&larr; Theo dõi tiến độ</button>
                <h1 class="page-title">🚀 Tạo nội dung Đa kênh</h1>
                <p class="page-subtitle">Sinh 10 TikTok + 20 Facebook cùng lúc, nhiều nền tảng trong 1 lần.</p>
            </div>
            
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm);">
                <div style="margin-bottom: 24px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">Chủ đề / Nội dung cốt lõi</label>
                    <textarea id="multi-topic" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; min-height:100px; resize:none; outline:none;" placeholder="Nhập văn bản cốt lõi, ví dụ: Tính năng an toàn vượt trội của cửa cuốn Austdoor chống trộm..."></textarea>
                </div>
                
                <h3 style="margin-bottom:16px; font-size:15px;">Kết nối & Chọn Kênh Đăng Tải:</h3>
                <div style="display:flex; gap: 16px; margin-bottom: 32px; flex-wrap: wrap;">
                    <label style="display:flex; align-items:center; gap:8px; background:var(--abg-blue); color:var(--c-blue); padding:10px 16px; border-radius:8px; cursor:pointer; flex: 1; min-width: 200px;">
                        <input type="checkbox" id="chk-fb" checked> 
                        <div style="display:flex; flex-direction:column;">
                            <span>Facebook Fanpage</span>
                            <span style="font-size:11px; opacity:0.8;">🟢 Đã kết nối: Austdoor Official</span>
                        </div>
                    </label>
                    <label style="display:flex; align-items:center; gap:8px; background:#f0fdf4; color:#166534; padding:10px 16px; border-radius:8px; cursor:pointer; flex: 1; min-width: 200px;">
                        <input type="checkbox" id="chk-tiktok" checked> 
                         <div style="display:flex; flex-direction:column;">
                            <span>TikTok Channel</span>
                            <span style="font-size:11px; opacity:0.8;">🟢 Đã kết nối: @austdoor_vn</span>
                        </div>
                    </label>
                    <label style="display:flex; align-items:center; gap:8px; background:var(--abg-green); color:var(--c-green); padding:10px 16px; border-radius:8px; cursor:pointer; flex: 1; min-width: 200px;">
                        <input type="checkbox" id="chk-zalo" checked> Zalo OA Broadcast
                    </label>
                </div>

                <div style="display:flex; gap:16px;">
                    <button id="multi-btn" class="btn btn-primary" style="padding:12px 24px; border-radius:12px; font-weight:600;">Sinh Nội Dung & Xem Trước ✨</button>
                    <button id="multi-publish-btn" class="btn btn-outline" style="padding:12px 24px; border-radius:12px; font-weight:600; color:#166534; border-color:#166534; display:none;">🚀 Đăng Tải Lên Tất Cả</button>
                </div>
            </div>
            
            <div id="multi-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
            <div id="multi-publish-status" style="background: #f0fdf4; border-radius: 16px; border: 1px solid #bbf7d0; padding: 32px; max-width: 800px; margin-top: 24px; display: none; color: #166534;"></div>
        </div>
    `,
    
    wizard_ads: `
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
    `,

    wizard_rewrite: `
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
    `,

    wizard_sales: `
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
    `,

    wizard_clone: `
        <div class="dashboard-content">
            <div class="page-header">
                <button onclick="window.history.back()" class="btn btn-outline" style="margin-bottom:24px; border-radius:8px;">&larr; Quay lại</button>
                <h1 class="page-title">🎯 Bậc thầy sao chép</h1>
                <p class="page-subtitle">AI phân tích và nhân bản phong cách viết.</p>
            </div>
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm);">
                <div style="margin-bottom: 24px;">
                    <label style="display:block; font-weight:600; margin-bottom:8px;">Chi tiết yêu cầu</label>
                    <textarea id="wizard_clone-prompt" style="width:100%; padding:12px; border:1px solid var(--border); border-radius:8px; min-height:150px; resize:none; outline:none;" placeholder="Dán bài viết mẫu cực hay mà bạn muốn học theo phong cách..."></textarea>
                </div>
                <button id="wizard_clone-btn" class="btn btn-primary" style="padding:12px 24px; border-radius:12px; font-weight:600;">Nhân Bản Phong Cách 🎨</button>
            </div>
            <div id="wizard_clone-response" style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 32px; max-width: 800px; box-shadow: var(--shadow-sm); margin-top: 24px; display: none;"></div>
        </div>
    `,

    wizard_repurpose: `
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
`,

    wizard_video: `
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
    `,

    wizard_hook: `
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
`,

    wizard_blog: `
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
`,

    wizard_master: `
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
`,

    
    defaultTool: (title) => `
        <div class="dashboard-content">
            <div class="page-header" style="margin-bottom: 24px;">
                <button onclick="window.history.back()" class="btn btn-outline" style="margin-bottom:24px; border-radius:8px;">&larr; Quay lại trang trước</button>
                <h1 class="page-title">${title}</h1>
            </div>
            <div style="background: white; border-radius: 16px; padding: 60px 40px; text-align: center; box-shadow: var(--shadow-sm); border:1px solid var(--border);">
                <div style="width: 80px; height: 80px; background: var(--abg-purple); border-radius: 20px; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px auto;">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="1.5"><path d="M12 2L2 22h20L12 2z"/></svg>
                </div>
                <h2 style="margin-bottom: 12px; font-size: 20px; color: var(--text-dark);">Tính năng đang được tích hợp...</h2>
                <p style="color: var(--text-muted); max-width:500px; margin:0 auto; line-height:1.6; font-size: 15px;">
                    Bạn vừa điều hướng đến tính năng <b>${title}</b>. Đây là trang công cụ con nằm trong hệ sinh thái đa trang mà Austdoor đang phát triển để đảm bảo mọi tính năng được đồng bộ hóa với hệ thống Aiva.
                </p>
                <div style="margin-top: 32px;">
                    <button class="btn btn-primary" onclick="window.location.hash='#home'" style="padding: 10px 24px;">Về trang Dashboard chính</button>
                </div>
            </div>
        </div>
    `,
    "batch-studio": `
        <div class="dashboard-content">
            <div class="page-header" style="margin-bottom: 32px;">
                <h1 class="page-title">📊 Batch Studio (Xưởng hàng loạt)</h1>
                <p class="page-subtitle">Sản xuất nội dung quy mô lớn từ danh sách từ khóa hoặc yêu cầu.</p>
            </div>
            
            <div style="background: white; border-radius: 16px; border: 1px solid var(--border); padding: 24px; box-shadow: var(--shadow-sm); margin-bottom: 24px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                    <h3 style="font-size:16px;">📋 Danh sách hàng đợi (Queue)</h3>
                    <button id="batch-add-row" class="btn btn-outline" style="font-size:12px; padding:4px 12px;">+ Thêm dòng</button>
                </div>
                <div style="overflow-x:auto;">
                    <table style="width:100%; border-collapse: collapse; min-width:600px;">
                        <thead>
                            <tr style="background:var(--sidebar-bg); border-bottom:1px solid var(--border); font-size:12px; text-align:left;">
                                <th style="padding:12px;">STT</th>
                                <th style="padding:12px;">Yêu cầu (Prompt)</th>
                                <th style="padding:12px;">Loại</th>
                                <th style="padding:12px;">Trạng thái</th>
                                <th style="padding:12px;">Hành động</th>
                            </tr>
                        </thead>
                        <tbody id="batch-table-body">
                            <tr style="border-bottom:1px solid var(--border); font-size:13px;">
                                <td style="padding:12px;">1</td>
                                <td style="padding:12px;"><input type="text" placeholder="Nhập mô tả..." style="width:100%; border:none; outline:none; background:transparent;" value="Mèo con đang chơi đùa"></td>
                                <td style="padding:12px;">
                                    <select style="border:none; outline:none; background:transparent;">
                                        <option>Hình ảnh</option>
                                        <option>Video</option>
                                    </select>
                                </td>
                                <td style="padding:12px;"><span class="badge" style="background:#f3f4f6; color:#4b5563;">Chờ xử lý</span></td>
                                <td style="padding:12px;"><button style="border:none; background:transparent; color:red; cursor:pointer;">🗑️</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div style="margin-top:24px; display:flex; justify-content:flex-end; gap:12px;">
                    <button class="btn btn-outline" style="border-radius:8px;">📥 Import từ Excel</button>
                    <button id="batch-start-btn" class="btn btn-primary" style="border-radius:8px; padding:10px 24px;">🚀 Chạy hàng loạt (Batch Run)</button>
                </div>
            </div>
        </div>
    `
};
