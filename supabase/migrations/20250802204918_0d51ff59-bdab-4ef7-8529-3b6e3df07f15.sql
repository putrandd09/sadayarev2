-- Insert sample services data for both languages
INSERT INTO public.services (title, description, image_url, language, sort_order) VALUES
-- Indonesian Services
('Pengembangan Web', 'Kami menyediakan layanan pengembangan website modern dan responsif menggunakan teknologi terdepan seperti React, Next.js, dan Node.js. Dari website company profile hingga aplikasi web kompleks, kami siap membantu mewujudkan visi digital Anda.', 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'id', 1),
('Pengembangan Mobile', 'Layanan pengembangan aplikasi mobile native dan cross-platform untuk iOS dan Android. Menggunakan framework terbaru seperti React Native dan Flutter untuk memastikan performa optimal dan user experience yang mengesankan.', 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'id', 2),
('AI & Machine Learning', 'Solusi kecerdasan buatan dan machine learning untuk automasi bisnis, analisis data, chatbot, dan sistem rekomendasi. Kami membantu bisnis Anda memanfaatkan kekuatan AI untuk meningkatkan efisiensi dan produktivitas.', 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'id', 3),

-- English Services
('Web Development', 'We provide modern and responsive website development services using cutting-edge technologies like React, Next.js, and Node.js. From company profile websites to complex web applications, we are ready to help realize your digital vision.', 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'en', 1),
('Mobile Development', 'Native and cross-platform mobile application development services for iOS and Android. Using the latest frameworks like React Native and Flutter to ensure optimal performance and impressive user experience.', 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'en', 2),
('AI & Machine Learning', 'Artificial intelligence and machine learning solutions for business automation, data analysis, chatbots, and recommendation systems. We help your business harness the power of AI to improve efficiency and productivity.', 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'en', 3);

-- Insert sample portfolio data for both languages
INSERT INTO public.portfolio (title, description, image_url, demo_url, language, sort_order) VALUES
-- Indonesian Portfolio
('E-Commerce Platform', 'Platform e-commerce lengkap dengan fitur pembayaran online, manajemen inventory, dan sistem admin yang user-friendly. Dibangun dengan React dan Node.js dengan performa tinggi dan keamanan terjamin.', 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://demo-ecommerce.example.com', 'id', 1),
('Sistem Manajemen Sekolah', 'Aplikasi web untuk manajemen sekolah dengan fitur absensi online, penilaian, komunikasi guru-orang tua, dan dashboard analytics. Memudahkan administrasi sekolah dengan teknologi modern.', 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://demo-school.example.com', 'id', 2),
('Corporate Website', 'Website company profile yang elegan dan professional dengan design responsif, SEO optimized, dan loading speed yang cepat. Dilengkapi dengan CMS untuk memudahkan update konten.', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://demo-corporate.example.com', 'id', 3),

-- English Portfolio
('E-Commerce Platform', 'Complete e-commerce platform with online payment features, inventory management, and user-friendly admin system. Built with React and Node.js with high performance and guaranteed security.', 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://demo-ecommerce.example.com', 'en', 1),
('School Management System', 'Web application for school management with online attendance features, assessment, teacher-parent communication, and analytics dashboard. Simplifying school administration with modern technology.', 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://demo-school.example.com', 'en', 2),
('Corporate Website', 'Elegant and professional company profile website with responsive design, SEO optimized, and fast loading speed. Equipped with CMS to facilitate content updates.', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'https://demo-corporate.example.com', 'en', 3);

-- Insert sample blog posts data for both languages
INSERT INTO public.blog_posts (title, excerpt, content, featured_image_url, language, published) VALUES
-- Indonesian Blog Posts
('Tren Teknologi 2025: AI dan Machine Learning', 'Melihat perkembangan teknologi AI dan ML yang akan mendominasi tahun 2025', 'Dalam era digital yang terus berkembang pesat, tahun 2025 diprediksi akan menjadi tahun yang revolusioner untuk teknologi Artificial Intelligence (AI) dan Machine Learning (ML). 

## Transformasi Bisnis dengan AI

Perusahaan-perusahaan besar mulai mengadopsi AI tidak hanya sebagai tools tambahan, tetapi sebagai bagian integral dari strategi bisnis mereka. Dari automasi customer service hingga analisis prediktif untuk supply chain management.

## Machine Learning untuk Semua

Democratization of AI menjadi trend utama di mana tools ML menjadi lebih accessible untuk developer dan bisnis skala kecil-menengah. Platform no-code dan low-code AI semakin berkembang.

## Kesimpulan

Investasi dalam teknologi AI dan ML bukan lagi pilihan, tetapi keharusan untuk tetap kompetitif di masa depan.', 'https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'id', true),

('Web Development Best Practices di 2025', 'Tips dan tricks untuk mengembangkan website yang performant dan user-friendly', 'Website development di tahun 2025 membutuhkan pendekatan yang lebih holistik dan user-centric. Berikut adalah best practices yang harus diikuti:

## Performance First

Core Web Vitals menjadi faktor ranking yang semakin penting. Optimasi loading speed, interactivity, dan visual stability adalah kunci utama.

## Accessibility as Standard

WCAG 2.1 compliance bukan lagi optional. Setiap website harus dapat diakses oleh semua user termasuk yang memiliki disabilitas.

## Mobile-First Design

Dengan 70% traffic berasal dari mobile, pendekatan mobile-first dalam design dan development adalah wajib.

## Security by Design

Implementasi security measures sejak tahap development, bukan sebagai afterthought.', 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'id', true),

('Tips Memilih Framework JavaScript yang Tepat', 'Panduan lengkap memilih framework JS untuk project Anda', 'Memilih framework JavaScript yang tepat dapat menentukan kesuksesan project development Anda. Mari kita bahas faktor-faktor penting:

## Pertimbangan Utama

### 1. Kompleksitas Project
- React: Cocok untuk aplikasi complex dengan state management yang rumit
- Vue.js: Balance antara simplicity dan power, cocok untuk medium-scale apps  
- Svelte: Ideal untuk aplikasi yang membutuhkan bundle size kecil

### 2. Team Experience
Pilih framework yang sudah familiar dengan team atau mudah dipelajari dalam timeline project.

### 3. Long-term Maintenance
Pertimbangkan community support, documentation, dan update frequency.

## Rekomendasi

Untuk project enterprise: React + TypeScript
Untuk rapid prototyping: Vue.js
Untuk performance critical apps: Svelte', 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'id', true),

-- English Blog Posts
('Technology Trends 2025: AI and Machine Learning', 'Looking at AI and ML technology developments that will dominate 2025', 'In the rapidly evolving digital era, 2025 is predicted to be a revolutionary year for Artificial Intelligence (AI) and Machine Learning (ML) technologies.

## Business Transformation with AI

Large companies are starting to adopt AI not just as additional tools, but as an integral part of their business strategy. From customer service automation to predictive analytics for supply chain management.

## Machine Learning for Everyone

Democratization of AI becomes a major trend where ML tools become more accessible for developers and small-medium scale businesses. No-code and low-code AI platforms are increasingly developing.

## Conclusion

Investment in AI and ML technology is no longer an option, but a necessity to remain competitive in the future.', 'https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'en', true),

('Web Development Best Practices in 2025', 'Tips and tricks for developing performant and user-friendly websites', 'Website development in 2025 requires a more holistic and user-centric approach. Here are the best practices to follow:

## Performance First

Core Web Vitals become increasingly important ranking factors. Optimizing loading speed, interactivity, and visual stability are key.

## Accessibility as Standard

WCAG 2.1 compliance is no longer optional. Every website must be accessible to all users including those with disabilities.

## Mobile-First Design

With 70% of traffic coming from mobile, a mobile-first approach in design and development is mandatory.

## Security by Design

Implementing security measures from the development stage, not as an afterthought.', 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'en', true),

('Tips for Choosing the Right JavaScript Framework', 'Complete guide to choosing JS framework for your project', 'Choosing the right JavaScript framework can determine the success of your development project. Let''s discuss the important factors:

## Main Considerations

### 1. Project Complexity
- React: Suitable for complex applications with complicated state management
- Vue.js: Balance between simplicity and power, suitable for medium-scale apps
- Svelte: Ideal for applications that require small bundle size

### 2. Team Experience
Choose a framework that is already familiar to the team or easy to learn within the project timeline.

### 3. Long-term Maintenance
Consider community support, documentation, and update frequency.

## Recommendations

For enterprise projects: React + TypeScript
For rapid prototyping: Vue.js
For performance critical apps: Svelte', 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80', 'en', true);