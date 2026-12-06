import { Link } from "react-router-dom";
import { Tooltip } from "antd";
import { NAV_ITEMS } from "../Header";

const Footer = () => {
    return (
        <footer className="overflow-hidden border-t border-gold/30 bg-ink text-ivory">
            <div className="page-container py-12 sm:py-16 lg:py-20">
                <div className="grid gap-10 border-b border-ivory/15 pb-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:pb-12">
                    <div className="min-w-0">
                        <p className="font-display text-3xl font-normal italic sm:text-4xl">
                            Faisal Qureshi
                        </p>

                        <p className="mt-3 max-w-md text-[10px] uppercase tracking-[0.14em] text-ivory/60 sm:mt-4 sm:text-xs sm:tracking-[0.18em]">
                            TV Host • Broadcaster • Vlogger • Digital Creator
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:gap-4">
                        {NAV_ITEMS.slice(1).map(([label, to]) => (
                            <Link
                                key={to}
                                to={to}
                                className="text-sm text-ivory/70 transition-colors hover:text-gold"
                            >
                                {label}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-6 pt-8 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                        <p className="text-xs text-ivory/65 sm:text-sm">
                            © 2026 Faisal Qureshi. All rights reserved.
                        </p>

                        <p className="mt-2 max-w-md text-[11px] leading-5 text-ivory/45 sm:text-xs">
                            Built around curiosity, conversation and an evolving
                            view of the world.
                        </p>
                    </div>

                    <div className="flex shrink-0 gap-2">
                        <Tooltip title="Instagram">
                            <a
                                className="social-icon flex items-center justify-center"
                                href="https://www.instagram.com/faisalqureshi/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="fa-brands fa-instagram text-lg" />
                            </a>
                        </Tooltip>

                        <Tooltip title="Facebook">
                            <a
                                className="social-icon flex items-center justify-center"
                                href="https://www.facebook.com/qureshi.faisal/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="fa-brands fa-facebook-f text-base" />
                            </a>
                        </Tooltip>

                        <Tooltip title="YouTube">
                            <a
                                className="social-icon flex items-center justify-center"
                                href="https://www.youtube.com/faisalqureshi"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="fa-brands fa-youtube text-lg" />
                            </a>
                        </Tooltip>

                        <Tooltip title="X">
                            <a
                                className="social-icon flex items-center justify-center"
                                href="https://x.com/faisalqureshi"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="fa-brands fa-x-twitter text-base" />
                            </a>
                        </Tooltip>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;