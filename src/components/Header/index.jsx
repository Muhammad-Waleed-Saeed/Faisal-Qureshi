import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Button, Drawer } from "antd";

export const NAV_ITEMS = [
    ["Home", "/"],
    ["About", "/about"],
    ["Articles", "/articles"],
    ["Media", "/media"],
    ["Mindmap", "/mindmap"],
    ["Social", "/social"],
    ["Contact", "/contact"],
];

const Header = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);

        handleScroll();
        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const closeDrawer = () => setOpen(false);

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
                    scrolled
                        ? "border-border bg-background/95 backdrop-blur-xl"
                        : "border-border/60 bg-background/90 backdrop-blur-md"
                }`}
            >
                <div className="page-container flex h-16 items-center justify-between sm:h-20">
                    {/* Logo */}
                    <Link
                        to="/"
                        aria-label="Faisal Qureshi home"
                        className="flex min-w-0 items-center gap-2 sm:gap-3"
                    >
                        <span className="flex size-9 shrink-0 items-center justify-center border border-primary font-display text-sm italic text-primary sm:size-10 sm:text-base">
                            FQ
                        </span>

                        <span className="truncate font-display text-xs uppercase tracking-[0.08em] text-foreground sm:text-sm sm:tracking-[0.12em]">
                            Faisal Qureshi
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav
                        className="hidden items-center gap-5 lg:flex xl:gap-7"
                        aria-label="Main navigation"
                    >
                        {NAV_ITEMS.map(([label, to]) => (
                            <NavLink
                                key={to}
                                to={to}
                                end={to === "/"}
                                className={({ isActive }) =>
                                    `nav-link whitespace-nowrap ${
                                        isActive ? "text-primary" : ""
                                    }`
                                }
                            >
                                {label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Desktop CTA */}
                    <div className="hidden shrink-0 lg:block">
                        <Link to="/articles">
                            <Button type="primary">
                                Explore My Work
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <Button
                        type="text"
                        aria-label="Open navigation"
                        className="shrink-0 lg:hidden"
                        icon={<i className="fa-solid fa-bars text-lg" />}
                        onClick={() => setOpen(true)}
                    />
                </div>
            </header>

            {/* Mobile Drawer */}
            <Drawer
                open={open}
                onClose={closeDrawer}
                placement="right"
                width="min(85vw, 360px)"
                title={
                    <span className="font-display text-xl">
                        Faisal Qureshi
                    </span>
                }
            >
                <nav className="flex flex-col">
                    {NAV_ITEMS.map(([label, to]) => (
                        <Link
                            key={to}
                            to={to}
                            onClick={closeDrawer}
                            className="border-b border-border/20 py-4 text-lg text-ivory! transition-colors hover:text-primary"
                        >
                            {label}
                        </Link>
                    ))}
                </nav>

                <Link to="/articles" onClick={closeDrawer}>
                    <Button type="primary" block className="mt-8">
                        Explore My Work
                    </Button>
                </Link>
            </Drawer>
        </>
    );
};

export default Header;