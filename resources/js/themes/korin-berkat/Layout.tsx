import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft, ArrowUpRight, Mail, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { useLocale, useNavigation, type SharedPageProps } from '@/core';
import { resolvePreset } from '@/motion/presets';
import { Container, LanguageSwitch, Logo } from '@/ui';
import { useKorinBerkatSmoothScroll, usePageGsapEffects } from './useKorinBerkatMotion';

export interface KorinBerkatLayoutProps {
    children: ReactNode;
}

function formatEditorialIndex(index: number): string {
    return String(index + 1).padStart(2, '0');
}

/**
 * PT Korin Berkat Energy Layout.
 * Executive Dark Navy header with gold accents, Lenis smooth scroll + GSAP scroll progress bar,
 * Motion micro-interactions, and a structured dark navy corporate footer.
 */
export function Layout({ children }: KorinBerkatLayoutProps) {
    const { props } = usePage<SharedPageProps>();
    const { locale, t } = useLocale();
    const { items, holdingUrl, contactUrl, isMobileMenuOpen, closeMobileMenu, toggleMobileMenu } =
        useNavigation();
    const prefersReducedMotion = Boolean(useReducedMotion());
    const progressBarRef = useRef<HTMLDivElement | null>(null);
    const mainRef = useRef<HTMLElement | null>(null);
    const pageKey = `${props.company?.slug ?? 'korin-berkat'}-${props.page?.key ?? 'home'}-${locale}`;

    useKorinBerkatSmoothScroll(progressBarRef, pageKey);
    usePageGsapEffects(mainRef, pageKey);

    const company = props.company;
    const contacts = props.contacts ?? company?.contacts ?? [];
    const primaryContact = contacts[0];
    const isPreview = Boolean(props.isPreview);

    const homeHref = items[0]?.href ?? `/${locale}`;
    const contactItem = items.find((item) => item.key === 'contact');
    const centerNavItems = items.filter((item) => item.key !== 'contact');
    const isContactActive = Boolean(contactItem?.active);

    return (
        <div
            data-theme="korin-berkat"
            className="min-h-screen flex flex-col bg-bg text-ink font-body selection:bg-accent selection:text-on-accent"
        >
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-button)] focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-on-accent focus:shadow-lg"
            >
                {t('skip_to_content')}
            </a>

            {isPreview ? (
                <div
                    role="status"
                    className="bg-accent px-4 py-2 text-center text-xs font-bold uppercase tracking-[0.12em] text-on-accent"
                >
                    {t('preview_banner')}
                </div>
            ) : null}

            {/* Fixed Top GSAP Scroll Progress Bar */}
            <div
                ref={progressBarRef}
                aria-hidden="true"
                className="fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#d49b22] via-[#f0b941] to-[#eab338]"
            />

            {/* Floating Pill Executive Dark Navy Header */}
            <header
                id="section-header"
                data-section="header"
                className="fixed inset-x-0 top-3 z-40 px-4 sm:top-4 sm:px-6 lg:px-8 pointer-events-none"
            >
                <div className="mx-auto max-w-[var(--container-wide)] pointer-events-auto">
                    <div className="flex min-h-[68px] items-center justify-between gap-3 rounded-full border border-white/15 bg-surface-dark/95 px-4 py-2 text-ink-on-dark shadow-lg backdrop-blur-md sm:px-6">
                        {/* Left: Brand Logo + Compact Holding Back-Link */}
                        <div className="flex items-center gap-3 min-w-0">
                            <Link
                                href={homeHref}
                                aria-label={
                                    locale === 'en'
                                        ? `${company?.name ?? 'PT Korin Berkat Energy'}, Home`
                                        : `${company?.name ?? 'PT Korin Berkat Energy'}, Beranda`
                                }
                                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full py-1 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            >
                                <Logo company={company} on="dark" size={36} priority={true} />
                            </Link>

                            <a
                                href={holdingUrl}
                                aria-label={t('back_to_holding')}
                                className="hidden md:inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-[0.03em] text-slate-300 transition-colors hover:border-accent/60 hover:bg-white/10 hover:text-accent-on-dark"
                            >
                                <ArrowLeft
                                    className="h-3.5 w-3.5 text-accent-on-dark"
                                    aria-hidden="true"
                                />
                                <span className="hidden 2xl:inline">{t('holding_short')}</span>
                            </a>
                        </div>

                        {/* Center: Numbered Editorial Menu */}
                        <nav
                            aria-label={t('nav.main')}
                            className="hidden xl:flex xl:items-center xl:gap-5"
                        >
                                {
                                    centerNavItems.map((item, idx) => {
                                        const indexCode = formatEditorialIndex(idx);

                                        return (
                                            <Link
                                                key={item.key}
                                                href={item.href}
                                                aria-current={item.active ? 'page' : undefined}
                                                className={`group relative inline-flex min-h-11 items-center gap-1.5 py-2 text-[13px] transition-colors ${item.active
                                                    ? 'font-bold text-accent-on-dark'
                                                    : 'font-medium text-slate-200 hover:text-white'
                                                    }`}
                                            >
                                                <span
                                                    className={`font-heading text-[10px] font-bold tracking-[0.08em] ${item.active
                                                        ? 'text-accent-on-dark'
                                                        : 'text-slate-400 group-hover:text-accent-on-dark'
                                                        }`}
                                                >
                                                    {indexCode}
                                                </span>
                                                <span>{item.label}</span>
                                                {item.active ? (
                                                    <motion.span
                                                        layoutId="kbe-nav-active-underline"
                                                        aria-hidden="true"
                                                        transition={{
                                                            type: 'spring',
                                                            stiffness: 380,
                                                            damping: 32,
                                                        }}
                                                        className="absolute inset-x-0 bottom-1 h-[2px] rounded-full bg-accent"
                                                    />
                                                ) : (
                                                    <span
                                                        aria-hidden="true"
                                                        className="absolute inset-x-0 bottom-1 h-[2px] scale-x-0 rounded-full bg-accent/60 transition-transform duration-200 group-hover:scale-x-100"
                                                    />
                                                )}
                                            </Link>
                                        );
                                    })
                                }
                        </nav>

                            {/* Right: Language Switch + Clean Contact Text Link */}
                            <div className="hidden xl:flex xl:items-center xl:gap-5">
                                <LanguageSwitch tone="dark" />
                                <Link
                                    href={contactUrl}
                                    aria-current={isContactActive ? 'page' : undefined}
                                    className={`relative inline-flex min-h-11 items-center py-2 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isContactActive
                                            ? 'font-bold text-accent-on-dark'
                                            : 'font-semibold text-slate-200 hover:text-white'
                                        }`}
                                >
                                    <span>{t('contact_us')}</span>
                                    {isContactActive ? (
                                        <span
                                            aria-hidden="true"
                                            className="absolute inset-x-0 bottom-1 h-[2px] rounded-full bg-accent"
                                        />
                                    ) : null}
                                </Link>
                            </div>

                            {/* Mobile Controls */}
                            <div className="flex items-center gap-2 xl:hidden">
                                <LanguageSwitch tone="dark" />
                                <button
                                    type="button"
                                    onClick={toggleMobileMenu}
                                    aria-expanded={isMobileMenuOpen}
                                    aria-controls="korin-berkat-mobile-nav"
                                    aria-label={
                                        isMobileMenuOpen ? t('nav.close_menu') : t('nav.open_menu')
                                    }
                                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-accent hover:bg-white/10"
                                >
                                    {isMobileMenuOpen ? (
                                        <X className="h-5 w-5" aria-hidden="true" />
                                    ) : (
                                        <Menu className="h-5 w-5" aria-hidden="true" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Floating Mobile Drawer */}
                        <AnimatePresence>
                            {isMobileMenuOpen ? (
                                <motion.div
                                    id="korin-berkat-mobile-nav"
                                    initial="hidden"
                                    animate="visible"
                                    exit="hidden"
                                    variants={resolvePreset('fadeIn', prefersReducedMotion)}
                                    className="mt-3 rounded-3xl border border-white/15 bg-surface-dark/98 p-5 text-ink-on-dark shadow-2xl backdrop-blur-md xl:hidden"
                                >
                                    <nav aria-label={t('nav.main')} className="divide-y divide-white/10">
                                            {
                                                centerNavItems.map((item, idx) => (
                                                    <Link
                                                        key={item.key}
                                                        href={item.href}
                                                        onClick={closeMobileMenu}
                                                        aria-current={item.active ? 'page' : undefined}
                                                        className={`flex min-h-11 items-center justify-between py-3 text-sm transition-colors ${item.active
                                                            ? 'font-bold text-accent-on-dark'
                                                            : 'font-medium text-slate-200 hover:text-white'
                                                            }`}
                                                    >
                                                        <span className="inline-flex items-center gap-3">
                                                            <span className="font-heading text-xs font-bold text-accent-on-dark">
                                                                {formatEditorialIndex(idx)}
                                                            </span>
                                                            <span>{item.label}</span>
                                                        </span>
                                                        {item.active ? (
                                                            <span
                                                                aria-hidden="true"
                                                                className="h-2 w-2 rounded-full bg-accent"
                                                            />
                                                        ) : null}
                                                    </Link>
                                                ))
                                            }
                                </nav>

                                    <div className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
                                        <Link
                                            href={contactUrl}
                                            onClick={closeMobileMenu}
                                            aria-current={isContactActive ? 'page' : undefined}
                                            className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-4 py-2 text-sm transition-colors ${isContactActive
                                                    ? 'font-bold text-accent-on-dark'
                                                    : 'font-semibold text-slate-200 hover:bg-white/5 hover:text-white'
                                                }`}
                                        >
                                            <span>{t('contact_us')}</span>
                                        </Link>
                                        <a
                                            href={holdingUrl}
                                            onClick={closeMobileMenu}
                                            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-accent hover:text-accent-on-dark"
                                        >
                                            <ArrowLeft className="h-3.5 w-3.5 text-accent-on-dark" aria-hidden="true" />
                                            <span>{t('back_to_holding')}</span>
                                        </a>
                                    </div>
                                </motion.div>
                            ) : null}
                        </AnimatePresence>
                    </div>
            </header>

            <main ref={mainRef} id="main-content" className="flex-1">
                {children}
            </main>

            {/* Executive Dark Navy Footer */}
            <footer
                id="section-footer"
                data-section="footer"
                className="relative overflow-hidden border-t border-white/10 bg-surface-dark text-ink-on-dark"
            >
                {/* Decorative Subtle Diagonal Gold Wedge */}
                <div
                    aria-hidden="true"
                    className="kbe-diagonal-wedge-right pointer-events-none absolute right-0 bottom-0 h-20 w-24 opacity-90"
                />

                <Container className="relative z-10 py-14 md:py-16">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                        {/* Column 1: Entity Identity & Parent Holding Back-link */}
                        <div className="lg:col-span-5 space-y-5 lg:border-r lg:border-white/10 lg:pr-8">
                            <Logo company={company} on="dark" size={44} />
                            <p className="max-w-[42ch] text-sm leading-6 text-muted-on-dark">
                                {props.footer?.data?.description || company?.about_short || company?.tagline}
                            </p>
                            <div className="pt-1">
                                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent-on-dark">
                                    {t('footer.parent_group_label')}
                                </p>
                                <Link
                                    href={holdingUrl}
                                    className="mt-1.5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-accent-on-dark"
                                >
                                    <ArrowLeft
                                        className="h-4 w-4 text-accent-on-dark"
                                        aria-hidden="true"
                                    />
                                    <span>{t('back_to_holding')}</span>
                                </Link>
                            </div>
                        </div>

                        {/* Column 2: Numbered Page Index 01..05 */}
                        <div className="lg:col-span-3 space-y-4">
                            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-accent-on-dark">
                                {t('nav.index_heading')}
                            </h2>
                            <ul className="space-y-1.5 text-sm">
                                {items.map((item, idx) => (
                                    <li key={item.key}>
                                        <Link
                                            href={item.href}
                                            className="inline-flex min-h-[40px] items-center gap-2.5 text-slate-300 transition-colors hover:text-accent-on-dark"
                                        >
                                            <span className="font-heading text-[11px] font-bold text-accent-on-dark">
                                                {formatEditorialIndex(idx)}
                                            </span>
                                            <span>{item.label}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Head Office Contacts & Hours */}
                        <div className="lg:col-span-4 space-y-4">
                            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-accent-on-dark">
                                {t('footer.address_heading')}
                            </h2>
                            {primaryContact ? (
                                <div className="space-y-3 text-sm leading-6 text-slate-300">
                                    <p>{primaryContact.address}</p>
                                    {primaryContact.phone ? (
                                        <p className="flex items-center gap-2">
                                            <Phone
                                                className="h-4 w-4 shrink-0 text-accent-on-dark"
                                                aria-hidden="true"
                                            />
                                            <a
                                                href={`tel:${primaryContact.phone.replaceAll(/\s+/g, '')}`}
                                                className="font-semibold text-white transition-colors hover:text-accent-on-dark"
                                            >
                                                {primaryContact.phone}
                                            </a>
                                        </p>
                                    ) : null}
                                    {primaryContact.email ? (
                                        <p className="flex items-center gap-2">
                                            <Mail
                                                className="h-4 w-4 shrink-0 text-accent-on-dark"
                                                aria-hidden="true"
                                            />
                                            <a
                                                href={`mailto:${primaryContact.email}`}
                                                className="transition-colors hover:text-accent-on-dark"
                                            >
                                                {primaryContact.email}
                                            </a>
                                        </p>
                                    ) : null}
                                    {primaryContact.operating_hours ? (
                                        <p className="border-t border-white/10 pt-2.5 text-xs text-slate-400">
                                            {primaryContact.operating_hours}
                                        </p>
                                    ) : null}
                                </div>
                            ) : null}
                            <div className="pt-2">
                                <Link
                                    href={contactUrl}
                                    className="kbe-btn-gold min-h-[40px] px-4 py-2 text-xs"
                                >
                                    <span>{t('contact_us')}</span>
                                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
                        <p>
                            {props.footer?.data?.copyright_text ||
                                `© ${new Date().getFullYear()} ${company?.name ?? 'PT Korin Berkat Energy'}. ${t('footer.rights_reserved')}`}
                        </p>
                        <LanguageSwitch tone="dark" />
                    </div>
                </Container>
            </footer>
        </div>
    );
}
