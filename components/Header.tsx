
import React, { useState } from 'react';
import { SearchIcon, BellIcon, ChatBubbleLeftIcon, SunIcon, ComputerDesktopIcon, MoonIcon, ChevronRightIcon, ProjectsIcon, ECommerceIcon, SupportCenterIcon, UserManagementIcon, ContactsIcon, SubscriptionIcon, CustomersIcon, InvoiceManagerIcon, FileManagerIcon, InboxIcon, ChatBubbleLeftRightIcon, CalendarIcon, CircleIcon, RocketLaunchIcon, RectangleStackIcon, CodeBracketIcon, UserIcon, QuestionMarkCircleIcon, ChatAltIcon } from './Icons';
import { Theme } from '../App';

interface HeaderProps {
    isSidebarCollapsed: boolean;
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

const Header: React.FC<HeaderProps> = ({ isSidebarCollapsed, theme, setTheme }) => {
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    const headerLeftMargin = isSidebarCollapsed ? "lg:ml-[60px]" : "lg:ml-[280px]";
    const headerWidthClass = isSidebarCollapsed ? "lg:w-[calc(100%-60px)]" : "lg:w-[calc(100%-280px)]";

    return (
        <header className={`hidden lg:flex items-center justify-between fixed top-0 left-0 right-0 h-[70px] bg-white dark:bg-keen-dark-blue border-b border-gray-200 dark:border-keen-dark-blue-secondary z-30 transition-all duration-300 ease-in-out ${headerWidthClass} ${headerLeftMargin}`}>
            {/* Left Navbar */}
            <nav className="flex items-center gap-1 ml-4">
                <NavItem text="Dashboards" active={true} onMouseEnter={() => setOpenDropdown(null)} />
                <div className="relative" onMouseLeave={() => setOpenDropdown(null)}>
                  <NavItem text="Pages" active={openDropdown === 'pages'} onMouseEnter={() => setOpenDropdown('pages')} />
                  {openDropdown === 'pages' && <PagesDropdown />}
                </div>
                <div className="relative" onMouseLeave={() => setOpenDropdown(null)}>
                  <NavItem text="Apps" active={openDropdown === 'apps'} onMouseEnter={() => setOpenDropdown('apps')} />
                  {openDropdown === 'apps' && <AppsDropdown />}
                </div>
                <div className="relative" onMouseLeave={() => setOpenDropdown(null)}>
                  <NavItem text="Layouts" active={openDropdown === 'layouts'} onMouseEnter={() => setOpenDropdown('layouts')} />
                  {openDropdown === 'layouts' && <LayoutsDropdown />}
                </div>
                <div className="relative" onMouseLeave={() => setOpenDropdown(null)}>
                    <NavItem text="Help" active={openDropdown === 'help'} onMouseEnter={() => setOpenDropdown('help')} />
                    {openDropdown === 'help' && <HelpDropdown />}
                </div>
            </nav>

            {/* Right Navbar */}
            <div className="flex items-center gap-2 mr-4">
                <IconWrapper tooltipText="Search"><SearchIcon className="h-5 w-5" /></IconWrapper>
                <IconWrapper tooltipText="Notifications"><BellIcon className="h-5 w-5" /></IconWrapper>
                <IconWrapper tooltipText="Chat">
                    <div className="relative">
                        <ChatAltIcon className="h-5 w-5" />
                        <span className="absolute top-0 right-0 block h-1.5 w-1.5 rounded-full bg-green-500"></span>
                    </div>
                </IconWrapper>
                <IconWrapper tooltipText="Messages"><ChatBubbleLeftIcon className="h-5 w-5" /></IconWrapper>
                
                {/* Language Selector */}
                <div className="relative">
                    <Tooltip text="Select Language">
                        <button 
                            className="flex items-center p-2 rounded-lg hover:bg-keen-light-gray dark:hover:bg-keen-dark-blue-tertiary transition-all duration-200 hover:-translate-y-0.5"
                            onClick={() => setOpenDropdown(openDropdown === 'lang' ? null : 'lang')}
                        >
                           <img src="https://flagcdn.com/w20/us.png" alt="lang" className="w-5 h-5 rounded-sm" />
                        </button>
                    </Tooltip>
                     {openDropdown === 'lang' && <LanguageDropdown />}
                </div>

                {/* Theme Selector */}
                <div className="relative">
                    <Tooltip text="Change Theme">
                        <button 
                             className="flex items-center p-2 rounded-lg text-keen-text-secondary hover:bg-keen-light-gray hover:text-keen-primary dark:hover:bg-keen-dark-blue-tertiary transition-all duration-200 hover:-translate-y-0.5"
                            onClick={() => setOpenDropdown(openDropdown === 'theme' ? null : 'theme')}
                        >
                           {theme === 'light' && <SunIcon className="h-6 w-6" />}
                           {theme === 'dark' && <MoonIcon className="h-6 w-6" />}
                           {theme === 'system' && <ComputerDesktopIcon className="h-6 w-6" />}
                        </button>
                    </Tooltip>
                     {openDropdown === 'theme' && <ThemeDropdown currentTheme={theme} setTheme={setTheme} />}
                </div>

                {/* User Profile */}
                <div className="relative">
                    <Tooltip text="User Profile">
                         <button 
                            className="flex items-center transition-all duration-200 hover:scale-105"
                            onClick={() => setOpenDropdown(openDropdown === 'user' ? null : 'user')}
                        >
                           <img src="https://i.pravatar.cc/40?img=35" alt="user" className="w-10 h-10 rounded-lg" />
                        </button>
                    </Tooltip>
                    {openDropdown === 'user' && <UserDropdown />}
                </div>
            </div>
        </header>
    );
};

const NavItem: React.FC<{ text: string; active?: boolean; onMouseEnter?: () => void }> = ({ text, active, onMouseEnter }) => (
    <a href="#" onMouseEnter={onMouseEnter} className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 hover:-translate-y-0.5 ${active ? 'bg-blue-50 dark:bg-keen-primary/10 text-keen-primary' : 'text-keen-text-tertiary hover:bg-blue-50 dark:hover:bg-keen-primary/10 hover:text-keen-primary'}`}>
        {text}
    </a>
);

const Tooltip: React.FC<{ text: string; children: React.ReactNode }> = ({ text, children }) => {
    return (
        <div className="relative group">
            {children}
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-max px-3 py-1.5 bg-gray-800 dark:bg-gray-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-50">
                {text}
            </div>
        </div>
    );
};

const IconWrapper: React.FC<{ children: React.ReactNode; tooltipText: string }> = ({ children, tooltipText }) => (
    <Tooltip text={tooltipText}>
        <div className="p-2 w-10 h-10 flex items-center justify-center text-keen-text-secondary rounded-lg cursor-pointer hover:bg-keen-light-gray hover:text-keen-primary dark:hover:bg-keen-dark-blue-tertiary transition-all duration-200 hover:-translate-y-0.5">
            {children}
        </div>
    </Tooltip>
);


const LanguageDropdown: React.FC = () => (
    <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-keen-dark-blue-secondary rounded-lg shadow-lg py-2 z-50">
        <DropdownItem><img src="https://flagcdn.com/w20/us.png" alt="English" className="w-5 h-5 rounded-sm mr-2"/>English</DropdownItem>
        <DropdownItem><img src="https://flagcdn.com/w20/es.png" alt="Spanish" className="w-5 h-5 rounded-sm mr-2"/>Spanish</DropdownItem>
        <DropdownItem><img src="https://flagcdn.com/w20/de.png" alt="German" className="w-5 h-5 rounded-sm mr-2"/>German</DropdownItem>
    </div>
);

const ThemeDropdown: React.FC<{ currentTheme: Theme, setTheme: (theme: Theme) => void }> = ({ currentTheme, setTheme }) => (
    <div className="absolute top-full right-0 mt-2 w-36 bg-white dark:bg-keen-dark-blue-secondary rounded-lg shadow-lg py-2 z-50">
        <DropdownItem active={currentTheme === 'light'} onClick={() => setTheme('light')}><SunIcon className="w-4 h-4 mr-2"/>Light</DropdownItem>
        <DropdownItem active={currentTheme === 'dark'} onClick={() => setTheme('dark')}><MoonIcon className="w-4 h-4 mr-2"/>Dark</DropdownItem>
        <DropdownItem active={currentTheme === 'system'} onClick={() => setTheme('system')}><ComputerDesktopIcon className="w-4 h-4 mr-2"/>System</DropdownItem>
    </div>
);

const UserDropdown: React.FC = () => (
    <div className="absolute top-full right-0 mt-2 w-72 bg-white dark:bg-keen-dark-blue-secondary rounded-lg shadow-lg z-50">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
                <img src="https://i.pravatar.cc/50?img=35" alt="user" className="w-12 h-12 rounded-lg" />
                <div>
                    <div className="flex items-center">
                        <p className="font-semibold text-keen-text-primary dark:text-white">Max Smith</p>
                        <span className="ml-2 text-xs font-semibold bg-keen-success-light text-keen-success px-2 py-0.5 rounded">Pro</span>
                    </div>
                    <p className="text-sm text-keen-text-secondary dark:text-gray-400">max@kt.com</p>
                </div>
            </div>
        </div>
        <div className="py-2 border-b border-gray-200 dark:border-gray-700">
            <DropdownItem>My Profile</DropdownItem>
            <DropdownItem>My Projects<span className="ml-auto text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">3</span></DropdownItem>
            <DropdownItem>My Subscription</DropdownItem>
            <DropdownItem>My Statements</DropdownItem>
        </div>
        <div className="py-2">
            <DropdownItem>Account Settings</DropdownItem>
            <DropdownItem>Sign Out</DropdownItem>
        </div>
    </div>
);

const appsData = [
  { name: 'Projects', icon: <ProjectsIcon />, submenu: ['My Projects', 'View Project', 'Targets', 'Budget', 'Users', 'Files', 'Activity', 'Settings'] },
  { name: 'eCommerce', icon: <ECommerceIcon />, submenu: ['Catalog', 'Sales', 'Customers', 'Reports', 'Settings', 'Expirations'] },
  { name: 'Contacts', icon: <ContactsIcon />, submenu: ['View Contacts', 'Add Contact', 'Import Contacts', 'Export Contacts'] },
  { name: 'Customers', icon: <CustomersIcon />, submenu: ['Customer List', 'Add Customer', 'View Customer', 'Edit Customer'] },
  { name: 'User Management', icon: <UserManagementIcon />, submenu: ['Users', 'Roles', 'Permissions', 'Activity'] },
  { name: 'Subscriptions', icon: <SubscriptionIcon />, submenu: ['View Plans', 'Billing', 'My Subscription', 'Add new Card'] },
  { name: 'Invoice Management', icon: <InvoiceManagerIcon />, submenu: ['Invoices', 'Create Invoice', 'Templates', 'Settings'] },
  { name: 'File Manager', icon: <FileManagerIcon />, submenu: ['My Files', 'Shared Files', 'Recent', 'Settings'] },
  { name: 'Inbox', icon: <InboxIcon />, submenu: ['Messages', 'Compose', 'Marked', 'Trash'] },
  { name: 'Chat', icon: <ChatBubbleLeftRightIcon />, submenu: ['Private Chat', 'Group Chat', 'Video Call'] },
  { name: 'Calendar', icon: <CalendarIcon />, submenu: ['My Calendar', 'Team Calendar', 'Appointments'] },
  { name: 'Support Center', icon: <SupportCenterIcon />, submenu: ['Overview', 'Tickets', 'FAQ', 'Tutorials', 'Contact Us'] },
];

const AppsDropdown: React.FC = () => {
    const [activeApp, setActiveApp] = useState(0);

    return (
        <div className="absolute top-full left-0 mt-2 bg-white dark:bg-keen-dark-blue-secondary rounded-lg shadow-lg z-50 flex animate-fade-in-up">
            <div className="w-64 p-4 border-r border-gray-100 dark:border-gray-700 max-h-[400px] overflow-y-auto">
                <div className="space-y-1">
                    {appsData.map((app, index) => (
                        <button
                            key={app.name}
                            onMouseEnter={() => setActiveApp(index)}
                            className={`w-full flex items-center justify-between p-3 rounded-lg text-left ${activeApp === index ? 'bg-keen-light-gray dark:bg-keen-dark-blue-tertiary' : 'hover:bg-keen-light-gray dark:hover:bg-keen-dark-blue-tertiary'}`}
                        >
                            <div className="flex items-center">
                                <span className={`mr-3 ${activeApp === index ? 'text-keen-primary' : 'text-keen-text-secondary'}`}>{app.icon}</span>
                                <span className={`font-medium text-sm ${activeApp === index ? 'text-keen-primary' : 'text-keen-text-primary dark:text-gray-200'}`}>{app.name}</span>
                            </div>
                            <ChevronRightIcon className="h-4 w-4 text-keen-text-secondary" />
                        </button>
                    ))}
                </div>
            </div>
            <div className="w-64 p-4">
                <h4 className="font-semibold text-keen-text-primary dark:text-white mb-3">{appsData[activeApp].name}</h4>
                <div className="space-y-1">
                    {appsData[activeApp].submenu.map((item, subIndex) => (
                         <a href="#" key={item} className={`flex items-center gap-3 p-3 rounded-lg text-sm font-medium ${subIndex === 0 ? 'text-keen-primary' : 'text-keen-text-tertiary hover:text-keen-primary dark:text-gray-300 dark:hover:text-keen-primary'}`}>
                            <CircleIcon className="h-1.5 w-1.5" />
                            <span>{item}</span>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};

const pagesMenuData = {
    general: [
        { title: 'User Profile', links: ['Overview', 'Projects', 'Campaigns', 'Documents', 'Followers', 'Activity'] },
        { title: 'Corporate', links: ['About', 'Our Team', 'FAQ', 'Contact Us', 'Pricing', 'Licenses', 'Sitemap'] },
        { 
            title: 'Blog', 
            links: ['Blog Home', 'Blog Post'], 
            nested: { 
                title: 'Careers', 
                links: ['Careers List', 'Careers Apply'] 
            }
        },
        { title: 'Social', links: ['Feeds', 'Activity', 'Followers', 'Settings'] },
    ],
    account: [
        { title: 'Account', links: ['Overview', 'Settings', 'Security', 'Activity', 'Billing', 'Statements', 'Referrals'] },
    ],
    authentication: [
        { title: 'Basic Layout', links: ['Sign-in', 'Sign-up', 'Two-steps', 'Password Reset', 'New Password'] },
        { title: 'Creative Layout', links: ['Sign-in', 'Sign-up', 'Two-steps', 'Password Reset', 'New Password'] },
        { title: 'Email Templates', links: ['Password Reset', 'New Password', 'Invoice', 'Welcome'] },
    ],
    utilities: [
        { title: 'Wizards', links: ['Horizontal', 'Vertical', 'Two Factor Auth', 'Create App', 'Create Campaign'] },
        { title: 'Search', links: ['Users', 'Projects'] },
        { title: 'General', links: ['Welcome', 'Verify Email', 'About Us', 'Contact Us', '404 Page', '500 Page'] }
    ]
};

const PagesDropdownMenu: React.FC<{ sections: typeof pagesMenuData.general }> = ({ sections }) => (
    <div className="grid grid-cols-4 gap-x-8">
        {sections.map(section => (
            <div key={section.title}>
                <h4 className="font-semibold text-keen-text-primary dark:text-white mb-3">{section.title}</h4>
                <ul className="space-y-2">
                    {section.links.map(link => (
                        <li key={link}>
                            <a href="#" className={`text-sm text-keen-text-tertiary hover:text-keen-primary dark:text-gray-400 dark:hover:text-keen-primary p-2 -ml-2 rounded-md block ${link === 'Overview' ? 'bg-keen-light-gray text-keen-primary dark:bg-keen-dark-blue-tertiary' : ''}`}>
                                {link}
                            </a>
                        </li>
                    ))}
                </ul>
                {section.nested && (
                    <div className="mt-4">
                        <h4 className="font-semibold text-keen-text-primary dark:text-white mb-3">{section.nested.title}</h4>
                         <ul className="space-y-2">
                            {section.nested.links.map(link => (
                                <li key={link}>
                                    <a href="#" className="text-sm text-keen-text-tertiary hover:text-keen-primary dark:text-gray-400 dark:hover:text-keen-primary p-2 -ml-2 rounded-md block">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        ))}
    </div>
);


const PagesDropdown: React.FC = () => {
    const [activeTab, setActiveTab] = useState('General');
    const tabs = ['General', 'Account', 'Authentication', 'Utilities'];
    
    return (
        <div className="absolute top-full left-0 mt-2 w-[1000px] bg-white dark:bg-keen-dark-blue-secondary rounded-lg shadow-lg z-50 flex animate-fade-in-up">
            <div className="flex-grow p-8">
                <div className="flex border-b border-gray-200 dark:border-gray-700">
                    {tabs.map(tab => (
                         <button 
                             key={tab} 
                             onClick={() => setActiveTab(tab)}
                             className={`px-4 py-3 text-sm font-medium ${activeTab === tab ? 'text-keen-primary border-b-2 border-keen-primary' : 'text-keen-text-tertiary dark:text-gray-400 hover:text-keen-primary'}`}
                         >
                             {tab}
                         </button>
                    ))}
                </div>
                <div className="mt-6">
                    {activeTab === 'General' && <PagesDropdownMenu sections={pagesMenuData.general} />}
                    {activeTab === 'Account' && <PagesDropdownMenu sections={pagesMenuData.account} />}
                    {activeTab === 'Authentication' && <PagesDropdownMenu sections={pagesMenuData.authentication} />}
                    {activeTab === 'Utilities' && <PagesDropdownMenu sections={pagesMenuData.utilities} />}
                </div>
            </div>
            <div className="w-[340px] flex-shrink-0 bg-pages-dropdown bg-no-repeat bg-cover bg-center rounded-r-lg">
            </div>
        </div>
    );
};

const LayoutsDropdown: React.FC = () => {
    const layoutSections = [
        { title: 'Theme Mode', options: ['Light Sidebar', 'Dark Sidebar', 'Light Header', 'Dark Header'], active: 'Dark Header' },
        { title: 'Toolbar', options: ['Classic', 'SaaS', 'Extended', 'Reports'] }
    ];
    return (
        <div className="absolute top-full left-0 mt-2 w-[450px] bg-white dark:bg-keen-dark-blue-secondary rounded-lg shadow-lg z-50 animate-fade-in-up">
            <div className="p-6 flex gap-6 border-b border-dashed border-gray-200 dark:border-gray-700">
                <div className="w-1/2">
                    {layoutSections.map(section => (
                        <div key={section.title} className="mb-4 last:mb-0">
                            <h4 className="font-semibold text-keen-text-primary dark:text-white mb-2">{section.title}</h4>
                            <div className="space-y-2">
                                {section.options.map(option => (
                                     <a href="#" key={option} className={`flex items-center gap-3 p-3 rounded-lg text-sm font-medium ${option === section.active ? 'bg-keen-light-gray text-keen-primary dark:bg-keen-dark-blue-tertiary' : 'text-keen-text-tertiary hover:text-keen-primary dark:text-gray-300 dark:hover:text-keen-primary'}`}>
                                        <CircleIcon className="h-1.5 w-1.5" />
                                        <span>{option}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="w-1/2 bg-layout-dropdown bg-no-repeat bg-cover bg-center rounded-lg"></div>
            </div>
            <div className="p-4 flex justify-between items-center">
                <div>
                    <p className="font-semibold text-keen-text-primary dark:text-white">Layout Builder</p>
                    <p className="text-xs text-keen-text-secondary dark:text-gray-400">Customize, preview and export</p>
                </div>
                <button className="px-4 py-2 bg-keen-primary text-white text-sm font-semibold rounded-lg hover:bg-blue-600">
                    Try Builder
                </button>
            </div>
        </div>
    );
};

const HelpDropdown: React.FC = () => (
    <div className="absolute top-full right-0 mt-2 w-72 bg-white dark:bg-keen-dark-blue-secondary rounded-lg shadow-lg py-2 z-50 animate-fade-in-up">
        <a href="#" className="flex items-center px-4 py-3 text-keen-text-tertiary hover:bg-keen-light-gray hover:text-keen-primary dark:text-gray-300 dark:hover:bg-keen-dark-blue-tertiary rounded-lg m-1">
            <RectangleStackIcon className="w-5 h-5 mr-3" />
            <div>
                <p className="font-medium text-sm">Documentation</p>
                <p className="text-xs text-keen-text-secondary dark:text-gray-500">Check out the complete documentation</p>
            </div>
        </a>
        <a href="#" className="flex items-center px-4 py-3 text-keen-text-tertiary hover:bg-keen-light-gray hover:text-keen-primary dark:text-gray-300 dark:hover:bg-keen-dark-blue-tertiary rounded-lg m-1">
            <RocketLaunchIcon className="w-5 h-5 mr-3" />
            <span className="font-medium text-sm">Components</span>
        </a>
        <a href="#" className="flex items-center px-4 py-3 text-keen-text-tertiary hover:bg-keen-light-gray hover:text-keen-primary dark:text-gray-300 dark:hover:bg-keen-dark-blue-tertiary rounded-lg m-1">
            <CodeBracketIcon className="w-5 h-5 mr-3" />
            <span className="font-medium text-sm">Changelog v3.1.1</span>
        </a>
        <div className="border-t border-dashed border-gray-200 dark:border-gray-700 my-2 mx-1"></div>
        <a href="#" className="flex items-center px-4 py-3 text-keen-text-tertiary hover:bg-keen-light-gray hover:text-keen-primary dark:text-gray-300 dark:hover:bg-keen-dark-blue-tertiary rounded-lg m-1">
            <QuestionMarkCircleIcon className="w-5 h-5 mr-3" />
            <div>
                <p className="font-medium text-sm">Support</p>
                <p className="text-xs text-keen-text-secondary dark:text-gray-500">Get assistance from our team</p>
            </div>
        </a>
         <a href="#" className="flex items-center px-4 py-3 text-keen-text-tertiary hover:bg-keen-light-gray hover:text-keen-primary dark:text-gray-300 dark:hover:bg-keen-dark-blue-tertiary rounded-lg m-1">
            <UserIcon className="w-5 h-5 mr-3" />
            <span className="font-medium text-sm">Community</span>
        </a>
    </div>
);

const DropdownItem: React.FC<{ children: React.ReactNode, active?: boolean, onClick?: () => void }> = ({ children, active, onClick }) => (
    <button onClick={onClick} className={`w-full flex items-center px-4 py-2 text-sm text-left ${active ? 'bg-keen-light-gray text-keen-primary dark:bg-keen-dark-blue-tertiary' : 'text-keen-text-tertiary hover:bg-keen-light-gray hover:text-keen-primary dark:text-gray-300 dark:hover:bg-keen-dark-blue-tertiary'}`}>
        {children}
    </button>
);

export default Header;
