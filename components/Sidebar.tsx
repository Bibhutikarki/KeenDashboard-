import React, { useState } from 'react';
import { 
    DashboardIcon, ChevronDownIcon, CircleIcon, PlusSquareIcon, MinusSquareIcon, 
    UserProfileIcon, AccountIcon, AuthIcon, CorporateIcon, SocialIcon, BlogIcon, 
    CareersIcon, UtilitiesIcon, ProjectsIcon, ECommerceIcon, ContactsIcon, 
    SupportCenterIcon, UserManagementIcon, CustomersIcon, SubscriptionIcon, 
    InvoiceManagerIcon, ChevronDoubleLeftIcon, ChevronDoubleRightIcon,
    FileManagerIcon, InboxIcon, ChatBubbleLeftRightIcon, CalendarIcon
} from './Icons';
import { ActiveView } from '../App';

interface SidebarProps {
    isCollapsed: boolean;
    setCollapsed: (isCollapsed: boolean) => void;
    isMobileMenuOpen: boolean;
    setIsMobileMenuOpen: (isOpen: boolean) => void;
    activeView: ActiveView;
    setActiveView: (view: ActiveView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setCollapsed, isMobileMenuOpen, setIsMobileMenuOpen, activeView, setActiveView }) => {
    const [openMenus, setOpenMenus] = useState({
        dashboards: true,
        pages: true,
        userProfile: false,
        account: false,
        authentication: false,
        corporate: false,
        social: false,
        blog: false,
        careers: false,
        utilities: false,
        apps: false,
        projectsApp: false,
        ecommerceApp: false,
        contactsApp: false,
        supportCenterApp: false,
        userManagementApp: false,
        customersApp: false,
        subscriptionApp: false,
        invoiceManagerApp: false,
        fileManagerApp: false,
        inboxApp: false,
        chatApp: false,
        calendarApp: false,
    });
    
    const [showMoreDashboards, setShowMoreDashboards] = useState(false);

    const toggleMenu = (menuKey: keyof typeof openMenus) => {
        setOpenMenus(prev => ({ ...prev, [menuKey]: !prev[menuKey] }));
    };

    const sidebarWidthClass = isCollapsed ? 'w-0 lg:w-[60px]' : 'w-[280px]';
    const mobileSidebarClass = isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full';
    
    return (
        <>
            {isMobileMenuOpen && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" 
                    onClick={() => setIsMobileMenuOpen(false)}
                ></div>
            )}
            <aside className={`fixed top-0 left-0 h-full bg-keen-dark-blue text-white z-50 transition-all duration-300 ease-in-out ${sidebarWidthClass} ${mobileSidebarClass} lg:translate-x-0`}>
                <div className="flex flex-col h-full">
                    {/* Sidebar Header */}
                    <div className="flex items-center justify-between h-[70px] border-b border-dashed border-keen-dark-blue-secondary px-5 flex-shrink-0">
                        <div className={`flex items-center gap-2 overflow-hidden transition-opacity duration-200 ${isCollapsed && !isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}>
                           <svg width="24" height="24" viewBox="0 0 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M12.9246 3.64938L5.35338 7.94938C4.54538 8.39538 4.00038 9.29938 4.00038 10.2874V18.2874C4.00038 19.2754 4.54538 20.1794 5.35338 20.6254L12.9246 24.9254C13.6826 25.3404 14.5916 25.3404 15.3496 24.9254L22.9206 20.6254C23.7286 20.1794 24.2736 19.2754 24.2736 18.2874V10.2874C24.2736 9.29938 23.7286 8.39538 22.9206 7.94938L15.3496 3.64938C14.5916 3.23438 13.6826 3.23438 12.9246 3.64938Z" fill="#3E97FF"/>
                              <path opacity="0.75" d="M15.3496 3.64938L22.9206 7.94938C23.7286 8.39538 24.2736 9.29938 24.2736 10.2874V18.2874C24.2736 19.2754 23.7286 20.1794 22.9206 20.6254L15.3496 24.9254C14.5916 25.3404 13.6826 25.3404 12.9246 24.9254L15.3496 23.5704V4.99938L15.3496 3.64938Z" fill="#FFFFFF"/>
                           </svg>
                           <span className="text-xl font-bold">Keen</span>
                        </div>
                        <button onClick={() => { setCollapsed(!isCollapsed); if (isMobileMenuOpen) setIsMobileMenuOpen(false); }} className="p-1 rounded-md bg-keen-dark-blue-tertiary hover:text-keen-primary hidden lg:block">
                            {isCollapsed ? <ChevronDoubleRightIcon className="h-5 w-5 text-keen-text-secondary" /> : <ChevronDoubleLeftIcon className="h-5 w-5 text-keen-text-secondary" />}
                        </button>
                    </div>

                    {/* Sidebar Content */}
                    <div className="flex-grow overflow-y-auto overflow-x-hidden p-3 space-y-3">
                        {/* Dashboards Section */}
                        <SidebarSection title="Dashboards" isCollapsed={isCollapsed} isMobileMenuOpen={isMobileMenuOpen} isOpen={openMenus.dashboards} onToggle={() => toggleMenu('dashboards')}>
                            <SidebarLink text="Default" active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
                            <SidebarLink text="Projects" />
                            <SidebarLink text="eCommerce" />
                            <SidebarLink text="Marketing" />
                            <div className={`transition-all duration-300 ease-in-out overflow-hidden ${showMoreDashboards ? 'max-h-96' : 'max-h-0'}`}>
                                <SidebarLink text="Social" />
                                <SidebarLink text="Bidding" />
                                <SidebarLink text="Online Courses" />
                                <SidebarLink text="Logistics" />
                            </div>
                            <div className={`flex items-center justify-between text-gray-400 hover:text-white rounded-md cursor-pointer text-sm p-2 ${isCollapsed && !isMobileMenuOpen ? 'hidden' : ''}`} onClick={() => setShowMoreDashboards(!showMoreDashboards)}>
                                <span className="ml-9">{showMoreDashboards ? 'Show Less' : 'Show 4 More'}</span>
                                {showMoreDashboards ? <MinusSquareIcon className="h-5 w-5" /> : <PlusSquareIcon className="h-5 w-5" />}
                            </div>
                        </SidebarSection>
                        
                        {/* Pages Section */}
                         <SidebarSectionHeader title="PAGES" isCollapsed={isCollapsed} isMobileMenuOpen={isMobileMenuOpen} />
                         <SidebarCollapsibleLink icon={<UserProfileIcon />} text="User Profile" isOpen={openMenus.userProfile} onToggle={() => toggleMenu('userProfile')} isCollapsed={isCollapsed} isMobileMenuOpen={isMobileMenuOpen}><SidebarSubLink text="Overview"/><SidebarSubLink text="Projects"/><SidebarSubLink text="Campaigns"/></SidebarCollapsibleLink>
                         <SidebarCollapsibleLink icon={<AccountIcon />} text="Account" isOpen={openMenus.account} onToggle={() => toggleMenu('account')} isCollapsed={isCollapsed} isMobileMenuOpen={isMobileMenuOpen}><SidebarSubLink text="Overview"/><SidebarSubLink text="Settings"/><SidebarSubLink text="Security"/></SidebarCollapsibleLink>
                         <SidebarCollapsibleLink icon={<AuthIcon />} text="Authentication" isOpen={openMenus.authentication} onToggle={() => toggleMenu('authentication')} isCollapsed={isCollapsed} isMobileMenuOpen={isMobileMenuOpen}><SidebarSubLink text="Sign In"/><SidebarSubLink text="Sign Up"/></SidebarCollapsibleLink>
                         <SidebarCollapsibleLink icon={<CorporateIcon />} text="Corporate" isOpen={openMenus.corporate} onToggle={() => toggleMenu('corporate')} isCollapsed={isCollapsed} isMobileMenuOpen={isMobileMenuOpen}><SidebarSubLink text="About Us"/><SidebarSubLink text="Contact Us"/></SidebarCollapsibleLink>
                         <SidebarCollapsibleLink icon={<SocialIcon />} text="Social" isOpen={openMenus.social} onToggle={() => toggleMenu('social')} isCollapsed={isCollapsed} isMobileMenuOpen={isMobileMenuOpen}><SidebarSubLink text="Feed"/><SidebarSubLink text="Activity"/></SidebarCollapsibleLink>
                         <SidebarCollapsibleLink icon={<BlogIcon />} text="Blog" isOpen={openMenus.blog} onToggle={() => toggleMenu('blog')} isCollapsed={isCollapsed} isMobileMenuOpen={isMobileMenuOpen}><SidebarSubLink text="Blog Home"/><SidebarSubLink text="Blog Post"/></SidebarCollapsibleLink>
                         <SidebarCollapsibleLink icon={<CareersIcon />} text="Careers" isOpen={openMenus.careers} onToggle={() => toggleMenu('careers')} isCollapsed={isCollapsed} isMobileMenuOpen={isMobileMenuOpen}><SidebarSubLink text="Careers List"/><SidebarSubLink text="Careers Apply"/></SidebarCollapsibleLink>
                         <SidebarCollapsibleLink icon={<UtilitiesIcon />} text="Utilities" isOpen={openMenus.utilities} onToggle={() => toggleMenu('utilities')} isCollapsed={isCollapsed} isMobileMenuOpen={isMobileMenuOpen}><SidebarSubLink text="Search"/><SidebarSubLink text="404 Page"/></SidebarCollapsibleLink>

                        {/* Apps Section */}
                        <SidebarSectionHeader title="APPS" isCollapsed={isCollapsed} isMobileMenuOpen={isMobileMenuOpen} />
                        <SidebarCollapsibleLink icon={<ProjectsIcon />} text="Projects" isOpen={openMenus.projectsApp} onToggle={() => toggleMenu('projectsApp')} isCollapsed={isCollapsed} isMobileMenuOpen={isMobileMenuOpen}><SidebarSubLink text="My Projects"/><SidebarSubLink text="View Project"/></SidebarCollapsibleLink>
                        <SidebarCollapsibleLink icon={<ECommerceIcon />} text="eCommerce" isOpen={openMenus.ecommerceApp} onToggle={() => toggleMenu('ecommerceApp')} isCollapsed={isCollapsed} isMobileMenuOpen={isMobileMenuOpen}><SidebarSubLink text="Catalog"/><SidebarSubLink text="Sales"/></SidebarCollapsibleLink>
                    </div>
                    <div className={`p-5 border-t border-dashed border-keen-dark-blue-secondary transition-opacity duration-200 ${(isCollapsed && !isMobileMenuOpen) ? 'opacity-0' : 'opacity-100'}`}>
                       <button className="w-full bg-keen-dark-blue-tertiary text-gray-300 hover:bg-gray-700 hover:text-white text-sm py-3 px-4 rounded-lg">
                           Docs & Components
                       </button>
                    </div>
                </div>
            </aside>
        </>
    );
};

const SidebarSectionHeader: React.FC<{title: string, isCollapsed: boolean, isMobileMenuOpen: boolean}> = ({ title, isCollapsed, isMobileMenuOpen }) => (
    <div className={`p-2 transition-opacity duration-200 ${(isCollapsed && !isMobileMenuOpen) ? 'opacity-0' : 'opacity-100'}`}>
        <p className="text-xs text-gray-500 font-bold uppercase">{title}</p>
    </div>
);

const SidebarSection: React.FC<{title: string; children: React.ReactNode; isOpen: boolean; onToggle: () => void; isCollapsed: boolean, isMobileMenuOpen: boolean;}> = ({ title, children, isOpen, onToggle, isCollapsed, isMobileMenuOpen }) => (
    <div>
        <div onClick={onToggle} className="flex items-center gap-4 cursor-pointer p-2 rounded-md hover:bg-keen-dark-blue-tertiary">
            <DashboardIcon className="h-5 w-5 text-gray-400" />
            <div className={`flex justify-between items-center w-full transition-opacity duration-200 ${isCollapsed && !isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}>
                <span className="text-sm text-white">{title}</span>
                <ChevronDownIcon className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>
        </div>
        <div className={`mt-2 space-y-1 transition-all duration-300 ease-in-out overflow-hidden ${isOpen && (!isCollapsed || isMobileMenuOpen) ? 'max-h-[500px]' : 'max-h-0'}`}>
            {children}
        </div>
    </div>
);

const SidebarSingleLink: React.FC<{
    icon: React.ReactNode;
    text: string;
    isCollapsed: boolean;
    isMobileMenuOpen: boolean;
    active?: boolean;
    onClick?: () => void;
}> = ({ icon, text, isCollapsed, isMobileMenuOpen, active, onClick }) => (
     <a href="#" onClick={(e) => { e.preventDefault(); onClick?.(); }} className={`flex items-center gap-4 cursor-pointer p-2 rounded-md ${active ? 'text-white bg-keen-primary' : 'text-gray-400 hover:text-white'}`}>
        <div className="w-5 h-5 flex items-center justify-center">{icon}</div>
        <span className={`text-sm whitespace-nowrap transition-opacity duration-200 ${(isCollapsed && !isMobileMenuOpen) ? 'opacity-0' : 'opacity-100'}`}>{text}</span>
    </a>
);

const SidebarCollapsibleLink: React.FC<{
    icon: React.ReactNode;
    text: string;
    isOpen: boolean;
    onToggle: () => void;
    isCollapsed: boolean;
    isMobileMenuOpen: boolean;
    children: React.ReactNode;
}> = ({ icon, text, isOpen, onToggle, isCollapsed, isMobileMenuOpen, children }) => (
    <div>
        <a href="#" onClick={(e) => { e.preventDefault(); onToggle(); }} className="flex items-center justify-between gap-4 cursor-pointer text-gray-400 hover:text-white p-2 rounded-md">
            <div className="flex items-center gap-4">
                <div className="w-5 h-5 flex items-center justify-center">{icon}</div>
                <span className={`text-sm whitespace-nowrap transition-opacity duration-200 ${(isCollapsed && !isMobileMenuOpen) ? 'opacity-0' : 'opacity-100'}`}>{text}</span>
            </div>
            <ChevronDownIcon className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''} ${(isCollapsed && !isMobileMenuOpen) ? 'opacity-0' : 'opacity-100'}`} />
        </a>
        <div className={`space-y-1 transition-all duration-300 ease-in-out overflow-hidden ${isOpen && (!isCollapsed || isMobileMenuOpen) ? 'max-h-[800px]' : 'max-h-0'}`}>
            <div className="border-l border-dashed border-keen-dark-blue-secondary ml-6 pl-4">
                {children}
            </div>
        </div>
    </div>
);

const SidebarSubLink: React.FC<{ text: string }> = ({ text }) => (
     <a href="#" className={`flex items-center gap-4 text-sm p-2 rounded-md text-gray-400 hover:text-white`}>
        <CircleIcon className={`h-1.5 w-1.5 text-gray-600`} />
        <span className="whitespace-nowrap">{text}</span>
    </a>
);


const SidebarLink: React.FC<{ text: string; active?: boolean; onClick?: () => void; }> = ({ text, active, onClick }) => (
    <a href="#" onClick={onClick} className={`flex items-center gap-4 text-sm p-2 rounded-md ${active ? 'bg-keen-primary text-white' : 'text-gray-400 hover:text-white'}`}>
        <CircleIcon className={`h-1.5 w-1.5 ${active ? 'text-white' : 'text-gray-600'}`} />
        <span className="whitespace-nowrap">{text}</span>
    </a>
);

export default Sidebar;