import React, { useState, useEffect } from 'react';
import './SectionLandingPage.css';
import {
    ArrowRight,
    PlayCircle,
    CheckCircle2,
    Plus,
    X,
    User,
    Frown,
    Moon,
    Activity,
    BatteryCharging,
    Sparkles,
    Wind,
    Sun,
    Heart,
    Zap,
    Brain,
    ShieldCheck,
    Check
} from 'lucide-react';
import {
    DEFAULT_LANDING_SECTION_DATA,
    getLandingSectionTemplateById,
    LandingSectionData,
    METHOD_PILLAR_IMAGES
} from '../data/landingSectionData';
import { getLandingSectionTemplateByIdApi, getImageUrl } from '../services/apiService';

export interface SectionLandingPageProps {
    onOpenBooking?: () => void;
    retreatTitle?: string;
    templateId?: string;
    templateData?: LandingSectionData;
}

export default function SectionLandingPage({
    onOpenBooking,
    retreatTitle,
    templateId,
    templateData
}: SectionLandingPageProps) {
    const normalizeTemplateData = (tplData: LandingSectionData): LandingSectionData => {
        if (!tplData?.hero?.offerLead && tplData?.hero?.title === 'Thể Dục ĐÚNG') {
            return {
                ...tplData,
                hero: DEFAULT_LANDING_SECTION_DATA.hero
            };
        }
        return tplData;
    };

    const [data, setData] = useState<LandingSectionData>(() => {
        if (templateData) return normalizeTemplateData(templateData);
        return normalizeTemplateData(getLandingSectionTemplateById(templateId).data);
    });

    const [activeFaq, setActiveFaq] = useState<number | null>(0);

    useEffect(() => {
        if (templateData) {
            setData(normalizeTemplateData(templateData));
            return;
        }

        let isMounted = true;
        // 1. Fast local resolution
        const localTemplate = getLandingSectionTemplateById(templateId);
        if (localTemplate?.data) {
            setData(normalizeTemplateData(localTemplate.data));
        }

        // 2. Fetch live from backend API
        const targetId = templateId || 'van-dong-co-vai-gay';
        getLandingSectionTemplateByIdApi(targetId)
            .then((liveTemplate) => {
                if (isMounted && liveTemplate?.data) {
                    setData(normalizeTemplateData(liveTemplate.data));
                }
            })
            .catch(() => { });

        return () => {
            isMounted = false;
        };
    }, [templateId, templateData]);

    const toggleFaq = (idx: number) => {
        setActiveFaq(activeFaq === idx ? null : idx);
    };

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id) || document.querySelector(`[id*="${id}"]`);
        if (element) {
            const headerOffset = 90;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({
                top: Math.max(0, offsetPosition),
                behavior: 'smooth'
            });
        }
    };

    const { hero, signals, about, method, benefits, trust, steps, faq } = data;

    // High quality Figma Concept assets
    const HERO_BG_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTcydIZrE8ufSGkdRS2E-bnN97g3qeDhqaz6ehh36pUofa0zokMKvgkM9G-GDVP9Ah9gWrP_iKhPNFWDJdE9G3zfcUBSW0A26PBhQEmVb9RO8r14seo75JCpyzepwPlO60zVhseqJFhMy14VKpagKzHT3PfqrKQF2t7vHnpyh_EDK1ou1rXSnh_En7kYlHr1JvMcYnZVp6mupr-C3HRrJf_RODHklr1rsSnuSxeWgne6usM0FbOZ6M';
    const ABOUT_IMG = getImageUrl(about?.image || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCugcyFbQTVlM8o720zc8FSyMRmNEAxlQL9nGYt69uUjZMLJJ5W9ohqxiIg2wKUN_a1c3qG0df0X-rOlykE6j_ATlcu6BY1XoDwPIsniF4TS7jpnpDezoTGoGKxsAX0ayi4YspWBzbkct8MbGIdC4fRb-VUt-1wRx2tWcbQKUetl3l08xXSW5-URAM3XcpJwuL2y0e35PjVKlo6QFP7ILGxDYFfY1nFmGICBqmWQPTwQXUngMj1vEbq');
    const EXPERT_IMG = getImageUrl(trust?.teacher?.image || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCiExjxiVWNasHsG7LcpWyLE27qaLpzuRJfa9v53eT143AyOnE1neNwY4iv5563rN5p2hTKuTfouR14V46H7LDE6lTjF4Rp3k3Oh4uEZpjuRi7-ROTbGf67LsvVcCi7U6JtD6TvN2n5Tg2AGsAdx8xW6IYD0UdpenFRtD0Wfs_UtxPUBAF8tlowm-p31ncG99UOt-CoL_UOf4aDyuZ2BP0HH9rpw1nhyHptJGCQ7incu8EHkbo1aSs5');

    // Pain point background / color mapping
    const getPainIconColor = (idx: number) => {
        if (idx === 0) return { bg: '#ffdad6', color: '#93000a', icon: <Frown size={32} /> };
        if (idx === 1) return { bg: '#d9e5e1', color: '#5b6764', icon: <Moon size={32} /> };
        if (idx === 2) return { bg: '#ffdad6', color: '#93000a', icon: <Activity size={32} /> };
        return { bg: '#182723', color: '#7e8f89', icon: <BatteryCharging size={32} /> };
    };

    // Benefit icons mapping
    const getBenefitIcon = (idx: number) => {
        if (idx === 0) return <Moon size={28} />;
        if (idx === 1) return <Activity size={28} />;
        if (idx === 2) return <Sun size={28} />;
        if (idx === 3) return <Zap size={28} />;
        if (idx === 4) return <Brain size={28} />;
        return <ShieldCheck size={28} />;
    };

    const toSentenceCase = (str?: string, fallback = '') => {
        const text = str || fallback;
        if (!text) return '';
        return text.trim().replace(/^["“”']+|["“”']+$/g, '');
    };

    const getPillarSpanStyle = (idx: number, total: number): string => {
        if (total === 1) return 'span 6';
        if (total === 2) return 'span 3';
        if (total === 3) return 'span 2'; // 3 thẻ hàng 1 (mỗi thẻ 1/3)
        if (total === 4) return 'span 3'; // 2 thẻ hàng 1, 2 thẻ hàng 2 (mỗi thẻ 1/2)
        if (total === 5) {
            // Hàng 1: 3 thẻ (span 2 mỗi thẻ = 100%)
            // Hàng 2: 2 thẻ (span 3 mỗi thẻ = 100% -> CO GIÃN TO RA FULL BẰNG WIDTH 3 THẺ TRÊN!)
            return idx < 3 ? 'span 2' : 'span 3';
        }
        if (total === 6) return 'span 2'; // 3 trên, 3 dưới
        if (total === 7) {
            if (idx < 3) return 'span 2';
            return 'span 3';
        }
        if (total === 8) {
            if (idx < 6) return 'span 2';
            return 'span 3';
        }
        return 'span 2';
    };

    const getBenefitSpanStyle = (idx: number, total: number): string => {
        if (total === 1) return 'span 6';
        if (total === 2) return 'span 3';
        if (total === 3) return 'span 2';
        if (total === 4) return 'span 3'; // 2 2 layout (2 to x 2 rows)
        if (total === 5) return idx < 2 ? 'span 3' : 'span 2'; // 2 to, 3 nhỏ (2 3 layout)
        if (total === 6) return 'span 2'; // 3 3 layout (3 nhỏ x 2 rows)
        if (total === 7) {
            // 2 to (span 3) + 3 nhỏ (span 2) + 2 to (span 3) => 2 3 2 layout
            if (idx < 2) return 'span 3';
            if (idx < 5) return 'span 2';
            return 'span 3';
        }
        if (total === 8) return idx < 2 ? 'span 3' : 'span 2'; // 2 3 3 layout
        return 'span 2';
    };

    const getBenefitSpanClass = (idx: number, total: number) => {
        if (total === 1) return 'zen-span-6';
        if (total === 2) return 'zen-span-3';
        if (total === 3) return 'zen-span-2';
        if (total === 4) return 'zen-span-3'; // 2 2 layout (2 to x 2 rows)
        if (total === 5) return idx < 2 ? 'zen-span-3' : 'zen-span-2'; // 2 to, 3 nhỏ (2 3 layout)
        if (total === 6) return 'zen-span-2'; // 3 3 layout (3 nhỏ x 2 rows)
        if (total === 7) {
            // 2 to (span 3) + 3 nhỏ (span 2) + 2 to (span 3) => 2 3 2 layout
            if (idx < 2) return 'zen-span-3';
            if (idx < 5) return 'zen-span-2';
            return 'zen-span-3';
        }
        if (total === 8) return idx < 2 ? 'zen-span-3' : 'zen-span-2'; // 2 3 3 layout
        return 'zen-span-2';
    };

    return (
        <div className="zen-root">

            <main>
                {/* ── 1. Hero Section (Full Screen Centered Editorial + Special Offer) ── */}
                <section className="zen-hero zen-hero-clean">
                    <div className="zen-hero-ambient-glow"></div>
                    <div className="zen-container">
                        <div className="zen-hero-content zen-hero-content-centered">
                            <h1 className="zen-hero-title-zannier">
                                <span className="zen-zannier-line1">
                                    {toSentenceCase(hero.title, 'What if')}
                                </span>
                                <span className="zen-zannier-line2">
                                    {toSentenceCase(hero.titleItalic, 'You Could Travel Back to Saigon’s Golden Age?')}
                                </span>
                            </h1>

                            <p className="zen-body-lg zen-hero-desc zen-hero-desc-centered">
                                {(hero.description || '')
                                    .split('\n')
                                    .map((line, lIdx, arr) => {
                                        const parts = line.split(/(“Saigon by Nights”)/g);
                                        return (
                                            <React.Fragment key={lIdx}>
                                                {parts.map((part, pIdx) =>
                                                    part === '“Saigon by Nights”' ? (
                                                        <strong key={pIdx} style={{ fontWeight: 700, color: '#191c1c' }}>
                                                            {part}
                                                        </strong>
                                                    ) : (
                                                        <React.Fragment key={pIdx}>{part}</React.Fragment>
                                                    )
                                                )}
                                                {lIdx < arr.length - 1 && <br />}
                                            </React.Fragment>
                                        );
                                    })}
                            </p>

                            {(hero.offerLead || hero.offerHighlight || hero.offerRegular) && (
                                <div className="zen-hero-offer">
                                    {hero.offerLead && (
                                        <p className="zen-hero-offer-lead">{hero.offerLead}</p>
                                    )}
                                    {(hero.offerHighlight || hero.offerHighlightSub) && (
                                        <p className="zen-hero-offer-price">
                                            {hero.offerHighlight}{' '}
                                            {hero.offerHighlightSub && (
                                                <em>{hero.offerHighlightSub}</em>
                                            )}
                                        </p>
                                    )}
                                    {hero.offerRegular && (
                                        <p className="zen-hero-offer-regular">{hero.offerRegular}</p>
                                    )}
                                </div>
                            )}

                            {hero.ctaText && hero.ctaText.trim().length > 0 && (
                                <div className="zen-hero-actions zen-hero-actions-centered">
                                    <button
                                        onClick={() => onOpenBooking ? onOpenBooking() : undefined}
                                        className="zen-btn-primary zen-btn-primary-moss"
                                    >
                                        <span>{hero.ctaText}</span>
                                        <ArrowRight size={20} />
                                    </button>

                                    <a
                                        href="#about-3d"
                                        onClick={(e) => scrollToSection(e, 'about-3d')}
                                        className="zen-btn-secondary zen-btn-secondary-moss"
                                    >
                                        <PlayCircle size={20} />
                                        <span>Xem giới thiệu</span>
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* ── 2. Vì sao cần? Section (Pain Points / Signals) ── */}
                <section id="signals" className="zen-section">
                    <div className="zen-container">
                        <div className="zen-section-header">
                            <h2 className="zen-headline-lg">
                                {signals.heading || 'Cơ thể đang gửi Tín hiệu - Ta có đang sống chung với Đau?'}
                            </h2>
                            <p className="zen-body-lg">
                                {signals.description || 'Nếu bạn đang gặp phải một trong những triệu chứng sau, cơ thể bạn đang kêu cứu và cần được phục hồi đúng cách.'}
                            </p>
                        </div>

                        <div className="zen-pain-grid">
                            {signals.items.map((item, idx) => {
                                const styleInfo = getPainIconColor(idx);
                                const cleanTitle = item.title.replace(/^"|"$/g, '');
                                return (
                                    <div key={idx} className="zen-pain-card">
                                        <div
                                            className="zen-pain-icon"
                                            style={{ backgroundColor: styleInfo.bg, color: styleInfo.color }}
                                        >
                                            {styleInfo.icon}
                                        </div>
                                        <h3 className="zen-headline-md zen-font-serif">
                                            {cleanTitle}
                                        </h3>
                                        <p className="zen-body-md" style={{ margin: 0 }}>
                                            {item.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ── 3. Phương pháp Section (What is 3Đ?, 3 Pillars) ── */}
                <section id="method" className="zen-section">
                    <div className="zen-container">
                        {/* 3.1. Solution Introduction (Every ride with Retro Rides...) */}
                        <div id="about-3d" className="zen-about-story-banner" style={{ marginBottom: '60px' }}>
                            <h3 className="sr-only">
                                Every ride with Retro Rides is more than transportation, it’s storytelling in motion.
                            </h3>
                            <img
                                src="/images/retro/image10.png"
                                alt="Every ride with Retro Rides is more than transportation, it’s storytelling in motion."
                                className="zen-about-story-img"
                                loading="lazy"
                            />
                        </div>

                        {/* 3.2. Three Golden Pillars */}
                        <div className="zen-section-header" style={{ marginBottom: '44px' }}>
                            <h2 className="zen-headline-lg" style={{ fontWeight: 700 }}>
                                {method.heading || '3 Trụ Cột Vàng Cho Sức Khỏe'}
                            </h2>
                            <p className="zen-body-lg">
                                {method.description || 'Khám phá chi tiết cách mỗi trụ cột hoạt động để tái tạo lại sự cân bằng hoàn hảo cho cơ thể bạn.'}
                            </p>
                        </div>

                        <div className="zen-pillars-grid">
                            {method.items.map((mItem, idx) => {
                                const rawImg = mItem.image || METHOD_PILLAR_IMAGES[idx % METHOD_PILLAR_IMAGES.length];
                                const imgUrl = getImageUrl(rawImg);
                                const driveMatch = rawImg.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
                                const fallbackThumb = driveMatch?.[1]
                                    ? `https://drive.google.com/thumbnail?id=${driveMatch[1]}&sz=w1600`
                                    : undefined;
                                const isOddLast = method.items.length % 2 === 1 && idx === method.items.length - 1;

                                return (
                                    <div
                                        key={idx}
                                        className={`zen-pillar-card${isOddLast ? ' zen-pillar-card-odd-last' : ''}`}
                                    >
                                        <div className="zen-pillar-media">
                                            <img
                                                src={imgUrl}
                                                alt={mItem.title}
                                                loading="lazy"
                                                onError={(e) => {
                                                    const img = e.currentTarget;
                                                    if (fallbackThumb && img.dataset.fallbackApplied !== '1') {
                                                        img.dataset.fallbackApplied = '1';
                                                        img.src = fallbackThumb;
                                                    }
                                                }}
                                            />
                                        </div>
                                        <div className="zen-pillar-body">
                                            {mItem.point && (
                                                <span className="zen-pillar-point">{mItem.point}</span>
                                            )}
                                            <h3>{mItem.title}</h3>
                                            <p>{mItem.description}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ── 4. Lợi ích Section (21-Day Transformation) ── */}
                <section id="benefits" className="zen-section">
                    <div className="zen-container">
                        <div className="zen-section-header" style={{ marginBottom: '40px' }}>
                            <h2 className="zen-headline-lg" style={{ fontWeight: 700 }}>
                                {benefits.heading || '21 ngày liên tục sẽ thay đổi điều gì?'}
                            </h2>
                            <p className="zen-body-lg">
                                {benefits.description || 'Đồng hành cùng chúng tôi trong 21 ngày để cảm nhận sự chuyển hóa rõ rệt từ bên trong.'}
                            </p>
                        </div>

                        <div className="zen-benefits-grid">
                            {benefits.items.map((item, idx) => {
                                const BENEFIT_BG_IMAGES = [
                                    '/images/retro/tile_private_tours.png',
                                    '/images/retro/tile_reserve_later.png',
                                    '/images/retro/tile_tour_guide.png',
                                    '/images/retro/tile_free_cancellation.png',
                                    '/images/retro/retro_exp_celebrity.jpg',
                                    '/images/retro/retro_exp_saigon_night.jpg'
                                ];
                                const bgImg = BENEFIT_BG_IMAGES[idx % BENEFIT_BG_IMAGES.length];
                                const isOddLast = benefits.items.length % 2 === 1 && idx === benefits.items.length - 1;

                                return (
                                    <div
                                        key={idx}
                                        className={`zen-benefit-card${isOddLast ? ' zen-benefit-card-odd-last' : ''}`}
                                    >
                                        <img
                                            src={bgImg}
                                            alt={item.title}
                                            className="zen-benefit-bg"
                                            loading="lazy"
                                        />
                                        <div className="zen-benefit-overlay-box">
                                            <h4>{item.title}</h4>
                                            <p>{item.description}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ── 4.4. Process Section (Steps) ── */}
                <section id="lich-trinh" className="zen-section">
                    <div className="zen-container">
                        <div className="zen-section-header">
                            <h2 className="zen-headline-lg">
                                {steps.heading || 'Hành Trình Bắt Đầu Đơn Giản'}
                            </h2>
                            <p className="zen-body-lg">
                                {steps.description || 'Chỉ với các bước đơn giản để bước vào hành trình 21 ngày chuyển hóa sức khỏe.'}
                            </p>
                        </div>

                        <div className="zen-steps-container">
                            <div className="zen-steps-line"></div>

                            {(steps.items || []).map((stepItem, idx) => (
                                <div key={idx} className="zen-step-col">
                                    <div className="zen-step-circle">{idx + 1}</div>
                                    <h4>{stepItem.title ? stepItem.title.replace(/^Bước \d+\s*·\s*/, '') : `Bước ${idx + 1}`}</h4>
                                    <p>{stepItem.description || ''}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
