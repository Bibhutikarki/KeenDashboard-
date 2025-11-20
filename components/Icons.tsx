import React from 'react';

type IconProps = { className?: string };

export const DashboardIcon: React.FC<IconProps> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
);

export const Bars3Icon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
);
export const ChevronDownIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
);
export const CircleIcon: React.FC<IconProps> = (props) => (
    <svg {...props} viewBox="0 0 8 8" fill="currentColor"><circle cx="4" cy="4" r="4" /></svg>
);
export const PlusSquareIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
export const MinusSquareIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
export const UserProfileIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
);
export const AccountIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" /></svg>
);
export const AuthIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" /></svg>
);
export const CorporateIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h6M9 11.25h6M9 15.75h6" /></svg>
);
export const SocialIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.195.025.39.05.588.08a2.25 2.25 0 011.834 1.834.06.06 0 00.11.028l.158-.285a2.25 2.25 0 012.982-.285l.158.285.028.051a2.25 2.25 0 011.834-1.834c.198-.03.393-.055.588-.08m-5.166 0a2.25 2.25 0 100-2.186m0 2.186c-.195-.025-.39-.05-.588-.08a2.25 2.25 0 00-1.834-1.834.06.06 0 01-.11-.028l-.158-.285a2.25 2.25 0 00-2.982-.285l-.158.285-.028.051a2.25 2.25 0 00-1.834 1.834c-.198.03-.393.055-.588.08m5.166 0l.158.285a2.25 2.25 0 002.982.285l.158-.285m-6.132 0l-.158.285a2.25 2.25 0 01-2.982.285l-.158-.285m6.132 0a2.25 2.25 0 100 2.186" /></svg>
);
export const BlogIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5" /></svg>
);
export const CareersIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.25v-2.25c0-1.06-.84-1.912-1.875-1.912H5.625c-1.036 0-1.875.852-1.875 1.912v2.25c0 1.06.84 1.912 1.875 1.912h12.75c1.035 0 1.875-.852 1.875-1.912zM20.25 7.5c0-1.06-.84-1.912-1.875-1.912H5.625c-1.036 0-1.875.852-1.875 1.912v.001c0 1.06.84 1.912 1.875 1.912h12.75c1.036 0 1.875-.852 1.875-1.912v-.001z" /></svg>
);
export const UtilitiesIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.734-.626 1.208-.766M11.42 15.17l-4.66-4.66c-.384-.317-.626-.734-.766-1.208M11.42 15.17l-6.406 6.406a2.652 2.652 0 103.75 3.75l6.406-6.406M3 8.25l2.496-3.03c.317-.384.734-.626 1.208-.766M3 8.25v6.232c0 .355.122.695.335.98a2.652 2.652 0 003.415 1.483M3 8.25c0-.355.122-.695.335-.98a2.652 2.652 0 013.415-1.483" /></svg>
);
export const ProjectsIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.084m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08D9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H6.75A2.25 2.25 0 004.5 10.5v8.25a2.25 2.25 0 002.25 2.25h9a2.25 2.25 0 002.25-2.25v-8.25A2.25 2.25 0 0015.75 8.25H12M8.25 8.25V6.108c0-1.135.845-2.098 1.976-2.192a48.424 48.424 0 011.123-.084" />
    </svg>
);
export const ECommerceIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c.51 0 .962-.328 1.095-.821l1.918-6.363c.125-.415-.054-.86-.447-1.047l-10.42-4.995a1.125 1.125 0 00-1.213.288L5.163 7.5M7.5 14.25h11.218M15 18.75a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
);
export const ContactsIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.228a4.5 4.5 0 00-1.897 1.13l-2.228-2.228a1.5 1.5 0 012.121-2.121M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.228a4.5 4.5 0 00-1.897 1.13l-2.228-2.228a1.5 1.5 0 012.121-2.121m-5.656 5.656l2.228 2.228m-2.228-2.228l-2.228-2.228m5.656 5.656l-2.228-2.228m2.228 2.228l2.228 2.228M12 8.25a4.125 4.125 0 118.25 0 4.125 4.125 0 01-8.25 0z" /></svg>
);
export const SupportCenterIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" /></svg>
);
export const UserManagementIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-4.663v.005zM12.75 7.5a3.75 3.75 0 10-7.5 0 3.75 3.75 0 007.5 0z" /></svg>
);
export const CustomersIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
);
export const SubscriptionIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h6m3-5.25h6m-6 2.25h6m3-10.5V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V4.5A2.25 2.25 0 015.25 2.25h13.5A2.25 2.25 0 0121 4.5z" /></svg>
);
export const InvoiceManagerIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
);
export const ChevronDoubleLeftIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M18.75 19.5l-7.5-7.5 7.5-7.5m-6 15L5.25 12l7.5-7.5" /></svg>
);
export const ChevronDoubleRightIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M5.25 4.5l7.5 7.5-7.5 7.5m6-15l7.5 7.5-7.5 7.5" /></svg>
);
export const FileManagerIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" /></svg>
);
export const InboxIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 012.012 1.244l.256.512a2.25 2.25 0 002.013 1.244h3.218a2.25 2.25 0 002.013-1.244l.256-.512a2.25 2.25 0 012.012-1.244h3.859M12 3v10.5m-4.502 4.5h9.004" /></svg>
);
export const ChatBubbleLeftRightIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-2.721.272c-.966.096-1.754.89-1.754 1.865v2.138c0 .84-.672 1.518-1.518 1.518H10.518c-.846 0-1.518-.678-1.518-1.518v-2.138c0-.976-.788-1.77-1.754-1.866l-2.721-.271A2.112 2.112 0 014.5 15.002V10.715c0-.97.616-1.814 1.5-2.098a12.022 12.022 0 0112.75 0zM12.75 6.096c1.32.383 2.51.944 3.562 1.638m-6.248.002c1.052-.694 2.242-1.255 3.562-1.638M12.75 6.096L12 6.5m.75-.404l.25.223" /></svg>
);
export const CalendarIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" /></svg>
);
export const SearchIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
);
export const BellIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg>
);
export const ChatBubbleLeftIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.25 1.5a9 9 0 117.84-5.255 9 9 0 00-2.43.518a9 9 0 01-5.41-5.255z" /></svg>
);
export const SunIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>
);
export const ComputerDesktopIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25z" /></svg>
);
export const MoonIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" /></svg>
);
export const ChevronRightIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
);
export const RocketLaunchIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a14.98 14.98 0 00-5.84-2.56m0 0a14.982 14.982 0 01-5.84 2.56m5.84-2.56V4.72a2.25 2.25 0 012.25-2.25h1.5a2.25 2.25 0 012.25 2.25v2.25m-7.5 0v4.82m0 0a6 6 0 01-5.84-7.38m5.84 2.56a14.98 14.98 0 00-5.84 2.56m5.84-2.56L15.59 14.37" /></svg>
);
export const RectangleStackIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 12m11.142 0l2.171 1.125a2.25 2.25 0 002.171-1.125l2.171-4.243a2.25 2.25 0 00-1.066-2.78l-4.243-2.171a2.25 2.25 0 00-2.78 1.066l-2.171 4.243a2.25 2.25 0 001.125 2.171z" /></svg>
);
export const CodeBracketIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>
);
export const UserIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
);
export const QuestionMarkCircleIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" /></svg>
);
export const ChatAltIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.76 9.76 0 01-2.544-.405 1.499 1.499 0 01-.522-1.637l.493-2.613a11.25 11.25 0 001.524-5.244c0-1.246.388-2.403 1.08-3.398A9.896 9.896 0 0021 12z" /></svg>
);
export const CalendarDaysIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18M9 12.75h.008v.008H9v-.008zm3.002 0h.008v.008h-.008v-.008zm3.002 0h.008v.008h-.008v-.008zm-6.004 3h.008v.008H9v-.008zm3.002 0h.008v.008h-.008v-.008zm3.002 0h.008v.008h-.008v-.008z" /></svg>
);
export const PlusIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
);
export const EllipsisHorizontalIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" /></svg>
);
export const ArrowUpIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" /></svg>
);
export const ArrowDownIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
);
export const CurrencyBitcoinIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-6h6m-6 4h6m-6-8h6" /><path d="M15 9.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
export const HandThumbUpIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.058.087.122.169.19.253.319.479.73.923 1.22 1.295a4.5 4.5 0 002.388.945H10.5a2.25 2.25 0 002.25-2.25v-1.5c0-.475-.221-.92-.596-1.207" /></svg>
);
export const DevicePhoneMobileIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75A2.25 2.25 0 0015.75 1.5h-2.25m-3 0V3m3 0V3m0 18v-1.5m-3 0v-1.5m-6-9h12" /></svg>
);
export const PaperAirplaneIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>
);
export const ArrowRightIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
);
export const StarIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>
);
export const InstagramIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01"></path></svg>
);
export const GoogleIcon: React.FC<IconProps> = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path></svg>
);
export const DribbbleIcon: React.FC<IconProps> = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"></path></svg>
);
export const LinkedInIcon: React.FC<IconProps> = (props) => (
    <svg {...props} fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
);
export const SlackIcon: React.FC<IconProps> = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="none"><path d="M5.042 15.165a2.528 2.528 0 01-2.527-2.527V6.835a2.528 2.528 0 012.527-2.527h5.803a2.528 2.528 0 012.527 2.527v2.528h-2.527V6.835H5.042v5.803h5.803v2.527H5.042z" fill="#36C5F0"></path><path d="M8.834 5.042a2.528 2.528 0 012.528-2.527h5.803a2.528 2.528 0 012.527 2.527v5.803a2.528 2.528 0 01-2.527 2.527h-2.528v2.527h2.528a2.528 2.528 0 012.527 2.527v-5.803h2.527V8.834a2.528 2.528 0 01-2.527-2.527h-5.803a2.528 2.528 0 01-2.528 2.527v2.528h2.528V8.834h-2.528V5.042z" fill="#2EB67D"></path><path d="M18.958 8.834a2.528 2.528 0 012.527 2.528v5.803a2.528 2.528 0 01-2.527 2.527h-5.803a2.528 2.528 0 01-2.527-2.527V17.17h2.527v2.527h5.803v-5.803h-5.803V8.834h5.803z" fill="#ECB22E"></path><path d="M15.165 18.958a2.528 2.528 0 01-2.527 2.527H6.835a2.528 2.528 0 01-2.527-2.527v-5.803a2.528 2.528 0 012.527-2.527h2.528V8.102H6.835a2.528 2.528 0 01-2.527-2.527v5.803H1.78v2.528a2.528 2.528 0 012.527 2.527h5.803a2.528 2.528 0 012.528-2.527v-2.528H9.362v2.528h5.803z" fill="#E01E5A"></path></svg>
);
export const YouTubeIcon: React.FC<IconProps> = (props) => (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg>
);
export const InstagramGradientIcon: React.FC<IconProps> = (props) => (
    <svg {...props} viewBox="0 0 24 24"><defs><radialGradient id="ig-grad" cx="0.3" cy="1" r="1"><stop offset="0" stopColor="#FFDC80"></stop><stop offset="0.25" stopColor="#FCAF45"></stop><stop offset="0.5" stopColor="#F77737"></stop><stop offset="0.75" stopColor="#F56040"></stop><stop offset="1" stopColor="#FD1D1D"></stop></radialGradient></defs><path fill="url(#ig-grad)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.585-.012-4.85-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.85s.012-3.584.07-4.85c.148-3.227 1.66-4.771 4.919-4.919C8.415 2.175 8.796 2.163 12 2.163zm0 1.802c-3.116 0-3.483.01-4.702.066-2.825.129-4.225 1.522-4.354 4.353-.055 1.22-.066 1.586-.066 4.702s.01 3.482.066 4.702c.129 2.831 1.529 4.225 4.354 4.353 1.218.056 1.586.066 4.702.066s3.483-.01 4.702-.066c2.825-.129 4.225-1.522 4.354-4.353.055-1.22.066-1.586.066-4.702s-.01-3.482-.066-4.702c-.129-2.83-1.529-4.225-4.354-4.353-1.218-.056-1.586-.066-4.702-.066z"></path><path fill="url(#ig-grad)" d="M12 6.865A5.135 5.135 0 1017.135 12 5.135 5.135 0 0012 6.865zm0 8.47A3.335 3.335 0 1115.335 12 3.335 3.335 0 0112 15.335z"></path><path fill="url(#ig-grad)" d="M16.949 6.865a1.2 1.2 0 101.2 1.2 1.2 1.2 0 00-1.2-1.2z"></path></svg>
);
export const AnalyseInfrastructureIllustration: React.FC<IconProps> = (props) => (
  <svg viewBox="0 0 256 195" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g filter="url(#filter0_f_1_2)">
        <path d="M228.75 84.453C235.845 80.99 233.15 69.821 224.954 69.06C200.72 66.822 201.761 40.89 177.34 39.814C153.284 38.752 144.17 19.336 120.457 23.361C96.284 27.461 83.18 51.139 60.184 55.485C37.525 59.765 24.343 83.504 38.077 101.99C51.564 120.147 80.729 119.791 97.476 135.039C113.91 150.001 114.28 177.962 138.653 177.319C163.386 176.666 172.039 152.127 195.123 147.168C217.842 142.292 221.782 87.842 228.75 84.453Z" fill="#2E4B8B" fillOpacity="0.3"></path>
    </g>
    <path d="M168.125 106.885C168.125 107.502 168.03 108.113 167.844 108.694C166.757 112.015 163.856 114.417 160.407 114.417C159.957 114.417 159.513 114.359 159.088 114.253L157.062 113.784L156.406 115.776C155.158 119.992 151.053 122.955 146.467 122.955C146.467 122.955 146.467 122.955 146.466 122.955C141.88 122.955 137.776 119.992 136.527 115.776L135.871 113.784L133.845 114.253C133.42 114.359 132.976 114.417 132.526 114.417C129.077 114.417 126.176 112.015 125.089 108.694C124.903 108.113 124.808 107.502 124.808 106.885V91.636C124.808 90.093 126.082 88.818 127.625 88.818H165.308C166.851 88.818 168.125 90.093 168.125 91.636V106.885Z" fill="#75C378"></path>
    <path d="M127.625 90.227H165.308C165.952 90.227 166.47 90.745 166.47 91.389V106.638C166.47 107.02 166.408 107.394 166.29 107.747C165.578 109.916 163.666 111.517 161.272 111.517C161.028 111.517 160.79 111.488 160.558 111.432L158.532 110.963L157.876 112.955C156.96 115.792 154.264 117.75 151.198 117.75C148.132 117.75 145.436 115.792 144.52 112.955L143.864 110.963L141.838 111.432C141.606 111.488 141.368 111.517 141.124 111.517C138.73 111.517 136.818 109.916 136.106 107.747C135.988 107.394 135.926 107.02 135.926 106.638V91.389C135.926 90.745 136.444 90.227 137.087 90.227H127.625" fill="#4CAF50"></path>
    <path d="M141.528 97.424H151.405V103.54H141.528V97.424Z" fill="#75C378"></path>
    <path d="M143.208 99.104H149.725V101.86H143.208V99.104Z" fill="white"></path>
    <path d="M140.778 123.363H152.155C154.606 123.363 156.592 121.376 156.592 118.926V117.585C156.592 115.134 154.606 113.148 152.155 113.148H140.778C138.327 113.148 136.341 115.134 136.341 117.585V118.926C136.341 121.376 138.327 123.363 140.778 123.363Z" fill="#009A44"></path>
    <g filter="url(#filter1_f_1_2)">
        <path d="M109.61 58.749C111.531 57.06 111.458 54.12 109.471 52.55C104.28 48.49 104.095 40.52 98.814 39.846C93.606 39.181 89.261 32.748 83.58 34.02C77.79 35.313 75.297 41.56 71.05 44.757C66.862 47.913 60.108 47.818 57.062 52.84C54.053 57.79 58.553 63.957 63.834 65.418C69.022 66.853 74.965 64.08 78.932 60.207C82.887 56.344 88.083 55.454 92.515 57.48C96.938 59.501 98.868 64.67 103.493 66.368C108.156 68.08 107.674 60.453 109.61 58.749Z" fill="#1A77E5"></path>
    </g>
    <path d="M136.721 123.363H156.211C158.423 123.363 160.22 121.566 160.22 119.354V118.502C160.22 116.29 158.423 114.493 156.211 114.493H136.721C134.509 114.493 132.712 116.29 132.712 118.502V119.354C132.712 121.566 134.509 123.363 136.721 123.363Z" fill="#00C054"></path>
    <path d="M137.643 119.982C137.288 119.982 137.001 119.695 137.001 119.34C137.001 118.985 137.288 118.698 137.643 118.698H155.289C155.644 118.698 155.931 118.985 155.931 119.34C155.931 119.695 155.644 119.982 155.289 119.982H137.643Z" fill="#009A44"></path>
    <path d="M140.778 117.75H143.601L143.084 118.698H141.296L140.778 117.75Z" fill="#4CAF50"></path>
    <path d="M149.32 117.75H152.143L151.626 118.698H149.838L149.32 117.75Z" fill="#4CAF50"></path>
    <path d="M145.049 117.75H147.872L147.355 118.698H145.567L145.049 117.75Z" fill="#4CAF50"></path>
    <path d="M157.06 113.78L156.4 115.77C155.15 119.99 151.05 122.95 146.46 122.95C141.87 122.95 137.77 119.99 136.52 115.77L135.86 113.78L133.84 114.25C133.41 114.36 132.97 114.42 132.52 114.42C129.07 114.42 126.17 112.01 125.08 108.69C124.89 108.11 124.8 107.5 124.8 106.88V91.63C124.8 90.09 126.08 88.82 127.62 88.82H165.3C166.85 88.82 168.12 90.09 168.12 91.63V106.88C168.12 107.5 168.03 108.11 167.84 108.69C166.75 112.01 163.85 114.42 160.4 114.42C159.95 114.42 159.51 114.36 159.08 114.25L157.06 113.78Z" stroke="#252F3F" strokeWidth="1.5"></path>
    <path d="M141.528 97.424H151.405V103.54H141.528V97.424Z" stroke="#252F3F" strokeWidth="1.5"></path>
    <path d="M143.208 99.104H149.725V101.86H143.208V99.104Z" stroke="#252F3F" strokeWidth="1.5"></path>
    <path d="M136.721 123.363H156.211C158.423 123.363 160.22 121.566 160.22 119.354V118.502C160.22 116.29 158.423 114.493 156.211 114.493H136.721C134.509 114.493 132.712 116.29 132.712 118.502V119.354C132.712 121.566 134.509 123.363 136.721 123.363Z" stroke="#252F3F" strokeWidth="1.5"></path>
    <path d="M137.643 119.982C137.288 119.982 137.001 119.695 137.001 119.34C137.001 118.985 137.288 118.698 137.643 118.698H155.289C155.644 118.698 155.931 118.985 155.931 119.34C155.931 119.695 155.644 119.982 155.289 119.982H137.643Z" stroke="#252F3F" strokeWidth="1.5"></path>
    <path d="M124.965 99.431L125.041 98.665C125.13 97.747 125.961 97.042 126.89 97.042H128.529C129.458 97.042 130.289 97.747 130.378 98.665L131.026 105.334L127.995 106.311L124.965 99.431Z" fill="#0277BD"></path>
    <path d="M125.041 98.665C125.13 97.747 125.961 97.042 126.89 97.042H128.529C129.458 97.042 130.289 97.747 130.378 98.665L131.026 105.334" stroke="#252F3F" strokeWidth="1.5" strokeLinecap="round"></path>
    <path d="M116.899 90.963C116.899 92.205 115.908 93.197 114.666 93.197H106.671C105.429 93.197 104.437 92.205 104.437 90.963V86.071C104.437 84.829 105.429 83.837 106.671 83.837H114.666C115.908 83.837 116.899 84.829 116.899 86.071V90.963Z" fill="#75C378"></path>
    <path d="M106.671 85.247H114.666C115.125 85.247 115.503 85.625 115.503 86.084V90.976C115.503 91.435 115.125 91.813 114.666 91.813H106.671C106.212 91.813 105.834 91.435 105.834 90.976V86.084C105.834 85.625 106.212 85.247 106.671 85.247Z" fill="#4CAF50"></path>
    <path d="M107.567 86.588L109.356 88.376L112.934 84.799" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M107.567 90.005L109.356 91.794L112.934 88.216" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M116.899 90.963C116.899 92.205 115.908 93.197 114.666 93.197H106.671C105.429 93.197 104.437 92.205 104.437 90.963V86.071C104.437 84.829 105.429 83.837 106.671 83.837H114.666C115.908 83.837 116.899 84.829 116.899 86.071V90.963Z" stroke="#252F3F" strokeWidth="1.5"></path>
    <path d="M107.567 86.588L109.356 88.376L112.934 84.799" stroke="#252F3F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M107.567 90.005L109.356 91.794L112.934 88.216" stroke="#252F3F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M135.599 108.665C136.01 113.149 140.753 116.58 145.811 116.58C150.869 116.58 155.612 113.149 156.023 108.665L160.838 107.411C164.838 106.262 165.659 100.916 162.246 98.435L148.983 88.821L142.631 90.465L139.73 91.464L135.599 108.665Z" fill="#A5D6A7"></path>
    <path d="M129.539 105.867C129.95 110.351 134.693 113.782 139.751 113.782C144.809 113.782 149.552 110.351 149.963 105.867L154.778 104.613C158.778 103.464 159.599 98.118 156.186 95.637L142.923 86.023L136.571 87.667L133.67 88.666L129.539 105.867Z" fill="#C5E1A5"></path>
    <path d="M131.758 111.417C130.638 111.649 130.342 113.065 131.258 113.731L134.208 115.897C135.125 116.564 136.408 116.106 136.721 114.991L139.068 106.911C139.381 105.797 138.568 104.706 137.458 104.706C137.458 104.706 133.208 110.917 131.758 111.417Z" fill="#A5D6A7"></path>
    <path d="M128.093 109.124L129.833 116.891C130.222 118.423 132.222 118.91 133.473 117.849L135.617 116.036C136.868 114.975 136.65 113.111 135.257 112.522L128.093 109.124Z" fill="#A5D6A7"></path>
    <path d="M152.378 111.417C153.498 111.649 153.794 113.065 152.878 113.731L149.928 115.897C149.011 116.564 147.728 116.106 147.415 114.991L145.068 106.911C144.755 105.797 145.568 104.706 146.678 104.706C146.678 104.706 150.928 110.917 152.378 111.417Z" fill="#A5D6A7" transform="scale(-1, 1) translate(-298.1, 0)"></path>
    <path d="M156.041 109.124L154.301 116.891C153.912 118.423 151.912 118.91 150.661 117.849L148.517 116.036C147.266 114.975 147.484 113.111 148.877 112.522L156.041 109.124Z" fill="#A5D6A7" transform="scale(-1, 1) translate(-302.5, 0)"></path>
    <path d="M136.425 106.273L135.6 108.66C136.01 113.15 140.75 116.58 145.81 116.58C150.87 116.58 155.61 113.15 156.02 108.66L160.84 107.41C164.84 106.26 165.66 100.91 162.25 98.43L148.98 88.82L142.63 90.46L136.425 106.273Z" stroke="#252F3F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M139.734 91.464L136.571 87.667L129.539 105.867C129.95 110.351 134.693 113.782 139.751 113.782C144.809 113.782 149.552 110.351 149.963 105.867L154.778 104.613C158.778 103.464 159.599 98.118 156.186 95.637L142.923 86.023L139.734 91.464Z" stroke="#252F3F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M159.204 88.63L167.319 94.614C168.127 95.207 167.935 96.422 166.974 96.721L156.126 100.284L159.204 88.63Z" fill="#424242"></path>
    <path d="M167.319 94.614L166.974 96.721L156.126 100.284" stroke="#252F3F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
    <path d="M165.239 68.614C172.946 68.614 179.227 62.333 179.227 54.626C179.227 46.919 172.946 40.638 165.239 40.638C157.532 40.638 151.251 46.919 151.251 54.626C151.251 62.333 157.532 68.614 165.239 68.614Z" fill="#1E88E5"></path>
    <path d="M165.239 42.483C172.012 42.483 177.483 47.954 177.483 54.727C177.483 61.501 172.012 66.972 165.239 66.972C158.466 66.972 153.001 61.501 153.001 54.727C153.001 47.954 158.466 42.483 165.239 42.483Z" fill="#42A5F5"></path>
    <path d="M165.239 68.614C172.946 68.614 179.227 62.333 179.227 54.626C179.227 46.919 172.946 40.638 165.239 40.638C157.532 40.638 151.251 46.919 151.251 54.626C151.251 62.333 157.532 68.614 165.239 68.614Z" stroke="#252F3F" strokeWidth="1.5"></path>
    <path d="M163.666 48.651C161.751 48.651 160.199 50.203 160.199 52.118C160.199 54.811 162.433 57.045 165.126 57.045C166.074 57.045 166.926 56.745 167.626 56.245C168.076 55.945 168.182 55.333 167.882 54.883L164.718 49.79C164.418 49.34 163.806 49.234 163.356 49.534C163.106 49.69 162.824 49.79 162.518 49.79C162.518 49.79 163.666 48.651 163.666 48.651Z" fill="#1976D2"></path>
    <path d="M163.666 48.651C161.751 48.651 160.199 50.203 160.199 52.118C160.199 54.811 162.433 57.045 165.126 57.045C166.074 57.045 166.926 56.745 167.626 56.245C168.076 55.945 168.182 55.333 167.882 54.883L164.718 49.79C164.418 49.34 163.806 49.234 163.356 49.534C163.106 49.69 12.824 49.79 162.518 49.79" stroke="#252F3F" strokeWidth="1.5" strokeLinecap="round"></path>
    <defs>
        <filter id="filter0_f_1_2" x="0.108" y="-0.187" width="258.851" height="201.25" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend>
            <feGaussianBlur stdDeviation="12" result="effect1_foregroundBlur_1_2"></feGaussianBlur>
        </filter>
        <filter id="filter1_f_1_2" x="44.053" y="22.127" width="79.996" height="57.94" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"></feBlend>
            <feGaussianBlur stdDeviation="6.5" result="effect1_foregroundBlur_1_2"></feGaussianBlur>
        </filter>
    </defs>
</svg>
);
