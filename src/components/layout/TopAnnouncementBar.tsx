'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Phone, Bike } from 'lucide-react';
import { CONTACT_CONFIG } from '@/constants/contact';
import ZaloIcon from '@/components/ui/ZaloIcon';

interface TopAnnouncementBarProps {
  /**
   * Kept for backwards compatibility.
   */
  mobileMode?: 'ticker' | 'multiline';
}

export default function TopAnnouncementBar({}: TopAnnouncementBarProps) {
  const t = useTranslations('announcement');

  return (
    <div
      role="region"
      aria-label="Thông báo đầu trang"
      className="bg-[#e0352b] text-white text-xs md:text-sm font-bold py-1.5 md:py-2 px-4 select-none relative z-50 border-b border-red-700/20"
    >
      <div className="max-w-7xl mx-auto">
        {/* DESKTOP & TABLET LAYOUT (>= md: 768px) */}
        <div className="hidden md:flex items-center justify-center gap-3 lg:gap-4 text-white font-bold text-xs lg:text-sm">
          <span className="flex items-center gap-1.5 whitespace-nowrap font-bold">
            <Bike className="w-3.5 h-3.5 text-white shrink-0" strokeWidth={2.5} />
            <span>{t('delivery')}</span>
          </span>

          <span className="text-white/50 select-none font-normal" aria-hidden="true">
            |
          </span>

          <a
            href="tel:0356779899"
            className="inline-flex items-center gap-1.5 hover:text-amber-200 transition-colors group cursor-pointer focus:outline-none focus:ring-1 focus:ring-white/50 rounded font-bold"
            title="Gọi hotline tư vấn & đặt bánh"
          >
            <Phone className="w-3.5 h-3.5 text-white group-hover:scale-110 transition-transform shrink-0" strokeWidth={2.5} />
            <span className="whitespace-nowrap font-bold">
              {t('hotline')}:{' '}
              <strong className="font-extrabold underline decoration-white/70 underline-offset-2 group-hover:decoration-amber-200 tracking-wider">
                0356779899
              </strong>
            </span>
          </a>

          <span className="text-white/50 select-none font-normal" aria-hidden="true">
            |
          </span>

          <a
            href={CONTACT_CONFIG.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-amber-200 transition-colors group cursor-pointer focus:outline-none focus:ring-1 focus:ring-white/50 rounded font-bold"
            title="Nhắn tin Zalo tư vấn & đặt bánh"
          >
            <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center shrink-0 p-0.5 group-hover:scale-110 transition-transform">
              <ZaloIcon className="w-3.5 h-3.5 object-contain" />
            </div>
            <span className="whitespace-nowrap font-bold underline decoration-white/70 underline-offset-2 group-hover:decoration-amber-200">
              Zalo
            </span>
          </a>
        </div>

        {/* MOBILE LAYOUT (< md: 768px) */}
        <div className="md:hidden flex items-center justify-center gap-2 text-center text-[11px] xs:text-xs tracking-tight font-bold text-white py-0.5">
          <span className="flex items-center gap-1 shrink-0 font-bold">
            <Bike className="w-3.5 h-3.5 text-white shrink-0" strokeWidth={2.5} />
            <span className="hidden xs:inline">{t('delivery')}</span>
            <span className="xs:hidden">{t('deliveryShort')}</span>
          </span>

          <span className="text-white/50 font-normal" aria-hidden="true">
            |
          </span>

          <a
            href="tel:0356779899"
            className="inline-flex items-center gap-1 font-bold underline decoration-white/70 underline-offset-2 hover:text-amber-200 shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-white shrink-0" strokeWidth={2.5} />
            <span className="font-bold">{t('hotline')}: 0356779899</span>
          </a>

          <span className="text-white/50 font-normal" aria-hidden="true">
            |
          </span>

          <a
            href={CONTACT_CONFIG.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold underline decoration-white/70 underline-offset-2 hover:text-amber-200 shrink-0"
            title="Nhắn tin Zalo"
          >
            <div className="w-3.5 h-3.5 rounded-full bg-white flex items-center justify-center shrink-0 p-0.5">
              <ZaloIcon className="w-3.5 h-3.5 object-contain" />
            </div>
            <span className="font-bold">Zalo</span>
          </a>
        </div>
      </div>
    </div>
  );
}
