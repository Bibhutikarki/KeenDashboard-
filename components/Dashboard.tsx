import React, { useState } from 'react';
import DonutChart from './DonutChart';
import { 
    CalendarDaysIcon, PlusIcon, EllipsisHorizontalIcon, ArrowUpIcon, ArrowDownIcon,
    ComputerDesktopIcon, CurrencyBitcoinIcon, HandThumbUpIcon, DevicePhoneMobileIcon, PaperAirplaneIcon, ArrowRightIcon,
    StarIcon, InstagramIcon, GoogleIcon,
    DribbbleIcon, LinkedInIcon, SlackIcon, YouTubeIcon, InstagramGradientIcon, AnalyseInfrastructureIllustration
} from './Icons';
import { 
    ResponsiveContainer, 
    XAxis, 
    YAxis, 
    Tooltip, 
    AreaChart,
    Area,
    CartesianGrid,
    LineChart,
    Line,
    ScatterChart,
    Scatter,
    ZAxis,
    Cell
} from 'recharts';

type CountryData = {
    name: string;
    code: string;
    source: string;
    visits: string;
    trend: number;
    status: 'up' | 'down';
};

const Dashboard: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(null);

  const handleCountryClick = (country: CountryData) => {
    setSelectedCountry(country);
  };

  const handleCloseModal = () => {
    setSelectedCountry(null);
  };

  return (
    <div className="p-4 lg:p-8 space-y-6 bg-keen-light-gray dark:bg-gray-900">
      <DashboardHeader />
      
      <div className="flex flex-col gap-6">
        {/* Top Row */}
        <div className="flex flex-col xl:flex-row gap-6">
          <div className="w-full xl:w-1/2 flex">
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 grid-rows-2 gap-6">
              <ActiveProjectsCard />
              <ProjectEarningsCard />
              <ExternalLinksCard />
              <HighlightsCard />
            </div>
          </div>
          <div className="w-full xl:w-1/2 flex">
            <AuthorsAchievementsCard />
          </div>
        </div>
        
        {/* Middle Row */}
        <div className="flex flex-col xl:flex-row gap-6">
          <div className="w-full xl:w-1/2 flex">
            <PerformanceOverviewCard />
          </div>
          <div className="w-full xl:w-1/2 flex">
            <PerformanceChartCard />
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col xl:flex-row gap-6">
            <div className="w-full xl:w-4/12 flex">
                <VisitsByCountryCard onCountryClick={handleCountryClick} />
            </div>
            <div className="w-full xl:w-4/12 flex">
                <VisitsBySocialNetworksCard />
            </div>
            <div className="w-full xl:w-4/12 flex">
                <AnalyseInfrastructureCard />
            </div>
        </div>
        
        {/* New Row */}
        <div className="flex flex-col xl:flex-row gap-6">
            <div className="w-full xl:w-4/12 flex">
                <AgentEarningsCard />
            </div>
            <div className="w-full xl:w-8/12 flex">
                <ProjectsStatsCard />
            </div>
        </div>
      </div>
      {selectedCountry && (
        <CountryDetailsModal country={selectedCountry} onClose={handleCloseModal} />
      )}
    </div>
  );
};

const Card: React.FC<{ children: React.ReactNode; className?: string; style?: React.CSSProperties }> = ({ children, className, style }) => (
    <div className={`bg-white dark:bg-keen-dark-blue rounded-xl shadow-sm transition-transform duration-300 ease-in-out hover:-translate-y-1 h-full flex flex-col w-full ${className}`} style={style}>
        {children}
    </div>
);

const DashboardHeader: React.FC = () => (
    <div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <h1 className="text-2xl font-bold text-keen-text-primary dark:text-white">Default</h1>
                <p className="text-sm text-keen-text-secondary">Home - Dashboards</p>
            </div>
            <div className="flex items-center gap-2">
                <div className="relative">
                    <select className="appearance-none bg-white dark:bg-keen-dark-blue border border-gray-300 dark:border-gray-600 rounded-md pl-4 pr-10 py-2 text-sm font-medium text-keen-text-tertiary focus:outline-none focus:ring-2 focus:ring-keen-primary">
                        <option>Select Campaign</option>
                        <option>Campaign A</option>
                        <option>Campaign B</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                </div>
                <button className="bg-keen-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-600">
                    Create Report
                </button>
                <button className="bg-keen-success text-white p-2.5 rounded-md hover:bg-green-600">
                    <PlusIcon className="h-5 w-5" />
                </button>
            </div>
        </div>
    </div>
);

const topoPattern = "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3e%3cpath d='M-10,10 C40,60 50,20 110,80' stroke='rgba(255,255,255,0.1)' stroke-width='2' fill='none'/%3e%3cpath d='M-10,50 C40,100 50,60 110,120' stroke='rgba(255,255,255,0.1)' stroke-width='2' fill='none'/%3e%3cpath d='M-10,90 C40,140 50,100 110,160' stroke='rgba(255,255,255,0.1)' stroke-width='2' fill='none'/%3e%3cpath d='M-10,-30 C40,20 50,-20 110,40' stroke='rgba(255,255,255,0.1)' stroke-width='2' fill='none'/%3e%3c/svg%3e\")";

const ActiveProjectsCard: React.FC = () => (
    <Card className="bg-blue-400 text-white p-6 justify-between" style={{ backgroundImage: topoPattern, backgroundSize: 'cover' }}>
        <div>
            <h2 className="text-5xl font-bold">69</h2>
            <p className="mt-1 font-medium">Active Projects in April</p>
        </div>
        <div className="mt-8">
            <div className="flex justify-between text-sm mb-1">
                <span>43 Pending</span>
                <span>72%</span>
            </div>
            <div className="w-full rounded-full h-2.5" style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)' }}>
                <div className="bg- rounded-full h-2.5" style={{ width: '72%' }}></div>
            </div>
        </div>
    </Card>
);

const ExternalLinksCard: React.FC = () => {
    const links = [
        { text: 'Avg. Client Rating', href: '#', Icon: StarIcon },
        { text: 'Instagram Followers', href: '#', Icon: InstagramIcon },
        { text: 'Google Ads CPC', href: '#', Icon: GoogleIcon },
    ];
    return (
        <Card className="p-6 justify-center">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-keen-text-primary dark:text-white">External Links</h3>
                <button className="text-keen-text-secondary hover:text-keen-primary"><EllipsisHorizontalIcon className="h-5 w-5"/></button>
            </div>
            <div className="space-y-3">
                {links.map(({ text, href, Icon }, index) => (
                    <div key={index}>
                        <a href={href} className="flex justify-between items-center group">
                            <span className="text-sm font-medium text-blue-500 group-hover:text-blue-600">{text}</span>
                            <Icon className="h-5 w-5 text-gray-400 group-hover:text-blue-500" />
                        </a>
                        {index < links.length - 1 && <div className="border-b border-dashed border-gray-200 dark:border-gray-700 pt-3"></div>}
                    </div>
                ))}
            </div>
        </Card>
    );
};

const ProjectEarningsCard: React.FC = () => (
    <Card className="p-6 justify-center">
        <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-keen-text-primary dark:text-gray-100">$69,700</h1>
            <div className="flex items-center text-xs font-semibold bg-keen-success-light text-keen-success px-2 py-1 rounded">
                <ArrowUpIcon className="w-3 h-3"/>
                <span className="ml-1">2.2%</span>
            </div>
        </div>
        <p className="text-keen-text-secondary text-sm">Projects Earnings in April</p>
        <div className="flex items-center mt-4">
            <div className="w-1/2">
                <DonutChart />
            </div>
            <div className="w-1/2 space-y-2 text-sm">
                <div className="flex justify-between items-center">
                    <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>Leaf CRM</span>
                    <span className="font-semibold text-keen-text-tertiary dark:text-gray-300">$7,660</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>Mivy App</span>
                    <span className="font-semibold text-keen-text-tertiary dark:text-gray-300">$2,820</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-gray-400 mr-2"></span>Others</span>
                    <span className="font-semibold text-keen-text-tertiary dark:text-gray-300">$45,257</span>
                </div>
            </div>
        </div>
    </Card>
);

const HighlightsCard: React.FC = () => {
    const highlights = [
        { label: 'Avg. Client Rating', value: '7.8/10', trend: 'up' },
        { label: 'Avg. Quotes', value: '730', trend: 'down' },
        { label: 'Avg. Agent Earnings', value: '$2,309', trend: 'up' },
    ];
    return (
        <Card className="p-6 justify-center">
            <h3 className="font-semibold text-keen-text-primary dark:text-white">Highlights</h3>
            <div className="mt-4 space-y-4">
                {highlights.map((item, index) => (
                    <React.Fragment key={item.label}>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-keen-text-tertiary">{item.label}</span>
                            <div className="flex items-center gap-2">
                                {item.trend === 'up' ? <ArrowUpIcon className="h-4 w-4 text-keen-success"/> : <ArrowDownIcon className="h-4 w-4 text-red-500"/>}
                                <span className="font-semibold text-keen-text-primary dark:text-gray-200">{item.value}</span>
                            </div>
                        </div>
                        {index < highlights.length - 1 && <hr className="dark:border-gray-700"/>}
                    </React.Fragment>
                ))}
            </div>
        </Card>
    );
};

const authorsData = [
    { name: 'Guy Hawkins', country: 'Haiti', avatar: 'https://i.pravatar.cc/150?img=1', conv: '78.34%', trend: 'up', data: [5, 8, 6, 10, 7, 9, 8] },
    { name: 'Jane Cooper', country: 'Monaco', avatar: 'https://i.pravatar.cc/150?img=2', conv: '63.83%', trend: 'down', data: [10, 7, 9, 6, 8, 5, 7] },
    { name: 'Jacob Jones', country: 'Poland', avatar: 'https://i.pravatar.cc/150?img=3', conv: '92.56%', trend: 'up', data: [6, 9, 7, 10, 8, 11, 9] },
    { name: 'Cody Fisher', country: 'Mexico', avatar: 'https://i.pravatar.cc/150?img=4', conv: '63.08%', trend: 'up', data: [5, 7, 6, 8, 7, 9, 8] },
];

const tabs = [
    { name: 'SaaS', icon: <ComputerDesktopIcon className="h-5 w-5" /> },
    { name: 'Crypto', icon: <CurrencyBitcoinIcon className="h-5 w-5" /> },
    { name: 'Social', icon: <HandThumbUpIcon className="h-5 w-5" /> },
    { name: 'Mobile', icon: <DevicePhoneMobileIcon className="h-5 w-5" /> },
    { name: 'Others', icon: <PaperAirplaneIcon className="h-5 w-5" /> },
];

const CustomSparklineTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-keen-text-primary dark:bg-gray-900 text-white px-2 py-1 rounded shadow-lg text-xs">
                <p className="font-bold">{payload[0].value}</p>
            </div>
        );
    }
    return null;
};

const SparkLineChart = ({ data, color }: { data: number[], color: string }) => {
    const chartData = data.map((value, index) => ({ name: index, value }));
    return (
        <ResponsiveContainer width="100%" height={30}>
            <LineChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                <Tooltip 
                    content={<CustomSparklineTooltip />} 
                    cursor={{ stroke: '#A1A5B7', strokeDasharray: '3 3' }}
                />
                <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke={color} 
                    strokeWidth={2} 
                    dot={false} 
                    activeDot={{ r: 4, strokeWidth: 2 }} 
                />
            </LineChart>
        </ResponsiveContainer>
    );
};

const AuthorsAchievementsCard: React.FC = () => {
    const [activeTab, setActiveTab] = useState('SaaS');
    return (
        <Card className="p-6">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-semibold text-keen-text-primary dark:text-white">Authors Achievements</h3>
                    <p className="text-sm text-keen-text-secondary">Avg. 69.34% Conv. Rate</p>
                </div>
                 <button className="text-keen-text-secondary hover:text-keen-primary">
                    <EllipsisHorizontalIcon className="h-5 w-5"/>
                </button>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-between items-center border-b dark:border-gray-700 mt-4 gap-x-2 gap-y-2">
                {tabs.map(tab => (
                    <button 
                        key={tab.name} 
                        onClick={() => setActiveTab(tab.name)}
                        className={`flex-1 flex flex-col items-center gap-2 p-3 text-sm font-medium border-b-2 transition-colors ${
                            activeTab === tab.name 
                            ? 'text-keen-primary border-keen-primary' 
                            : 'text-keen-text-secondary border-transparent hover:text-keen-primary'
                        }`}
                    >
                        {tab.icon}
                        <span>{tab.name}</span>
                    </button>
                ))}
            </div>
            <div className="mt-4 space-y-2 flex-grow">
                <div className="grid grid-cols-12 gap-2 text-xs font-bold text-keen-text-secondary uppercase px-2">
                    <div className="col-span-6 lg:col-span-4">Author</div>
                    <div className="col-span-2 text-center hidden lg:block">Conv.</div>
                    <div className="col-span-4 text-center">Chart</div>
                    <div className="col-span-2 text-right">View</div>
                </div>
                {authorsData.map(author => (
                    <div key={author.name} className="grid grid-cols-12 gap-2 items-center hover:bg-keen-light-gray dark:hover:bg-keen-dark-blue-tertiary rounded-md p-2">
                        <div className="col-span-6 lg:col-span-4 flex items-center gap-3">
                            <img src={author.avatar} alt={author.name} className="w-10 h-10 rounded-full" />
                            <div>
                                <p className="font-semibold text-keen-text-primary dark:text-white text-sm">{author.name}</p>
                                <p className="text-xs text-keen-text-secondary">{author.country}</p>
                            </div>
                        </div>
                        <div className="col-span-2 text-center text-sm font-medium text-keen-text-tertiary hidden lg:block">{author.conv}</div>
                        <div className="col-span-4">
                             <SparkLineChart data={author.data} color={author.trend === 'up' ? '#50CD89' : '#F1416C'} />
                        </div>
                        <div className="col-span-2 flex justify-end">
                            <button className="p-2 bg-gray-200 dark:bg-gray-600 text-keen-text-secondary rounded-md hover:bg-gray-300">
                                <ArrowRightIcon className="h-4 w-4"/>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};

const CustomChartTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-gray-800 dark:bg-keen-dark-blue-tertiary text-white p-3 rounded-lg shadow-lg text-sm border border-gray-700 dark:border-gray-600">
                {label && <p className="font-bold mb-2 text-gray-300 dark:text-gray-400">{label}</p>}
                <div className="space-y-1">
                    {payload.map((pld, index) => (
                        <div key={index} className="flex items-center justify-between">
                            <div className="flex items-center">
                                <span className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: pld.color }}></span>
                                <span className="text-gray-400 dark:text-gray-300">{pld.name}:</span>
                            </div>
                            <span className="font-semibold ml-4">{pld.value.toLocaleString()}</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    return null;
};

const scatterData = [
  { name: 'Social Campaigns', x: 120, y: 300, z: 200, fill: '#3E97FF' },
  { name: 'Email Newsletter', x: 250, y: 350, z: 150, fill: '#50CD89' },
  { name: 'TV Campaign', x: 520, y: 480, z: 130, fill: '#8950FC' },
  { name: 'Google Ads', x: 480, y: 220, z: 100, fill: '#F1416C' },
  { name: 'Courses', x: 380, y: 450, z: 120, fill: '#FFB822' },
  { name: 'Radio', x: 600, y: 250, z: 80, fill: '#00C4FF' },
];

const legendItems = [
    { name: 'Social Campaigns', color: '#3E97FF' },
    { name: 'Email Newsletter', color: '#50CD89' },
    { name: 'TV Campaign', color: '#8950FC' },
    { name: 'Google Ads', color: '#F1416C' },
    { name: 'Courses', color: '#FFB822' },
    { name: 'Radio', color: '#00C4FF' },
];

const CustomScatterTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="bg-gray-800 dark:bg-keen-dark-blue-tertiary text-white p-3 rounded-lg shadow-lg text-sm border border-gray-700 dark:border-gray-600">
                <p className="font-bold mb-2 text-lg" style={{color: data.fill}}>{data.name}</p>
                <div className="space-y-1">
                    <div className="flex items-center justify-between">
                        <span className="text-gray-400 dark:text-gray-300">{payload[0].name} (cost):</span>
                        <span className="font-semibold ml-4">{payload[0].value}</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-gray-400 dark:text-gray-300">{payload[1].name} (users):</span>
                        <span className="font-semibold ml-4">{payload[1].value}</span>
                    </div>
                     <div className="flex items-center justify-between">
                        <span className="text-gray-400 dark:text-gray-300">{payload[2].name} (interactions):</span>
                        <span className="font-semibold ml-4">{payload[2].value}</span>
                    </div>
                </div>
            </div>
        );
    }
    return null;
};

const PerformanceOverviewCard: React.FC = () => {
    const [timeframe, setTimeframe] = useState('Week');

    return (
        <Card className="flex flex-col">
            <div className="p-6 pb-2">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-lg font-semibold text-keen-text-primary dark:text-gray-100">Performance Overview</h2>
                        <p className="text-sm text-keen-text-secondary dark:text-gray-400">Users from all channels</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={() => setTimeframe('Month')} className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-colors duration-200 ${timeframe === 'Month' ? 'bg-keen-light-gray text-keen-primary dark:bg-keen-dark-blue-tertiary' : 'text-keen-text-secondary hover:bg-keen-light-gray dark:hover:bg-keen-dark-blue-tertiary'}`}>Month</button>
                        <button onClick={() => setTimeframe('Week')} className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-colors duration-200 ${timeframe === 'Week' ? 'bg-keen-light-gray text-keen-primary dark:bg-keen-dark-blue-tertiary' : 'text-keen-text-secondary hover:bg-keen-light-gray dark:hover:bg-keen-dark-blue-tertiary'}`}>Week</button>
                    </div>
                </div>
            </div>
            
            <div className="px-6 pt-4">
                 <div className="flex items-center gap-2">
                    <span className="text-gray-400 dark:text-gray-500 text-3xl font-light">$</span>
                    <h1 className="text-5xl font-bold text-keen-text-primary dark:text-gray-100">8,550</h1>
                    <div className="flex items-center text-xs font-semibold bg-keen-success-light text-keen-success px-2 py-1 rounded self-center">
                        <ArrowUpIcon className="w-3 h-3"/>
                        <span className="ml-1">2.2%</span>
                    </div>
                </div>
                <p className="text-keen-text-secondary dark:text-gray-400 text-sm mt-1">Average cost per interaction</p>
            </div>

            <div className="flex-grow mt-2 min-h-[350px]">
                 <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart
                        margin={{ top: 20, right: 30, bottom: 20, left: 10 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0E0E0" className="dark:stroke-gray-700"/>
                        <XAxis 
                            type="number" 
                            dataKey="x" 
                            name="Cost" 
                            domain={[0, 700]} 
                            ticks={[0, 100, 200, 300, 400, 500, 600, 700]}
                            tickLine={false}
                            axisLine={false}
                            tick={{ fill: '#A1A5B7', fontSize: 12 }}
                        />
                        <YAxis 
                            type="number" 
                            dataKey="y" 
                            name="Users" 
                            domain={[0, 700]}
                            ticks={[0, 100, 200, 300, 400, 500, 600, 700]}
                            tickLine={false}
                            axisLine={false}
                            tick={{ fill: '#A1A5B7', fontSize: 12 }}
                        />
                        <ZAxis type="number" dataKey="z" range={[600, 4000]} name="Interactions" />
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomScatterTooltip />} />
                        <Scatter name="Campaigns" data={scatterData}>
                            {scatterData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} className="transition-opacity duration-300" style={{opacity: 0.9}} />
                            ))}
                        </Scatter>
                    </ScatterChart>
                </ResponsiveContainer>
            </div>

            <div className="p-6 pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2">
                    {legendItems.map((item) => (
                        <div key={item.name} className="flex items-center text-sm">
                            <span className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: item.color }}></span>
                            <span className="text-keen-text-secondary">{item.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </Card>
    );
};

const lineChartData = [
  { name: '', value1: 65, value2: 90 },
  { name: '9 AM', value1: 80, value2: 110 },
  { name: '', value1: 60, value2: 95 },
  { name: '', value1: 45, value2: 90 },
  { name: '12 PM', value1: 45, value2: 80 },
  { name: '', value1: 80, value2: 92 },
  { name: '15 PM', value1: 70, value2: 115 },
  { name: '', value1: 90, value2: 110 },
  { name: '18 PM', value1: 80, value2: 118 },
  { name: '19 PM', value1: 60, value2: 90 },
  { name: '', value1: 50, value2: 85 },
];

const PerformanceChartCard: React.FC = () => {
    return (
        <Card className="p-6 flex flex-col">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-lg font-semibold text-keen-text-primary dark:text-gray-100">Performance</h2>
                    <p className="text-sm text-keen-text-secondary dark:text-gray-400">1,046 Inbound Calls today</p>
                </div>
                <button className="flex items-center bg-keen-light-gray dark:bg-keen-dark-blue-secondary px-3 py-2 rounded-lg text-sm text-keen-text-tertiary dark:text-gray-300">
                    10 Nov 2025
                    <CalendarDaysIcon className="h-5 w-5 ml-2 text-keen-text-secondary" />
                </button>
            </div>
            <div className="-ml-6 mt-6 flex-grow">
                <ResponsiveContainer width="100%" height={260}>
                    <AreaChart
                        data={lineChartData}
                        margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                    >
                        <defs>
                            <linearGradient id="colorValue1" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3E97FF" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#3E97FF" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorValue2" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#50CD89" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#50CD89" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0E0E0" className="dark:stroke-gray-700"/>
                        <XAxis 
                            dataKey="name" 
                            tickLine={false} 
                            axisLine={false}
                            tick={{ fill: '#A1A5B7', fontSize: 12 }}
                            interval={0}
                        />
                        <YAxis 
                            domain={[30, 120]}
                            ticks={[30, 45, 60, 75, 90, 105, 120]}
                            tickLine={false}
                            axisLine={false}
                            tick={{ fill: '#A1A5B7', fontSize: 12 }}
                        />
                        <Tooltip content={<CustomChartTooltip />} cursor={{ stroke: '#A1A5B7', strokeDasharray: '3 3' }} />
                        <Area type="monotone" name="High Priority Calls" dataKey="value2" stroke="#50CD89" strokeWidth={3} fillOpacity={1} fill="url(#colorValue2)" dot={false} />
                        <Area type="monotone" name="Standard Calls" dataKey="value1" stroke="#3E97FF" strokeWidth={3} fillOpacity={1} fill="url(#colorValue1)" dot={false} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

const visitsByCountryData: CountryData[] = [
    { name: 'United States', code: 'us', source: 'Direct link clicks', visits: '9,763', trend: 2.6, status: 'up' },
    { name: 'Brasil', code: 'br', source: 'All Social Channels', visits: '4,062', trend: 0.4, status: 'down' },
    { name: 'Turkey', code: 'tr', source: 'Mailchimp Campaigns', visits: '1,680', trend: 0.2, status: 'up' },
    { name: 'France', code: 'fr', source: 'Impact Radius visits', visits: '849', trend: 4.1, status: 'up' },
    { name: 'India', code: 'in', source: 'Many Sources', visits: '604', trend: 8.3, status: 'down' },
    { name: 'Sweden', code: 'se', source: 'Social Network', visits: '237', trend: 1.9, status: 'up' },
];

const TrendBadge: React.FC<{trend: number, status: 'up' | 'down'}> = ({ trend, status }) => (
    <div className={`flex items-center text-xs font-semibold px-2 py-1 rounded ${status === 'up' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
        {status === 'up' ? <ArrowUpIcon className="w-3 h-3"/> : <ArrowDownIcon className="w-3 h-3"/>}
        <span className="ml-1">{trend}%</span>
    </div>
);

const CountryDetailsModal: React.FC<{ country: CountryData; onClose: () => void }> = ({ country, onClose }) => {
    const handleModalContentClick = (e: React.MouseEvent) => {
        e.stopPropagation();
    };

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-white dark:bg-keen-dark-blue-secondary rounded-xl shadow-2xl w-full max-w-md"
                onClick={handleModalContentClick}
                role="document"
            >
                {/* Header */}
                <div className="flex justify-between items-center p-5 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-lg font-bold text-keen-text-primary dark:text-white flex items-center gap-3">
                         <img src={`https://flagcdn.com/w40/${country.code}.png`} alt={country.name} className="w-8 h-auto rounded-md shadow-sm" />
                        <span>Details for {country.name}</span>
                    </h2>
                    <button 
                        onClick={onClose} 
                        className="text-keen-text-secondary hover:text-keen-primary dark:hover:text-white transition-colors p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                        aria-label="Close modal"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 space-y-4">
                    <div className="flex justify-between items-center bg-keen-light-gray dark:bg-keen-dark-blue-tertiary p-4 rounded-lg">
                        <span className="text-sm font-medium text-keen-text-secondary">Total Visits</span>
                        <span className="text-xl font-bold text-keen-text-primary dark:text-white">{country.visits}</span>
                    </div>
                     <div className="flex justify-between items-center bg-keen-light-gray dark:bg-keen-dark-blue-tertiary p-4 rounded-lg">
                        <span className="text-sm font-medium text-keen-text-secondary">Primary Source</span>
                        <span className="text-base font-medium text-keen-text-tertiary dark:text-gray-300 text-right">{country.source}</span>
                    </div>
                     <div className="flex justify-between items-center bg-keen-light-gray dark:bg-keen-dark-blue-tertiary p-4 rounded-lg">
                        <span className="text-sm font-medium text-keen-text-secondary">Recent Trend</span>
                        <TrendBadge trend={country.trend} status={country.status} />
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 bg-gray-50 dark:bg-keen-dark-blue rounded-b-xl flex justify-end border-t border-gray-200 dark:border-gray-700">
                    <button 
                        onClick={onClose} 
                        className="px-4 py-2 bg-keen-primary text-white text-sm font-semibold rounded-lg hover:bg-blue-600 transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

const VisitsByCountryCard: React.FC<{ onCountryClick: (country: CountryData) => void }> = ({ onCountryClick }) => (
    <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
            <div>
                <h3 className="font-semibold text-keen-text-primary dark:text-white">Visits by Country</h3>
                <p className="text-sm text-keen-text-secondary">20 countries share 97% visits</p>
            </div>
            <button className="px-3 py-1.5 text-xs font-semibold bg-gray-100 dark:bg-keen-dark-blue-tertiary text-keen-text-tertiary rounded-md hover:bg-gray-200 dark:hover:bg-gray-700">
                View All
            </button>
        </div>
        <div className="space-y-4 flex-grow">
            {visitsByCountryData.map(country => (
                <div key={country.code} className="border-b border-dashed border-gray-200 dark:border-gray-700 pb-4 last:border-b-0 last:pb-0">
                    <button
                      onClick={() => onCountryClick(country)}
                      className="flex justify-between items-center w-full text-left rounded-lg hover:bg-gray-50 dark:hover:bg-keen-dark-blue-tertiary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-keen-primary"
                      aria-label={`View details for ${country.name}`}
                    >
                        <div className="flex items-center gap-3">
                            <img src={`https://flagcdn.com/w20/${country.code}.png`} alt={country.name} className="w-5 h-5 rounded-sm" />
                            <div>
                                <p className="font-semibold text-keen-text-primary dark:text-white text-sm">{country.name}</p>
                                <p className="text-xs text-keen-text-secondary">{country.source}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="font-semibold text-keen-text-primary dark:text-gray-200 text-sm">{country.visits}</span>
                            <TrendBadge trend={country.trend} status={country.status as 'up' | 'down'} />
                        </div>
                    </button>
                </div>
            ))}
        </div>
    </Card>
);

const socialNetworksData = [
    { name: 'Dribbble', category: 'Community', visits: '579', trend: 2.6, status: 'up', Icon: DribbbleIcon },
    { name: 'Linked In', category: 'Social Media', visits: '1,088', trend: 0.4, status: 'down', Icon: LinkedInIcon },
    { name: 'Slack', category: 'Messenger', visits: '794', trend: 0.2, status: 'up', Icon: SlackIcon },
    { name: 'YouTube', category: 'Video Channel', visits: '978', trend: 4.1, status: 'up', Icon: YouTubeIcon },
    { name: 'Instagram', category: 'Social Network', visits: '1,458', trend: 8.3, status: 'up', Icon: InstagramGradientIcon },
];

const VisitsBySocialNetworksCard: React.FC = () => (
    <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
            <div>
                <div className="flex items-center gap-3">
                    <h1 className="text-3xl font-bold text-keen-text-primary dark:text-gray-100">5,037</h1>
                    <div className="flex items-center text-xs font-semibold bg-green-100 text-green-600 px-2 py-1 rounded">
                        <ArrowUpIcon className="w-3 h-3"/>
                        <span className="ml-1">2.2%</span>
                    </div>
                </div>
                <p className="text-keen-text-secondary text-sm">Visits by Social Networks</p>
            </div>
            <button className="p-1.5 text-keen-text-secondary hover:bg-gray-100 dark:hover:bg-keen-dark-blue-tertiary rounded-md">
                <EllipsisHorizontalIcon className="h-5 w-5"/>
            </button>
        </div>
        <div className="space-y-4 flex-grow">
            {socialNetworksData.map(network => (
                 <div key={network.name} className="border-b border-dashed border-gray-200 dark:border-gray-700 pb-4 last:border-b-0 last:pb-0">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 flex items-center justify-center rounded-md bg-gray-100 dark:bg-keen-dark-blue-tertiary">
                                <network.Icon className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="font-semibold text-keen-text-primary dark:text-white text-sm">{network.name}</p>
                                <p className="text-xs text-keen-text-secondary">{network.category}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="font-semibold text-keen-text-primary dark:text-gray-200 text-sm">{network.visits}</span>
                            <TrendBadge trend={network.trend} status={network.status as 'up' | 'down'} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </Card>
);

const darkTopoPattern = "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3e%3cpath d='M-10 50 Q 50 20, 100 50 T 210 50' stroke='rgba(255,255,255,0.07)' stroke-width='1.5' fill='none'/%3e%3cpath d='M-10 100 Q 50 130, 100 100 T 210 100' stroke='rgba(255,255,255,0.07)' stroke-width='1.5' fill='none'/%3e%3cpath d='M-10 150 Q 50 120, 100 150 T 210 150' stroke='rgba(255,255,255,0.07)' stroke-width='1.5' fill='none'/%3e%3c/svg%3e\")";

const AnalyseInfrastructureCard: React.FC = () => (
    <Card className="bg-black p-8 text-white relative overflow-hidden" style={{ backgroundImage: darkTopoPattern, backgroundSize: 'cover',backgroundColor:' #202B46' }}>
        <div className=" relative z-10 flex flex-col h-full">
            <h3 className="text-xl font-semibold leading-tight text-white">
                Analyse Your<br/>
                <span className="text-white inline-block border-b-2 border-white pb-1">Infrastructure</span> with Keen
            </h3>
            <div className="flex justify-center">
                <button className="px-4 py-2 bg-gray-500 text-white text-center font-semibold rounded-lg hover:bg-keen-dark-blue-secondary ">
                    Get Started
                </button>
            </div>
            <div className="flex-grow"></div>
            <div className="absolute right-0 bottom-0 w-48 sm:w-64 sm:right-[-2rem] sm:bottom-[-1.5rem] h-auto opacity-90">
                <AnalyseInfrastructureIllustration className="w-full h-full" />
            </div>
        </div>
    </Card>
);

const agentEarningsChartData = [
  { name: '1', uv: 2400 }, { name: '2', uv: 2800 }, { name: '3', uv: 2500 },
  { name: '4', uv: 3100 }, { name: '5', uv: 2900 }, { name: '6', uv: 2600 },
  { name: '7', uv: 3300 }, { name: '8', uv: 3500 }, { name: '9', uv: 3800 },
  { name: '10', uv: 3400 }, { name: '11', uv: 3600 }, { name: '12', uv: 3900 },
  { name: '13', uv: 4100 }, { name: '14', uv: 4000 }, { name: '15', uv: 4200 },
];

const agentEarningsData = [
  { time: '2:30 PM', value: 2756.26, change: -139.34 },
  { time: '3:10 PM', value: 3207.03, change: 576.24 },
  { time: '3:55 PM', value: 3274.94, change: 124.03 },
];

const AgentEarningsCard: React.FC = () => {
  const [activeTimeframe, setActiveTimeframe] = useState('1d');
  const timeframes = ['1d', '5d', '1m', '6m', '1y'];

  return (
    <Card className="p-6">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold text-keen-text-primary dark:text-white">$3,274.94</h2>
            <div className="flex items-center text-xs font-semibold bg-green-100 text-green-600 px-2 py-1 rounded">
              <ArrowUpIcon className="w-3 h-3"/>
              <span className="ml-1">9.2%</span>
            </div>
          </div>
          <p className="text-sm text-keen-text-secondary">Avg. Agent Earnings</p>
        </div>
        <button className="text-keen-text-secondary hover:text-keen-primary"><EllipsisHorizontalIcon className="h-5 w-5"/></button>
      </div>
      
      <div className="mt-4">
        <div className="flex items-center gap-6">
          {timeframes.map(tf => (
            <button 
              key={tf}
              onClick={() => setActiveTimeframe(tf)}
              className={`text-sm font-medium transition-colors ${
                activeTimeframe === tf 
                  ? 'bg-red-500 text-white px-3 py-1 rounded-md' 
                  : 'text-keen-text-secondary hover:text-keen-primary'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
        <div className="mt-2 border-b border-gray-200 dark:border-gray-700"></div>
      </div>

      <div className="h-48 -ml-6 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={agentEarningsChartData} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="agentEarningsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3E97FF" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#3E97FF" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" className="dark:stroke-gray-700"/>
            <XAxis dataKey="name" hide />
            <YAxis hide domain={['dataMin - 500', 'dataMax + 500']}/>
            <Tooltip />
            <Area type="monotone" dataKey="uv" stroke="#3E97FF" strokeWidth={3} fillOpacity={1} fill="url(#agentEarningsGradient)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 space-y-3">
        {agentEarningsData.map((item, index) => (
          <div key={index} className="flex justify-between items-center text-sm">
            <span className="text-keen-text-secondary">{item.time}</span>
            <span className="font-semibold text-keen-text-primary dark:text-white">${item.value.toLocaleString()}</span>
            <span className={`font-semibold ${item.change > 0 ? 'text-green-500' : 'text-red-500'}`}>
              {item.change > 0 ? `+${item.change.toLocaleString()}` : item.change.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};

const projectsStatsData = [
  { name: 'Mivy App', assignee: 'Jane Cooper', budget: '$32,400', progress: 9.2, status: 'In Process', trend: 'up', chartData: [5, 8, 6, 10, 7, 9, 8], icon: 'https://preview.keenthemes.com/keen/demo1/assets/media/stock/600x600/img-45.jpg' },
  { name: 'Avionica', assignee: 'Esther Howard', budget: '$256,910', progress: -0.4, status: 'On Hold', trend: 'down', chartData: [10, 7, 9, 6, 8, 5, 7], icon: 'https://preview.keenthemes.com/keen/demo1/assets/media/stock/600x600/img-46.jpg' },
  { name: 'Charto CRM', assignee: 'Jenny Wilson', budget: '$8,220', progress: 9.2, status: 'In Process', trend: 'up', chartData: [6, 9, 7, 10, 8, 11, 9], icon: 'https://preview.keenthemes.com/keen/demo1/assets/media/stock/600x600/img-47.jpg' },
  { name: 'Tower Hill', assignee: 'Cody Fisher', budget: '$74,000', progress: 9.2, status: 'Completed', trend: 'up', chartData: [5, 7, 6, 8, 7, 9, 8], icon: 'https://preview.keenthemes.com/keen/demo1/assets/media/stock/600x600/img-48.jpg' },
  { name: '9 Degree', assignee: 'Savannah Nguyen', budget: '$183,300', progress: -0.4, status: 'In Process', trend: 'down', chartData: [10, 8, 9, 6, 8, 5, 7], icon: 'https://preview.keenthemes.com/keen/demo1/assets/media/stock/600x600/img-49.jpg' },
];

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const statusStyles: { [key: string]: string } = {
    'In Process': 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400',
    'On Hold': 'bg-yellow-100 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400',
    'Completed': 'bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400',
  };
  return (
    <span className={`px-3 py-1 text-xs font-semibold rounded ${statusStyles[status] || 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  );
};

const ProjectsStatsCard: React.FC = () => {
    return (
        <Card className="p-6">
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h3 className="font-semibold text-keen-text-primary dark:text-white">Projects Stats</h3>
                    <p className="text-sm text-keen-text-secondary">Updated 37 minutes ago</p>
                </div>
                <button className="px-3 py-1.5 text-xs font-semibold bg-gray-100 dark:bg-keen-dark-blue-tertiary text-keen-text-tertiary rounded-md hover:bg-gray-200 dark:hover:bg-gray-700">
                    History
                </button>
            </div>

            <div className="flex-grow overflow-x-auto">
                <div className="min-w-[500px]">
                    {/* Table Header */}
                    <div className="grid grid-cols-10 md:grid-cols-12 gap-4 text-xs font-bold text-keen-text-secondary uppercase px-2 py-3 border-b border-gray-200 dark:border-gray-700">
                        <div className="col-span-4">Item</div>
                        <div className="col-span-2 text-right">Budget</div>
                        <div className="col-span-2 text-right">Progress</div>
                        <div className="col-span-2 text-center">Status</div>
                        <div className="col-span-2 text-right hidden md:block">Chart</div>
                    </div>

                    {/* Table Body */}
                    <div className="space-y-1 mt-1">
                    {projectsStatsData.map(project => (
                        <div key={project.name} className="grid grid-cols-10 md:grid-cols-12 gap-4 items-center hover:bg-keen-light-gray dark:hover:bg-keen-dark-blue-tertiary rounded-md p-2">
                            <div className="col-span-4 flex items-center gap-3">
                                <img src={project.icon} alt={project.name} className="w-12 h-12 rounded-lg object-cover" />
                                <div>
                                    <p className="font-semibold text-keen-text-primary dark:text-white text-sm">{project.name}</p>
                                    <p className="text-xs text-keen-text-secondary">{project.assignee}</p>
                                </div>
                            </div>
                            <div className="col-span-2 text-right font-medium text-keen-text-tertiary text-sm">{project.budget}</div>
                            <div className="col-span-2 flex justify-end">
                                <div className={`flex items-center text-xs font-semibold px-2 py-1 rounded ${project.progress > 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                    {project.progress > 0 ? <ArrowUpIcon className="w-3 h-3"/> : <ArrowDownIcon className="w-3 h-3"/>}
                                    <span className="ml-1">{Math.abs(project.progress)}%</span>
                                </div>
                            </div>
                            <div className="col-span-2 flex justify-center">
                                <StatusBadge status={project.status} />
                            </div>
                            <div className="col-span-2 h-10 hidden md:block">
                                <SparkLineChart data={project.chartData} color={project.trend === 'up' ? '#50CD89' : '#F1416C'} />
                            </div>
                        </div>
                    ))}
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default Dashboard;