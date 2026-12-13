import React, { useEffect, useState } from 'react';
import { TOURS_DATA, syncToursDataFromApi, TourPackage } from '../data/toursData';
import { fetchToursApi } from '../services/apiService';
import SmartImage from './ui/SmartImage';

export interface HeroProps {
  onOpenBooking?: () => void;
  onOpenCustomTour?: () => void;
}

export default function Hero({ onOpenBooking, onOpenCustomTour }: HeroProps = {}) {
  const [tours, setTours] = useState<TourPackage[]>(TOURS_DATA);

  useEffect(() => {
    fetchToursApi().then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        setTours([...data]);
      }
    });

    const handleUpdate = (e: any) => {
      if (Array.isArray(e.detail)) {
        setTours([...e.detail]);
      }
    };
    window.addEventListener('tours-data-updated', handleUpdate);
    return () => window.removeEventListener('tours-data-updated', handleUpdate);
  }, []);

  const khoangDungTour = tours.find(
    (t) => String(t.id) === '13' || t.slug?.includes('khoang-dung')
  ) || tours[0];

  const heroImageSrc = '/Banner%20for%20Saigon%20by%20Nights_261115%20(Justin).jpg';

  const subtitleText = khoangDungTour?.subtitle || 'Tạm gác những Xô bồ thường nhật để sống chậm lại giữa Châu Đốc, An Giang an yên';
  const cleanSubtitle = subtitleText.replace(/^[“"']?Khoảng Dừng[”"']?\s*[—–-]\s*/i, '');

  return (
    <section
      style={{
        padding: 0,
        margin: 0,
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: '#f3e3c6'
      }}
    >
      {/* ── MAIN HERO WRAPPER ── */}
      <div
        className="tile-wrapper theme-dark"
        style={{
          position: 'relative',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          color: '#224a49',
          paddingTop: '132px',
          paddingBottom: '0',
          background: '#f3e3c6'
        }}
      >
        {/* ── HERO EDITORIAL CONTENT ── */}
        <div
          className="tile-content content-bottom"
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: '920px',
            margin: '0 auto',
            padding: '0 24px',
            background: 'transparent',
            opacity: 1,
            visibility: 'visible',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          {/* Main Headline */}
          <h1
            style={{
              fontSize: 'clamp(48px, 6.2vw, 80px)',
              fontWeight: 400,
              lineHeight: 1.2,
              letterSpacing: '0.01em',
              color: '#b95c3e',
              margin: '0 0 18px 0',
              fontFamily: "'Lobster', 'Playfair Display', Georgia, cursive",
              textAlign: 'center'
            }}
          >
            “Khoảng Dừng”
          </h1>

          {/* Subhead Paragraph */}
          <p
            style={{
              fontSize: 'clamp(19px, 2.15vw, 26px)',
              fontWeight: 400,
              lineHeight: 1.65,
              color: '#224a49',
              maxWidth: '840px',
              margin: '0 auto',
              fontFamily: "'Lobster', 'Playfair Display', Georgia, cursive",
              textAlign: 'center'
            }}
          >
            {cleanSubtitle.includes('Châu Đốc, An Giang') ? (
              <>
                Tạm gác những Xô bồ thường nhật để sống chậm lại giữa Châu Đốc,
              </>
            ) : (
              <>
                {cleanSubtitle}. Đắm mình giữa thiên nhiên nguyên sơ, lướt nhẹ qua những dòng nước tĩnh lặng và tái tạo trọn vẹn năng lượng cho
                <br />
              </>
            )}
          </p>
        </div>

        {/* ── BANNER BACKGROUND IMAGE SEAMLESSLY BELOW TEXT ── */}
        <div
          className="tile-image-wrapper"
          style={{
            position: 'relative',
            width: '100%',
            marginTop: '-10%',
            zIndex: 1,
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 16%)',
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 16%)'
          }}
        >
          <SmartImage
            src={heroImageSrc}
            alt="Khoảng Dừng - 4U Retreat"
            aspectRatio="16-9"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            fallbackSrc="/Banner%20for%20Saigon%20by%20Nights_261115%20(Justin).jpg"
            imgClassName="hero-destination-image is-revealed"
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
}
