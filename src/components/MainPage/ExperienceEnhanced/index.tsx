import TimelineSection, { TimelineItem } from "@/components/TimelineSection";

const experienceData: TimelineItem[] = [
	// 54
	{
		//16
		id: "1",
		title: "Software Developer",
		organization: "Qudasoft Pvt. Ltd.",
		url: "https://qudasoft.com/",
		location: "Pune, Maharashtra",
		startDate: "july 2024",
		endDate: "Present",
		description: [
			`Developed and maintained enterprise web applications across multiple client projects (PRIME, Jaguar, WSB) using React.js, TypeScript, Material UI, and Redux Toolkit, integrating REST APIs and microservices-based backends.`,
			`Built the PRIME customer portal from scratch, integrating with the AWS backend (Amplify, Lambda, Cognito, S3, DynamoDB) and implementing passwordless authentication and secure API workflows.`,
			`Developed a Salesforce-based admin system using Apex, custom objects, and LWC for business workflows, integrated with the portal through REST APIs.`,
			`Built an AI-powered chat assistant with guidance from senior engineers, combining a React chat UI with an LLM, RAG, and vector search backend to deliver accurate answers on business services and portal features.`,
			`Contributed to the Jaguar MERN stack customer portal and delivered UI enhancements and bug fixes on the existing WSB application, collaborating with QA, and design teams.`,
		],
		skills: ["React", "Next.js", "Material UI", "AWS Amplify", "JavaScript", "Salesforce", "LWC", "Apex", "Node", "AWS S3"],
	},
	{
		//16
		id: "2",
		title: "ReactJs Developer",
		organization: "Incipient Infotecth",
		url: "https://incipientinfo.tech",
		location: "Ahmedabad, Gujrat",
		startDate: "Jan 2023",
		endDate: "April 2024",
		description: [
			"Developed and maintained web applications across multiple projects using React.js and Next.js, building reusable components and implementing SSR, SSG, and CSR for performance and SEO.",
			"Built the Cardano Racers NFT racing platform frontend from scratch using React.js and Next.js, integrating Web3 Cardano wallets (Nami, Eternl, Lace) for wallet connectivity, NFT minting, purchases, and blockchain transactions, and integrating Unity WebGL racing gameplay.",
			"Collaborated with another backend developer on Node.js, Express.js, and PostgreSQL services, integrating existing REST APIs and contributing to application optimization and performance improvements.",
			"Converted Figma designs into responsive Next.js pages for the Insta section and developed the cart module on the Likes.io project, along with UI enhancements and bug fixes across additional projects.",
		],
		skills: ["React", "TypeScript", "Material UI", "Redux", "NextJs"],
	},
	{
		//12
		id: "3",
		title: "ReactJs Developer",
		organization: "SoluLab | Blockchain Development Company",
		url: "https://www.solulab.com/",
		location: "Ahmedabad, Gujrat",
		startDate: "Nov 2021",
		endDate: "Nov 2022",
		description: [
			"Developed responsive React.js interfaces from Figma designs across multiple NFT and ICO projects, building reusable components and custom hooks with a maintainable folder structure.",
			"Integrated REST APIs and Web3 wallets, managed application state, and optimized performance while delivering new features across multiple client projects.",
			"Worked on ICO projects such as GU Coin, Regal, and Mogul, handling UI development, bug fixes, and admin portal enhancements.",
		],
		skills: ["React", "JavaScript", "Web3.js/Ethers.js", "MetaMask", "Redux", "Tailwind CSS", "Bootstrap", "Rest API"],
	},
	{
		//10
		id: "4",
		title: "Web Developer",
		organization: "Pepcoding",
		location: "Noida, Uttar Pradesh",
		startDate: "Feb 2021",
		endDate: "Nov 2021",
		description: [
			`Developed web application features using React.js, JavaScript, Redux, Node.js, Express.js, and MongoDB, integrating REST APIs and using Git for version control and collaboration.`,
		],
	},
];
const educationData: TimelineItem[] = [
	{
		id: "1",
		title: "B-Tech(CSE)",
		organization: "CENTRAL UNIVERSITY OF HARYANA",
		location: "Mahendragarh, Haryana",
		startDate: "july 2017",
		endDate: "june 2021",
		tag: "7.7 CGPA",
	},
	{
		id: "2",
		title: "Higher Secondary Education",
		organization: "GOVT. DARBAR SEN.SEC. SCHOOL",
		location: "Sambhar Lake, Jaipur",
		startDate: "july 2015",
		endDate: "june 2016",
		tag: "82.00%",
	},
	{
		id: "3",
		title: "Secondary Education (RBSE)",
		organization: "GOVT. DARBAR SEN.SEC. SCHOOL",
		location: "Sambhar Lake, Jaipur",
		startDate: "july 2013",
		endDate: "june 2014",
		tag: "85.67%",
	},
];
export default function Experience() {
	return (
		<div id="experience">
			<TimelineSection mode="experience" title="Experience" subtitle="My professional journey" items={experienceData} />
			<TimelineSection mode="education" title="Education" subtitle="My academic background" items={educationData} />
		</div>
	);
}
